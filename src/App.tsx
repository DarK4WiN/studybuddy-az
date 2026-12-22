/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User as FirebaseUser,
} from 'firebase/auth';
import { AuthModal, type PendingGoogleProfile } from './components/AuthModal';
import { BookingsDrawer } from './components/BookingsDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { createEmptyState, createSeedState } from './data/seed';
import { useLanguage } from './i18n/LanguageContext';
import { TRANSLATIONS, translateDayFull } from './i18n/translations';
import {
  extractFirebaseErrorCode,
  formatAuthError,
  isCrossOriginAuthDomain,
  isEmbeddedIframe,
  REDIRECT_PENDING_KEY,
} from './lib/authError';
import {
  auth,
  FIREBASE_AUTH_DOMAIN,
  googleProvider,
  startGoogleRedirectSignIn,
  testConnection,
} from './lib/firebase';
import {
  checkIsAdminInFirestore,
  createUserProfileInFirestore,
  deleteDocByAdmin,
  fetchPublicCatalog,
  fetchScopedCollections,
  fetchUserProfile,
  saveBookingAndPaymentToFirestore,
  saveGroupToFirestore,
  saveReviewInFirestore,
  saveTutorToFirestore,
  saveWaitlistToFirestore,
  seedCatalogOnceByAdmin,
  updateBookingStatusInFirestore,
  updateCommissionInFirestore,
  updateGroupMembersInFirestore,
  updateOwnUserProfileInFirestore,
  updatePaymentByAdminInFirestore,
  updateUserByAdminInFirestore,
} from './lib/firestoreService';
import { AdminLoginGate } from './pages/AdminLoginGate';
import { AdminPage } from './pages/AdminPage';
import { BecomeBuddyPage } from './pages/BecomeBuddyPage';
import { FaqPage } from './pages/FaqPage';
import { GroupsPage } from './pages/GroupsPage';
import { HomePage } from './pages/HomePage';
import { InfoPages } from './pages/InfoPages';
import { MessagesPage } from './pages/MessagesPage';
import { ProfilePage } from './pages/ProfilePage';
import { TutorProfilePage } from './pages/TutorProfilePage';
import { TutorsPage } from './pages/TutorsPage';
import type {
  AppState,
  Booking,
  BookingStatus,
  CommissionSettings,
  PaymentRecord,
  PaymentStatus,
  PlanTier,
  RoutePath,
  StudyGroup,
  TutorProfile,
  UserAccount,
  UserStatus,
  WaitlistEntry,
  WeeklySlot,
} from './types';
import { calculateSessionCommission } from './utils/studybuddy';

function parseLocation(): { route: RoutePath; tutorId: string | null } {
  const path = window.location.pathname;
  if (path.startsWith('/profile/')) {
    return { route: '/tutors', tutorId: path.replace('/profile/', '').split('/')[0] || null };
  }
  const validRoutes: RoutePath[] = [
    '/',
    '/tutors',
    '/groups',
    '/become-a-buddy',
    '/messages',
    '/profile',
    '/faq',
    '/admin',
    '/about',
    '/contact',
    '/privacy',
    '/terms',
  ];
  if (validRoutes.includes(path as RoutePath)) {
    return { route: path as RoutePath, tutorId: null };
  }
  return { route: '/', tutorId: null };
}

function buildInitialState(): AppState {
  return createEmptyState();
}

export default function App() {
  const { language, setLanguage, t } = useLanguage();
  const [state, setState] = useState<AppState>(() => buildInitialState());
  const [demoPreviewActive, setDemoPreviewActive] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [firestoreTutorIds, setFirestoreTutorIds] = useState<Set<string>>(new Set());
  const [firestoreGroupIds, setFirestoreGroupIds] = useState<Set<string>>(new Set());
  const [route, setRoute] = useState<RoutePath>(() => parseLocation().route);
  const [selectedTutorId, setSelectedTutorId] = useState<string | null>(() => parseLocation().tutorId);
  const [authOpen, setAuthOpen] = useState(false);
  const [pendingGoogle, setPendingGoogle] = useState<PendingGoogleProfile | null>(null);
  const [bookingsOpen, setBookingsOpen] = useState(false);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Startup connection validation & public catalog hydration from Firestore
  useEffect(() => {
    void testConnection();

    void (async () => {
      try {
        const catalog = await fetchPublicCatalog();
        setFirestoreTutorIds(new Set(catalog.tutors.map((t) => t.id)));
        setFirestoreGroupIds(new Set(catalog.groups.map((g) => g.id)));
        setState((prev) => ({
          ...prev,
          tutors: catalog.tutors,
          reviews: catalog.reviews,
          groups: catalog.groups,
          commission: catalog.commission ?? prev.commission,
        }));
      } catch {
        // Keep clean empty state if database is empty or offline
      }
    })();
  }, []);

  // Handle errors or silently dropped sessions from Google redirect sign-in
  useEffect(() => {
    let wasPending = false;
    try {
      wasPending = sessionStorage.getItem(REDIRECT_PENDING_KEY) === '1';
    } catch {
      // Ignore storage errors
    }
    if (!wasPending && isCrossOriginAuthDomain(FIREBASE_AUTH_DOMAIN)) {
      return;
    }

    void (async () => {
      try {
        const result = await getRedirectResult(auth);
        await auth.authStateReady();
        if (wasPending) {
          try {
            sessionStorage.removeItem(REDIRECT_PENDING_KEY);
          } catch {
            // Ignore storage errors
          }
          if (!result?.user && !auth.currentUser) {
            setToast(t.errors.redirectFailed);
          }
        }
      } catch (err) {
        try {
          sessionStorage.removeItem(REDIRECT_PENDING_KEY);
        } catch {
          // Ignore storage errors
        }
        console.error('Google redirect sign-in error:', err);
        setToast(formatAuthError(err, t.errors, window.location.hostname));
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Firebase Auth readiness gate
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser: FirebaseUser | null) => {
      if (!fbUser) {
        setCurrentUser(null);
        setPendingGoogle(null);
        setState((prev) => ({ ...prev, currentUserId: null }));
        setAuthReady(true);
        return;
      }

      try {
        const isAdmin = await checkIsAdminInFirestore(fbUser.uid, fbUser.email, fbUser.emailVerified);
        let profile: UserAccount | null = null;
        try {
          profile = await fetchUserProfile(fbUser.uid);
        } catch (profileErr) {
          console.error('Profile fetch warning:', profileErr);
        }

        if (profile) {
          const resolved: UserAccount = {
            ...profile,
            role: isAdmin ? 'admin' : profile.role === 'admin' ? 'student' : profile.role,
          };
          setPendingGoogle(null);
          setAuthOpen(false);
          setCurrentUser(resolved);
          setState((prev) => ({ ...prev, currentUserId: resolved.id }));
          try {
            const scoped = await fetchScopedCollections(fbUser.uid, isAdmin);
            setState((prev) => ({
              ...prev,
              users: isAdmin ? scoped.users : [resolved],
              bookings: scoped.bookings,
              payments: scoped.payments,
              waitlist: isAdmin ? scoped.waitlist : [],
            }));
          } catch (scopedErr) {
            console.error('Scoped collections warning:', scopedErr);
          }
        } else if (isAdmin) {
          const adminUser: UserAccount = {
            id: fbUser.uid,
            fullName: fbUser.displayName || 'Administrator',
            email: fbUser.email || '',
            university: 'StudyBuddy (Bakı)',
            role: 'admin',
            plan: 'pilot',
            verified: fbUser.emailVerified,
            status: 'active',
            createdAt: new Date().toISOString().slice(0, 10),
            totalSpent: 0,
            totalEarned: 0,
          };
          setPendingGoogle(null);
          setAuthOpen(false);
          setCurrentUser(adminUser);
          setState((prev) => ({ ...prev, currentUserId: adminUser.id }));
          try {
            const scoped = await fetchScopedCollections(fbUser.uid, true);
            setState((prev) => ({
              ...prev,
              users: scoped.users,
              bookings: scoped.bookings,
              payments: scoped.payments,
              waitlist: scoped.waitlist,
            }));
          } catch (scopedErr) {
            console.error('Admin scoped collections warning:', scopedErr);
          }
        } else {
          // Signed in with Google but hasn't finished university profile onboarding yet
          setCurrentUser(null);
          setPendingGoogle({
            uid: fbUser.uid,
            email: fbUser.email || '',
            displayName: fbUser.displayName || '',
            emailVerified: fbUser.emailVerified,
          });
          if (window.location.pathname !== '/admin') {
            setAuthOpen(true);
          }
        }
      } catch (err) {
        console.error('Auth state sync error:', err);
      } finally {
        setAuthReady(true);
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const handlePop = () => {
      const parsed = parseLocation();
      setRoute(parsed.route);
      setSelectedTutorId(parsed.tutorId);
    };
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 5000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const navigate = (path: RoutePath, tutorId: string | null = null) => {
    const url = tutorId ? `/profile/${tutorId}` : path;
    if (window.location.pathname !== url) {
      window.history.pushState({}, '', url);
    }
    setRoute(path);
    setSelectedTutorId(tutorId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const unreadMessages = state.conversations.reduce(
    (sum, c) =>
      sum +
      c.messages.filter((m) => !m.read && (!currentUser || m.senderId !== currentUser.id)).length,
    0
  );

  const selectedTutor = selectedTutorId
    ? state.tutors.find((t) => t.id === selectedTutorId) || null
    : null;

  const myBookings = currentUser
    ? state.bookings.filter((b) => b.studentId === currentUser.id || currentUser.role === 'admin')
    : [];

  const handleToggleBookmark = (tutorId: string) => {
    setState((prev) => ({
      ...prev,
      bookmarks: prev.bookmarks.includes(tutorId)
        ? prev.bookmarks.filter((id) => id !== tutorId)
        : [...prev.bookmarks, tutorId],
    }));
  };

  const handleAuthComplete = async (user: UserAccount) => {
    setCurrentUser(user);
    setState((prev) => ({ ...prev, currentUserId: user.id }));
    setToast(t.toasts.welcome(user.fullName));

    try {
      const isAdmin = user.role === 'admin';
      const scoped = await fetchScopedCollections(user.id, isAdmin);
      setState((prev) => ({
        ...prev,
        users: isAdmin ? scoped.users : [user],
        bookings: scoped.bookings,
        payments: scoped.payments,
        waitlist: isAdmin ? scoped.waitlist : [],
      }));
    } catch {
      // Keep UI responsive
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch {
      // Ignore signout errors
    }
    setCurrentUser(null);
    setPendingGoogle(null);
    setAuthOpen(false);
    setState((prev) => ({ ...prev, currentUserId: null }));
    setToast(t.toasts.loggedOut);
  };

  const handleUpdateOwnProfile = async (patch: {
    fullName: string;
    university: string;
    studentId?: string;
    role: 'student' | 'tutor' | 'admin';
  }): Promise<boolean> => {
    if (!currentUser || !auth.currentUser) return false;
    try {
      await updateOwnUserProfileInFirestore({
        uid: auth.currentUser.uid,
        email: currentUser.email,
        verified: currentUser.verified,
        isAdmin: currentUser.role === 'admin',
        fullName: patch.fullName,
        university: patch.university,
        studentId: patch.studentId,
        role: currentUser.role === 'admin' ? 'admin' : patch.role,
      });
      const updated: UserAccount = {
        ...currentUser,
        fullName: patch.fullName,
        university: patch.university,
        studentId: patch.studentId,
        role: currentUser.role === 'admin' ? 'admin' : patch.role,
      };
      setCurrentUser(updated);
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) => (u.id === updated.id ? updated : u)),
      }));
      setToast(t.toasts.profileSaved);
      return true;
    } catch (err) {
      console.error('Update own profile error:', err);
      setToast(t.toasts.profileSaveError);
      return false;
    }
  };

  const handleGoogleAdminSignIn = async (): Promise<{ ok: boolean; error?: string; code?: string }> => {
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      const fbUser = cred.user;
      const isAdmin = await checkIsAdminInFirestore(fbUser.uid, fbUser.email, fbUser.emailVerified);
      if (!isAdmin) {
        try {
          await signOut(auth);
        } catch {
          // Ignore signout errors
        }
        setPendingGoogle(null);
        setAuthOpen(false);
        return {
          ok: false,
          error: t.errors.adminNoAccess,
        };
      }

      let profile: UserAccount | null = null;
      try {
        profile = await fetchUserProfile(fbUser.uid);
        if (!profile) {
          profile = await createUserProfileInFirestore({
            uid: fbUser.uid,
            fullName: fbUser.displayName || 'Administrator',
            email: fbUser.email || '',
            university: 'StudyBuddy (Bakı)',
            role: 'student',
            verified: fbUser.emailVerified,
          });
        }
      } catch (profileErr) {
        console.error('Admin profile sync warning:', profileErr);
      }

      const adminUser: UserAccount = profile
        ? { ...profile, role: 'admin' }
        : {
            id: fbUser.uid,
            fullName: fbUser.displayName || 'Administrator',
            email: fbUser.email || '',
            university: 'StudyBuddy (Bakı)',
            role: 'admin',
            plan: 'pilot',
            verified: fbUser.emailVerified,
            status: 'active',
            createdAt: new Date().toISOString().slice(0, 10),
            totalSpent: 0,
            totalEarned: 0,
          };

      await handleAuthComplete(adminUser);
      return { ok: true };
    } catch (err) {
      const code = extractFirebaseErrorCode(err);
      if (
        code === 'auth/popup-blocked' &&
        !isEmbeddedIframe() &&
        !isCrossOriginAuthDomain(FIREBASE_AUTH_DOMAIN)
      ) {
        try {
          await startGoogleRedirectSignIn();
          return { ok: true };
        } catch (redirectErr) {
          console.error('Google admin redirect fallback error:', redirectErr);
        }
      }
      console.error('Google admin sign-in error:', err);
      return {
        ok: false,
        error: formatAuthError(err, t.errors, window.location.hostname),
        code: code ?? undefined,
      };
    }
  };

  const handleGoogleAdminRedirectSignIn = async (): Promise<{ ok: boolean; error?: string }> => {
    try {
      await startGoogleRedirectSignIn();
      return { ok: true };
    } catch (err) {
      console.error('Google admin redirect sign-in error:', err);
      return {
        ok: false,
        error: formatAuthError(err, t.errors, window.location.hostname),
      };
    }
  };

  const handleBookSession = (input: {
    tutor: TutorProfile;
    slot: WeeklySlot;
    subject: string;
    hours: number;
    format: 'online';
    note: string;
  }) => {
    if (!currentUser) {
      setAuthOpen(true);
      return;
    }
    const pricing = calculateSessionCommission(
      input.tutor.hourlyRate,
      input.hours,
      currentUser.plan,
      state.commission,
      input.tutor.isMutualFree
    );
    const bookingId = `b-${Date.now()}`;
    const newBooking: Booking = {
      id: bookingId,
      tutorId: input.tutor.id,
      tutorName: input.tutor.name,
      studentId: currentUser.id,
      studentName: currentUser.fullName,
      university: input.tutor.university,
      subject: input.subject,
      slotId: input.slot.id,
      slotDay: input.slot.dayFull,
      slotTime: input.slot.time,
      hours: input.hours,
      format: 'online',
      note: input.note,
      grossAmount: pricing.grossAmount,
      commissionRate: pricing.commissionRate,
      platformFee: pricing.platformFee,
      tutorNet: pricing.tutorNet,
      planApplied: pricing.planApplied,
      status: 'pending',
      createdAt: new Date().toISOString().slice(0, 10),
      reviewed: false,
    };

    const newPayment: PaymentRecord | null =
      pricing.grossAmount > 0
        ? {
            id: `p-${Date.now()}`,
            bookingId,
            studentName: currentUser.fullName,
            tutorName: input.tutor.name,
            university: input.tutor.university,
            plan: pricing.planApplied,
            grossAmount: pricing.grossAmount,
            platformFee: pricing.platformFee,
            tutorNet: pricing.tutorNet,
            status: 'pending',
            method: 'Kart (m10 / Visa)',
            createdAt: newBooking.createdAt,
          }
        : null;

    const updatedSlots = input.tutor.weeklySlots.map((s) =>
      s.id === input.slot.id ? { ...s, booked: true } : s
    );

    setState((prev) => ({
      ...prev,
      bookings: [newBooking, ...prev.bookings],
      payments: newPayment ? [newPayment, ...prev.payments] : prev.payments,
      tutors: prev.tutors.map((t) =>
        t.id === input.tutor.id ? { ...t, weeklySlots: updatedSlots } : t
      ),
    }));

    if (firestoreTutorIds.has(input.tutor.id) && input.tutor.ownerId) {
      void saveBookingAndPaymentToFirestore({
        booking: newBooking,
        payment: newPayment,
        tutorOwnerId: input.tutor.ownerId,
        updatedSlots,
      });
    }
    setToast(t.toasts.booked(translateDayFull(input.slot.dayFull, language), input.slot.time));
  };

  const handleUpdateBookingStatus = (bookingId: string, status: BookingStatus) => {
    setState((prev) => ({
      ...prev,
      bookings: prev.bookings.map((b) => (b.id === bookingId ? { ...b, status } : b)),
    }));
    if (auth.currentUser) {
      void updateBookingStatusInFirestore(bookingId, status).catch(() => {
        // Keep optimistic UI if booking is showcase-only
      });
    }
    setToast(
      status === 'confirmed'
        ? t.toasts.sessionConfirmed
        : status === 'completed'
          ? t.toasts.sessionCompleted
          : t.toasts.sessionCancelled
    );
  };

  const handleSubmitReview = (input: {
    tutorId: string;
    bookingId?: string;
    rating: number;
    comment: string;
  }) => {
    if (!currentUser) return;
    const newReview = {
      id: `r-${Date.now()}`,
      tutorId: input.tutorId,
      authorName: currentUser.fullName,
      authorUniversity: String(currentUser.university),
      rating: input.rating,
      comment: input.comment,
      createdAt: new Date().toISOString().slice(0, 10),
      verifiedBookingId: input.bookingId,
    };
    setState((prev) => ({
      ...prev,
      reviews: [newReview, ...prev.reviews],
      bookings: prev.bookings.map((b) =>
        b.id === input.bookingId ? { ...b, reviewed: true } : b
      ),
    }));
    if (auth.currentUser && firestoreTutorIds.has(input.tutorId)) {
      void saveReviewInFirestore(newReview, auth.currentUser.uid, input.bookingId);
    }
    setToast(t.toasts.reviewPublished);
  };

  const handleStartChat = (tutorId: string) => {
    const tutor = state.tutors.find((t) => t.id === tutorId);
    if (!tutor) return;
    const existing = state.conversations.find((c) => c.tutorId === tutorId);
    if (existing) {
      setActiveConversationId(existing.id);
      setState((prev) => ({
        ...prev,
        conversations: prev.conversations.map((c) =>
          c.id === existing.id
            ? { ...c, messages: c.messages.map((m) => ({ ...m, read: true })) }
            : c
        ),
      }));
    } else {
      const convId = `c-${Date.now()}`;
      setState((prev) => ({
        ...prev,
        conversations: [
          {
            id: convId,
            tutorId: tutor.id,
            tutorName: tutor.name,
            tutorInitials: tutor.initials,
            tutorAvatarUrl: tutor.avatarUrl,
            tutorUniversity: tutor.university,
            participantName: currentUser?.fullName || 'Tələbə',
            lastMessageAt: 'İndi',
            messages: [
              {
                id: `m-${Date.now()}`,
                conversationId: convId,
                senderId: tutor.id,
                senderName: tutor.name,
                text: `Salam! ${tutor.subjects[0]} üzrə hansı mövzuda kömək lazımdır?`,
                timestamp: new Date().toTimeString().slice(0, 5),
                read: true,
              },
            ],
          },
          ...prev.conversations,
        ],
      }));
      setActiveConversationId(convId);
    }
    navigate('/messages');
  };

  const handleSelectConversation = (convId: string) => {
    setActiveConversationId(convId);
    setState((prev) => ({
      ...prev,
      conversations: prev.conversations.map((c) =>
        c.id === convId
          ? { ...c, messages: c.messages.map((m) => ({ ...m, read: true })) }
          : c
      ),
    }));
  };

  const handleSendMessage = (convId: string, text: string) => {
    if (!currentUser) {
      setAuthOpen(true);
      return;
    }
    const nowTime = new Date().toTimeString().slice(0, 5);
    setState((prev) => ({
      ...prev,
      conversations: prev.conversations.map((c) =>
        c.id === convId
          ? {
              ...c,
              lastMessageAt: nowTime,
              messages: [
                ...c.messages,
                {
                  id: `m-${Date.now()}`,
                  conversationId: convId,
                  senderId: currentUser.id,
                  senderName: currentUser.fullName,
                  text,
                  timestamp: nowTime,
                  read: true,
                },
              ],
            }
          : c
      ),
    }));
  };

  const handleToggleJoinGroup = (groupId: string) => {
    if (!currentUser) {
      setAuthOpen(true);
      return;
    }
    let updatedMembers: string[] = [];
    let updatedIds: string[] = [];
    let updatedStatus: 'active' | 'full' = 'active';
    setState((prev) => ({
      ...prev,
      groups: prev.groups.map((g) => {
        if (g.id !== groupId) return g;
        const joined = g.joinedMembers.includes(currentUser.fullName);
        updatedMembers = joined
          ? g.joinedMembers.filter((m) => m !== currentUser.fullName)
          : [...g.joinedMembers, currentUser.fullName];
        const prevIds = g.memberIds || [];
        updatedIds = joined
          ? prevIds.filter((id) => id !== currentUser.id)
          : prevIds.includes(currentUser.id)
            ? prevIds
            : [...prevIds, currentUser.id];
        updatedStatus = updatedMembers.length >= g.capacity ? 'full' : 'active';
        return {
          ...g,
          joinedMembers: updatedMembers,
          memberIds: updatedIds,
          status: updatedStatus,
        };
      }),
    }));
    if (firestoreGroupIds.has(groupId) && auth.currentUser) {
      void updateGroupMembersInFirestore(groupId, updatedMembers, updatedIds, updatedStatus);
    }
    setToast(t.toasts.groupMembershipUpdated);
  };

  const handleCreateGroup = (input: Omit<StudyGroup, 'id' | 'joinedMembers' | 'status'>) => {
    if (!currentUser) {
      setAuthOpen(true);
      return;
    }
    const group: StudyGroup = {
      ...input,
      id: `g-${Date.now()}`,
      joinedMembers: [currentUser.fullName],
      memberIds: [currentUser.id],
      status: 'active',
    };
    setState((prev) => ({ ...prev, groups: [group, ...prev.groups] }));
    if (auth.currentUser) {
      void saveGroupToFirestore(group, auth.currentUser.uid).then(() => {
        setFirestoreGroupIds((prev) => new Set(prev).add(group.id));
      });
    }
    setToast(t.toasts.groupCreated);
  };

  const handlePublishTutor = (tutor: TutorProfile) => {
    if (!currentUser || !auth.currentUser) {
      setAuthOpen(true);
      return;
    }
    const enriched = { ...tutor, ownerId: auth.currentUser.uid };
    setState((prev) => ({ ...prev, tutors: [enriched, ...prev.tutors] }));
    void saveTutorToFirestore(enriched, auth.currentUser.uid, currentUser.role === 'admin').then(() => {
      setFirestoreTutorIds((prev) => new Set(prev).add(enriched.id));
    });
    setToast(t.toasts.tutorPublished);
  };

  const handleJoinWaitlist = (entry: Omit<WaitlistEntry, 'id' | 'createdAt'>) => {
    void saveWaitlistToFirestore(entry)
      .then((saved) => {
        setState((prev) => ({
          ...prev,
          waitlist: [saved, ...prev.waitlist],
          commission: {
            ...prev.commission,
            pilotSpotsTaken: Math.min(
              prev.commission.pilotSpotsTotal,
              prev.commission.pilotSpotsTaken + 1
            ),
          },
        }));
        setToast(t.toasts.waitlistSuccess);
      })
      .catch(() => {
        setToast(t.toasts.waitlistError);
      });
  };

  const handleUpdateUser = (
    userId: string,
    patch: Partial<{ verified: boolean; status: UserStatus; plan: PlanTier }>
  ) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === userId ? { ...u, ...patch } : u)),
    }));
    if (currentUser?.role === 'admin') {
      void updateUserByAdminInFirestore(userId, patch);
    }
    setToast(t.toasts.userUpdated);
  };

  const handleDeleteUser = (userId: string) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.filter((u) => u.id !== userId),
    }));
    if (currentUser?.role === 'admin') {
      void deleteDocByAdmin('users', userId);
    }
    setToast(t.toasts.userDeleted);
  };

  const handleUpdatePaymentStatus = (paymentId: string, status: PaymentStatus) => {
    setState((prev) => ({
      ...prev,
      payments: prev.payments.map((p) => (p.id === paymentId ? { ...p, status } : p)),
    }));
    if (currentUser?.role === 'admin') {
      void updatePaymentByAdminInFirestore(paymentId, status);
    }
    setToast(t.toasts.paymentUpdated);
  };

  const handleUpdateCommission = (patch: Partial<CommissionSettings>) => {
    setState((prev) => {
      const next = { ...prev.commission, ...patch };
      if (currentUser?.role === 'admin') {
        void updateCommissionInFirestore(next);
      }
      return { ...prev, commission: next };
    });
    setToast(t.toasts.commissionSaved);
  };

  const handleSeedCatalog = () => {
    if (!auth.currentUser || currentUser?.role !== 'admin') return;
    const seed = createSeedState();
    void seedCatalogOnceByAdmin(seed, auth.currentUser.uid).then(async (count) => {
      const refreshed = await fetchPublicCatalog();
      setFirestoreTutorIds(new Set(refreshed.tutors.map((t) => t.id)));
      setFirestoreGroupIds(new Set(refreshed.groups.map((g) => g.id)));
      setState((prev) => ({
        ...prev,
        tutors: refreshed.tutors,
        reviews: refreshed.reviews,
        groups: refreshed.groups,
        commission: refreshed.commission ?? prev.commission,
      }));
      setToast(t.toasts.catalogSeeded(count));
    });
  };

  const handleRemoveSeedCatalog = () => {
    if (!auth.currentUser || currentUser?.role !== 'admin') return;
    const seed = createSeedState();
    const tutorIds = seed.tutors.map((t) => t.id);
    const groupIds = seed.groups.map((g) => g.id);
    void (async () => {
      let deleted = 0;
      for (const id of tutorIds) {
        if (firestoreTutorIds.has(id)) {
          await deleteDocByAdmin('tutors', id).catch(() => {});
          deleted += 1;
        }
      }
      for (const id of groupIds) {
        if (firestoreGroupIds.has(id)) {
          await deleteDocByAdmin('groups', id).catch(() => {});
          deleted += 1;
        }
      }
      const refreshed = await fetchPublicCatalog();
      setFirestoreTutorIds(new Set(refreshed.tutors.map((t) => t.id)));
      setFirestoreGroupIds(new Set(refreshed.groups.map((g) => g.id)));
      setState((prev) => ({
        ...prev,
        tutors: refreshed.tutors,
        reviews: refreshed.reviews,
        groups: refreshed.groups,
        commission: refreshed.commission ?? prev.commission,
      }));
      setToast(t.toasts.seedRemoved(deleted));
    })();
  };

  const handleToggleDemoPreview = () => {
    if (demoPreviewActive) {
      setDemoPreviewActive(false);
      void (async () => {
        const empty = createEmptyState();
        let next = { ...empty, currentUserId: currentUser?.id ?? null };
        try {
          const catalog = await fetchPublicCatalog();
          setFirestoreTutorIds(new Set(catalog.tutors.map((t) => t.id)));
          setFirestoreGroupIds(new Set(catalog.groups.map((g) => g.id)));
          next = {
            ...next,
            tutors: catalog.tutors,
            reviews: catalog.reviews,
            groups: catalog.groups,
            commission: catalog.commission ?? next.commission,
          };
          if (currentUser) {
            const isAdmin = currentUser.role === 'admin';
            const scoped = await fetchScopedCollections(currentUser.id, isAdmin);
            next = {
              ...next,
              users: isAdmin ? scoped.users : [currentUser],
              bookings: scoped.bookings,
              payments: scoped.payments,
              waitlist: isAdmin ? scoped.waitlist : [],
            };
          }
        } catch {
          // Keep clean empty state
        }
        setState(next);
        setToast(t.toasts.demoCleared);
      })();
    } else {
      const seed = createSeedState();
      setDemoPreviewActive(true);
      setState({
        ...seed,
        currentUserId: currentUser?.id ?? null,
      });
      setToast(t.toasts.demoRestored);
    }
  };

  const handleResetDemoData = () => {
    setDemoPreviewActive(false);
    void (async () => {
      const catalog = await fetchPublicCatalog();
      setFirestoreTutorIds(new Set(catalog.tutors.map((t) => t.id)));
      setFirestoreGroupIds(new Set(catalog.groups.map((g) => g.id)));
      setState((prev) => ({
        ...prev,
        tutors: catalog.tutors,
        reviews: catalog.reviews,
        groups: catalog.groups,
        commission: catalog.commission ?? prev.commission,
      }));
      if (currentUser) {
        try {
          const isAdmin = currentUser.role === 'admin';
          const scoped = await fetchScopedCollections(currentUser.id, isAdmin);
          setState((prev) => ({
            ...prev,
            users: isAdmin ? scoped.users : [currentUser],
            bookings: scoped.bookings,
            payments: scoped.payments,
            waitlist: isAdmin ? scoped.waitlist : [],
          }));
        } catch {
          // Ignore scoped refresh warning
        }
      }
      setToast(t.toasts.catalogRefreshed);
    })();
  };

  const isDarkHero = route === '/' && !selectedTutor;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <Header
        route={route}
        onNavigate={(p) => navigate(p)}
        currentUser={currentUser}
        bookingsCount={myBookings.length}
        unreadMessages={unreadMessages}
        onOpenBookings={() => setBookingsOpen(true)}
        onOpenProfile={() => navigate('/profile')}
        onOpenAuth={() => setAuthOpen(true)}
        onLogout={() => void handleLogout()}
        isDarkHero={isDarkHero}
      />

      <main className="flex-1">
        {!authReady ? (
          <div className="min-h-[60vh] flex items-center justify-center text-sm text-slate-500">
            {t.common.loading}
          </div>
        ) : selectedTutor ? (
          <TutorProfilePage
            tutor={selectedTutor}
            reviews={state.reviews}
            bookings={state.bookings}
            commission={state.commission}
            currentUser={currentUser}
            bookmarked={state.bookmarks.includes(selectedTutor.id)}
            onBack={() => navigate('/tutors')}
            onToggleBookmark={() => handleToggleBookmark(selectedTutor.id)}
            onBookSession={handleBookSession}
            onStartChat={handleStartChat}
            onSubmitReview={handleSubmitReview}
            onRequireAuth={() => setAuthOpen(true)}
          />
        ) : route === '/' ? (
          <HomePage
            tutors={state.tutors}
            reviews={state.reviews}
            bookings={state.bookings}
            commission={state.commission}
            onNavigate={(p) => navigate(p)}
            onSelectTutor={(id) => navigate('/tutors', id)}
            onJoinWaitlist={handleJoinWaitlist}
          />
        ) : route === '/tutors' ? (
          <TutorsPage
            tutors={state.tutors}
            reviews={state.reviews}
            bookings={state.bookings}
            bookmarks={state.bookmarks}
            onToggleBookmark={handleToggleBookmark}
            onSelectTutor={(id) => navigate('/tutors', id)}
            onStartChat={handleStartChat}
          />
        ) : route === '/groups' ? (
          <GroupsPage
            groups={state.groups}
            currentUser={currentUser}
            onToggleJoin={handleToggleJoinGroup}
            onCreateGroup={handleCreateGroup}
            onRequireAuth={() => setAuthOpen(true)}
          />
        ) : route === '/become-a-buddy' ? (
          <BecomeBuddyPage
            commission={state.commission}
            onPublishTutor={handlePublishTutor}
            onGoToTutors={() => navigate('/tutors')}
          />
        ) : route === '/messages' ? (
          <MessagesPage
            conversations={state.conversations}
            activeConversationId={activeConversationId}
            currentUser={currentUser}
            onSelectConversation={handleSelectConversation}
            onSendMessage={handleSendMessage}
            onOpenTutorProfile={(id) => navigate('/tutors', id)}
            onRequireAuth={() => setAuthOpen(true)}
          />
        ) : route === '/profile' ? (
          <ProfilePage
            currentUser={currentUser}
            bookings={myBookings}
            groups={state.groups}
            tutors={state.tutors}
            bookmarks={state.bookmarks}
            onSaveProfile={handleUpdateOwnProfile}
            onOpenBookings={() => setBookingsOpen(true)}
            onOpenAuth={() => setAuthOpen(true)}
            onSelectTutor={(id) => navigate('/tutors', id)}
            onNavigate={(p) => navigate(p)}
            onLogout={() => void handleLogout()}
          />
        ) : route === '/faq' ? (
          <FaqPage />
        ) : route === '/admin' ? (
          currentUser?.role === 'admin' ? (
            <AdminPage
              state={state}
              onUpdateUser={handleUpdateUser}
              onDeleteUser={handleDeleteUser}
              onUpdateBookingStatus={handleUpdateBookingStatus}
              onUpdatePaymentStatus={handleUpdatePaymentStatus}
              onDeleteGroup={(id) => {
                setState((prev) => ({ ...prev, groups: prev.groups.filter((g) => g.id !== id) }));
                void deleteDocByAdmin('groups', id);
              }}
              onDeleteWaitlist={(id) => {
                setState((prev) => ({ ...prev, waitlist: prev.waitlist.filter((w) => w.id !== id) }));
                void deleteDocByAdmin('waitlist', id);
              }}
              onDeleteReview={(id) => {
                setState((prev) => ({ ...prev, reviews: prev.reviews.filter((r) => r.id !== id) }));
                void deleteDocByAdmin('reviews', id);
              }}
              onUpdateCommission={handleUpdateCommission}
              onResetDemoData={handleResetDemoData}
              onSeedCatalog={handleSeedCatalog}
              onRemoveSeedCatalog={handleRemoveSeedCatalog}
              demoPreviewActive={demoPreviewActive}
              onToggleDemoPreview={handleToggleDemoPreview}
              onLogout={() => void handleLogout()}
            />
          ) : (
            <AdminLoginGate
              currentUser={currentUser}
              onGoogleAdminSignIn={handleGoogleAdminSignIn}
              onGoogleAdminRedirectSignIn={handleGoogleAdminRedirectSignIn}
              onLogoutCurrent={() => void handleLogout()}
              onGoHome={() => navigate('/')}
            />
          )
        ) : (
          <InfoPages
            page={route.slice(1) as 'about' | 'contact' | 'privacy' | 'terms'}
            onNavigate={(p) => navigate(p)}
          />
        )}
      </main>

      <Footer
        onNavigate={(p) => navigate(p)}
        language={language}
        onChangeLanguage={(lang) => {
          setLanguage(lang);
          setToast(TRANSLATIONS[lang].meta.langSwitchedToast);
        }}
      />

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        initialPendingGoogle={pendingGoogle}
        onAuthComplete={(user) => {
          setPendingGoogle(null);
          void handleAuthComplete(user);
        }}
      />

      <BookingsDrawer
        open={bookingsOpen}
        onClose={() => setBookingsOpen(false)}
        currentUser={currentUser}
        bookings={myBookings}
        onUpdateStatus={handleUpdateBookingStatus}
        onOpenProfile={(id) => navigate('/tutors', id)}
        onOpenAccountProfile={() => navigate('/profile')}
        onLogout={() => void handleLogout()}
        onOpenAuth={() => setAuthOpen(true)}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-lg bg-slate-900 text-white text-xs font-semibold shadow-xl border border-white/10"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
