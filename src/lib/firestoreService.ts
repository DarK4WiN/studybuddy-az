import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import type {
  AppState,
  Booking,
  BookingStatus,
  CommissionSettings,
  PaymentRecord,
  PaymentStatus,
  PlanTier,
  Review,
  StudyGroup,
  TutorProfile,
  UserAccount,
  UserStatus,
  WaitlistEntry,
  WeeklySlot,
} from '../types';
import {
  ADMIN_BOOTSTRAP_EMAIL,
  db,
  handleFirestoreError,
  OperationType,
} from './firebase';

function tsToDateString(value: unknown): string {
  if (value instanceof Timestamp) {
    return value.toDate().toISOString().slice(0, 10);
  }
  if (typeof value === 'string') return value.slice(0, 10);
  return new Date().toISOString().slice(0, 10);
}

function safeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now()}-${rand}`.replace(/[^a-zA-Z0-9_-]/g, '');
}

export async function checkIsAdminInFirestore(uid: string, email?: string | null, emailVerified?: boolean): Promise<boolean> {
  if (emailVerified && email?.toLowerCase() === ADMIN_BOOTSTRAP_EMAIL.toLowerCase()) {
    return true;
  }
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function fetchPublicCatalog(): Promise<{
  tutors: TutorProfile[];
  reviews: Review[];
  groups: StudyGroup[];
  commission: CommissionSettings | null;
}> {
  let tutors: TutorProfile[] = [];
  let reviews: Review[] = [];
  let groups: StudyGroup[] = [];
  let commission: CommissionSettings | null = null;

  try {
    const tSnap = await getDocs(query(collection(db, 'tutors'), limit(50)));
    tutors = tSnap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        ownerId: String(data.ownerId || ''),
        name: String(data.name || ''),
        initials: String(data.initials || 'SB'),
        avatarUrl: data.avatarUrl ? String(data.avatarUrl) : undefined,
        university: data.university,
        major: String(data.major || ''),
        year: String(data.year || ''),
        category: data.category,
        subjects: Array.isArray(data.subjects) ? data.subjects.map(String) : [],
        bio: String(data.bio || ''),
        hourlyRate: Number(data.hourlyRate || 0),
        isMutualFree: Boolean(data.isMutualFree),
        format: data.format || 'hybrid',
        locationNote: String(data.locationNote || ''),
        responseTime: String(data.responseTime || '~20 dəq'),
        verified: Boolean(data.verified),
        plan: (data.plan as PlanTier) || 'pilot',
        baseCompletedSessions: Number(data.baseCompletedSessions || 0),
        weeklySlots: Array.isArray(data.weeklySlots) ? (data.weeklySlots as WeeklySlot[]) : [],
        joinedAt: String(data.joinedAt || tsToDateString(data.createdAt)),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'tutors');
  }

  try {
    const rSnap = await getDocs(query(collection(db, 'reviews'), limit(100)));
    reviews = rSnap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        tutorId: String(data.tutorId || ''),
        authorName: String(data.authorName || ''),
        authorUniversity: String(data.authorUniversity || ''),
        rating: Number(data.rating || 5),
        comment: String(data.comment || ''),
        createdAt: tsToDateString(data.createdAt),
        verifiedBookingId: data.verifiedBookingId ? String(data.verifiedBookingId) : undefined,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'reviews');
  }

  try {
    const gSnap = await getDocs(query(collection(db, 'groups'), limit(50)));
    groups = gSnap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        title: String(data.title || ''),
        university: String(data.university || ''),
        subject: String(data.subject || ''),
        category: data.category,
        organizerName: String(data.organizerName || ''),
        meetingTime: String(data.meetingTime || ''),
        location: String(data.location || ''),
        capacity: Number(data.capacity || 8),
        joinedMembers: Array.isArray(data.joinedMembers) ? data.joinedMembers.map(String) : [],
        memberIds: Array.isArray(data.memberIds) ? data.memberIds.map(String) : [],
        pricePerPerson: Number(data.pricePerPerson || 0),
        description: String(data.description || ''),
        status: data.status === 'full' ? 'full' : 'active',
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'groups');
  }

  try {
    const cSnap = await getDoc(doc(db, 'settings', 'commission'));
    if (cSnap.exists()) {
      const data = cSnap.data();
      commission = {
        activeGlobalMode: (data.activeGlobalMode as PlanTier) || 'standard',
        pilotActive: Boolean(data.pilotActive),
        pilotSpotsTotal: Number(data.pilotSpotsTotal || 500),
        pilotSpotsTaken: Number(data.pilotSpotsTaken || 0),
        pilotFeeRate: Number(data.pilotFeeRate ?? 0),
        standardFeeRate: Number(data.standardFeeRate ?? 0.1),
        standardMutualFeeRate: Number(data.standardMutualFeeRate ?? 0.05),
        premiumFeeRate: Number(data.premiumFeeRate ?? 0.05),
        premiumMonthlyPrice: Number(data.premiumMonthlyPrice ?? 10),
      };
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, 'settings/commission');
  }

  return { tutors, reviews, groups, commission };
}

export async function fetchUserProfile(uid: string): Promise<UserAccount | null> {
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      id: snap.id,
      fullName: String(data.fullName || ''),
      email: String(data.email || ''),
      studentId: data.studentId ? String(data.studentId) : undefined,
      university: String(data.university || ''),
      role: data.role === 'admin' ? 'admin' : data.role === 'tutor' ? 'tutor' : 'student',
      plan: (data.plan as PlanTier) || 'pilot',
      verified: Boolean(data.verified),
      status: (data.status as UserStatus) || 'active',
      createdAt: tsToDateString(data.createdAt),
      totalSpent: Number(data.totalSpent || 0),
      totalEarned: Number(data.totalEarned || 0),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function createUserProfileInFirestore(input: {
  uid: string;
  fullName: string;
  email: string;
  studentId?: string;
  university: string;
  role: 'student' | 'tutor';
  verified: boolean;
}): Promise<UserAccount> {
  const path = `users/${input.uid}`;
  const payload: Record<string, unknown> = {
    id: input.uid,
    fullName: input.fullName.trim().slice(0, 120),
    email: input.email.trim().slice(0, 160),
    university: input.university.trim().slice(0, 120),
    role: input.role,
    plan: 'pilot',
    verified: input.verified,
    status: 'active',
    totalSpent: 0,
    totalEarned: 0,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  if (input.studentId?.trim()) {
    payload.studentId = input.studentId.trim().toUpperCase().slice(0, 32);
  }

  try {
    await setDoc(doc(db, 'users', input.uid), payload);
    return {
      id: input.uid,
      fullName: String(payload.fullName),
      email: String(payload.email),
      studentId: payload.studentId ? String(payload.studentId) : undefined,
      university: String(payload.university),
      role: input.role,
      plan: 'pilot',
      verified: input.verified,
      status: 'active',
      createdAt: new Date().toISOString().slice(0, 10),
      totalSpent: 0,
      totalEarned: 0,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateOwnUserProfileInFirestore(input: {
  uid: string;
  email: string;
  verified: boolean;
  isAdmin: boolean;
  fullName: string;
  university: string;
  studentId?: string;
  role: 'student' | 'tutor' | 'admin';
}): Promise<void> {
  const path = `users/${input.uid}`;
  const trimmedName = input.fullName.trim().slice(0, 120);
  const trimmedUni = input.university.trim().slice(0, 120);
  const trimmedId = input.studentId?.trim().toUpperCase().slice(0, 32) ?? '';
  const safeRole = input.isAdmin ? (input.role === 'admin' ? 'admin' : input.role) : input.role === 'admin' ? 'student' : input.role;

  try {
    const snap = await getDoc(doc(db, 'users', input.uid));
    if (!snap.exists()) {
      await createUserProfileInFirestore({
        uid: input.uid,
        fullName: trimmedName,
        email: input.email,
        studentId: trimmedId || undefined,
        university: trimmedUni,
        role: safeRole === 'tutor' ? 'tutor' : 'student',
        verified: input.verified,
      });
      return;
    }

    const patch: Record<string, unknown> = {
      fullName: trimmedName,
      university: trimmedUni,
      studentId: trimmedId,
      role: safeRole,
      updatedAt: serverTimestamp(),
    };
    await updateDoc(doc(db, 'users', input.uid), patch);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchScopedCollections(uid: string, isAdmin: boolean): Promise<{
  users: UserAccount[];
  bookings: Booking[];
  payments: PaymentRecord[];
  waitlist: WaitlistEntry[];
}> {
  const users: UserAccount[] = [];
  let bookings: Booking[] = [];
  let payments: PaymentRecord[] = [];
  let waitlist: WaitlistEntry[] = [];

  try {
    const bQuery = isAdmin
      ? query(collection(db, 'bookings'), limit(100))
      : query(collection(db, 'bookings'), where('studentId', '==', uid), limit(50));
    const bSnap = await getDocs(bQuery);
    bookings = bSnap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        tutorId: String(data.tutorId || ''),
        tutorName: String(data.tutorName || ''),
        studentId: String(data.studentId || ''),
        studentName: String(data.studentName || ''),
        university: String(data.university || ''),
        subject: String(data.subject || ''),
        slotId: String(data.slotId || ''),
        slotDay: String(data.slotDay || ''),
        slotTime: String(data.slotTime || ''),
        hours: Number(data.hours || 1),
        format: data.format === 'campus' ? 'campus' : 'online',
        note: String(data.note || ''),
        grossAmount: Number(data.grossAmount || 0),
        commissionRate: Number(data.commissionRate || 0),
        platformFee: Number(data.platformFee || 0),
        tutorNet: Number(data.tutorNet || 0),
        planApplied: (data.planApplied as PlanTier) || 'standard',
        status: (data.status as BookingStatus) || 'pending',
        createdAt: tsToDateString(data.createdAt),
        reviewed: Boolean(data.reviewed),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'bookings');
  }

  try {
    const pQuery = isAdmin
      ? query(collection(db, 'payments'), limit(100))
      : query(collection(db, 'payments'), where('studentId', '==', uid), limit(50));
    const pSnap = await getDocs(pQuery);
    payments = pSnap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        bookingId: String(data.bookingId || ''),
        studentName: String(data.studentName || ''),
        tutorName: String(data.tutorName || ''),
        university: String(data.university || ''),
        plan: (data.plan as PlanTier) || 'standard',
        grossAmount: Number(data.grossAmount || 0),
        platformFee: Number(data.platformFee || 0),
        tutorNet: Number(data.tutorNet || 0),
        status: (data.status as PaymentStatus) || 'pending',
        method: String(data.method || ''),
        createdAt: tsToDateString(data.createdAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'payments');
  }

  if (isAdmin) {
    try {
      const uSnap = await getDocs(query(collection(db, 'users'), limit(100)));
      uSnap.docs.forEach((d) => {
        const data = d.data();
        users.push({
          id: d.id,
          fullName: String(data.fullName || ''),
          email: String(data.email || ''),
          studentId: data.studentId ? String(data.studentId) : undefined,
          university: String(data.university || ''),
          role: data.role === 'admin' ? 'admin' : data.role === 'tutor' ? 'tutor' : 'student',
          plan: (data.plan as PlanTier) || 'pilot',
          verified: Boolean(data.verified),
          status: (data.status as UserStatus) || 'active',
          createdAt: tsToDateString(data.createdAt),
          totalSpent: Number(data.totalSpent || 0),
          totalEarned: Number(data.totalEarned || 0),
        });
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'users');
    }

    try {
      const wSnap = await getDocs(query(collection(db, 'waitlist'), limit(100)));
      waitlist = wSnap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          fullName: String(data.fullName || ''),
          university: String(data.university || ''),
          contact: String(data.contact || ''),
          goal: data.goal === 'teach' ? 'teach' : data.goal === 'both' ? 'both' : 'learn',
          subjectInterest: String(data.subjectInterest || ''),
          planInterest: (data.planInterest as PlanTier) || 'pilot',
          createdAt: tsToDateString(data.createdAt),
        };
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'waitlist');
    }
  }

  return { users, bookings, payments, waitlist };
}

export async function saveWaitlistToFirestore(
  entry: Omit<WaitlistEntry, 'id' | 'createdAt'>
): Promise<WaitlistEntry> {
  const id = safeId('w');
  const path = `waitlist/${id}`;
  try {
    await setDoc(doc(db, 'waitlist', id), {
      id,
      fullName: entry.fullName.trim().slice(0, 120),
      university: entry.university.trim().slice(0, 120),
      contact: entry.contact.trim().slice(0, 160),
      goal: entry.goal,
      subjectInterest: entry.subjectInterest.trim().slice(0, 200),
      planInterest: entry.planInterest,
      createdAt: serverTimestamp(),
    });
    return {
      ...entry,
      id,
      createdAt: new Date().toISOString().slice(0, 10),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function saveTutorToFirestore(
  tutor: TutorProfile,
  ownerId: string,
  isAdmin: boolean
): Promise<void> {
  const path = `tutors/${tutor.id}`;
  const payload: Record<string, unknown> = {
    id: tutor.id,
    ownerId,
    name: tutor.name.slice(0, 120),
    initials: tutor.initials.slice(0, 4),
    university: tutor.university,
    major: tutor.major.slice(0, 120),
    year: tutor.year.slice(0, 40),
    category: tutor.category,
    subjects: tutor.subjects.slice(0, 12),
    bio: tutor.bio.slice(0, 800),
    hourlyRate: tutor.hourlyRate,
    isMutualFree: tutor.isMutualFree,
    format: tutor.format,
    locationNote: tutor.locationNote.slice(0, 160),
    responseTime: tutor.responseTime.slice(0, 40),
    verified: tutor.verified,
    plan: isAdmin ? tutor.plan : 'pilot',
    baseCompletedSessions: isAdmin ? tutor.baseCompletedSessions : 0,
    weeklySlots: tutor.weeklySlots.slice(0, 28),
    joinedAt: tutor.joinedAt,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  if (tutor.avatarUrl) {
    payload.avatarUrl = tutor.avatarUrl.slice(0, 500);
  }
  try {
    await setDoc(doc(db, 'tutors', tutor.id), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function saveGroupToFirestore(group: StudyGroup, creatorId: string): Promise<void> {
  const path = `groups/${group.id}`;
  try {
    await setDoc(doc(db, 'groups', group.id), {
      id: group.id,
      creatorId,
      title: group.title.slice(0, 140),
      university: group.university,
      subject: group.subject.slice(0, 100),
      category: group.category,
      organizerName: group.organizerName.slice(0, 120),
      meetingTime: group.meetingTime.slice(0, 80),
      location: group.location.slice(0, 160),
      capacity: group.capacity,
      joinedMembers: group.joinedMembers.slice(0, 100),
      memberIds: [creatorId],
      pricePerPerson: group.pricePerPerson,
      description: group.description.slice(0, 800),
      status: group.status,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateGroupMembersInFirestore(
  groupId: string,
  joinedMembers: string[],
  memberIds: string[],
  status: 'active' | 'full'
): Promise<void> {
  const path = `groups/${groupId}`;
  try {
    await updateDoc(doc(db, 'groups', groupId), {
      joinedMembers: joinedMembers.slice(0, 100),
      memberIds: memberIds.slice(0, 100),
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function saveBookingAndPaymentToFirestore(input: {
  booking: Booking;
  payment: PaymentRecord | null;
  tutorOwnerId: string;
  updatedSlots: WeeklySlot[];
}): Promise<void> {
  const { booking, payment, tutorOwnerId, updatedSlots } = input;
  const bookingPath = `bookings/${booking.id}`;
  try {
    await setDoc(doc(db, 'bookings', booking.id), {
      id: booking.id,
      tutorId: booking.tutorId,
      tutorOwnerId,
      tutorName: booking.tutorName.slice(0, 120),
      studentId: booking.studentId,
      studentName: booking.studentName.slice(0, 120),
      university: booking.university,
      subject: booking.subject.slice(0, 120),
      slotId: booking.slotId.slice(0, 64),
      slotDay: booking.slotDay.slice(0, 40),
      slotTime: booking.slotTime.slice(0, 20),
      hours: booking.hours,
      format: booking.format,
      note: booking.note.slice(0, 500),
      grossAmount: booking.grossAmount,
      commissionRate: booking.commissionRate,
      platformFee: booking.platformFee,
      tutorNet: booking.tutorNet,
      planApplied: booking.planApplied,
      status: 'pending',
      reviewed: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, bookingPath);
  }

  if (payment) {
    try {
      await setDoc(doc(db, 'payments', payment.id), {
        id: payment.id,
        bookingId: payment.bookingId,
        studentId: booking.studentId,
        studentName: payment.studentName.slice(0, 120),
        tutorOwnerId,
        tutorName: payment.tutorName.slice(0, 120),
        university: payment.university,
        plan: payment.plan,
        grossAmount: payment.grossAmount,
        platformFee: payment.platformFee,
        tutorNet: payment.tutorNet,
        status: 'pending',
        method: payment.method.slice(0, 80),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `payments/${payment.id}`);
    }
  }

  try {
    await updateDoc(doc(db, 'tutors', booking.tutorId), {
      weeklySlots: updatedSlots,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `tutors/${booking.tutorId}`);
  }
}

export async function updateBookingStatusInFirestore(
  bookingId: string,
  status: BookingStatus
): Promise<void> {
  try {
    await updateDoc(doc(db, 'bookings', bookingId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `bookings/${bookingId}`);
  }
}

export async function saveReviewInFirestore(
  review: Review,
  authorId: string,
  bookingId?: string
): Promise<void> {
  try {
    const payload: Record<string, unknown> = {
      id: review.id,
      tutorId: review.tutorId,
      authorId,
      authorName: review.authorName.slice(0, 120),
      authorUniversity: review.authorUniversity.slice(0, 120),
      rating: review.rating,
      comment: review.comment.slice(0, 800),
      createdAt: serverTimestamp(),
    };
    if (bookingId) {
      payload.verifiedBookingId = bookingId;
    }
    await setDoc(doc(db, 'reviews', review.id), payload);
    if (bookingId) {
      await updateDoc(doc(db, 'bookings', bookingId), {
        reviewed: true,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `reviews/${review.id}`);
  }
}

export async function updateCommissionInFirestore(settings: CommissionSettings): Promise<void> {
  try {
    await setDoc(doc(db, 'settings', 'commission'), {
      ...settings,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'settings/commission');
  }
}

export async function updateUserByAdminInFirestore(
  uid: string,
  patch: Partial<{ verified: boolean; status: UserStatus; plan: PlanTier }>
): Promise<void> {
  try {
    await updateDoc(doc(db, 'users', uid), {
      ...patch,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `users/${uid}`);
  }
}

export async function updatePaymentByAdminInFirestore(
  paymentId: string,
  status: PaymentStatus
): Promise<void> {
  try {
    await updateDoc(doc(db, 'payments', paymentId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `payments/${paymentId}`);
  }
}

export async function deleteDocByAdmin(collectionName: string, id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, collectionName, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${collectionName}/${id}`);
  }
}

// Explicit admin-triggered one-time seed (<= 10 docs) for bootstrapping an empty Firestore database.
export async function seedCatalogOnceByAdmin(seed: AppState, adminUid: string): Promise<number> {
  try {
    const batch = writeBatch(db);
    let count = 0;

    batch.set(doc(db, 'settings', 'commission'), {
      ...seed.commission,
      updatedAt: serverTimestamp(),
    });
    count += 1;

    for (const tutor of seed.tutors.slice(0, 4)) {
      const payload: Record<string, unknown> = {
        id: tutor.id,
        ownerId: adminUid,
        name: tutor.name,
        initials: tutor.initials,
        university: tutor.university,
        major: tutor.major,
        year: tutor.year,
        category: tutor.category,
        subjects: tutor.subjects,
        bio: tutor.bio,
        hourlyRate: tutor.hourlyRate,
        isMutualFree: tutor.isMutualFree,
        format: tutor.format,
        locationNote: tutor.locationNote,
        responseTime: tutor.responseTime,
        verified: tutor.verified,
        plan: tutor.plan,
        baseCompletedSessions: tutor.baseCompletedSessions,
        weeklySlots: tutor.weeklySlots,
        joinedAt: tutor.joinedAt,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (tutor.avatarUrl) payload.avatarUrl = tutor.avatarUrl;
      batch.set(doc(db, 'tutors', tutor.id), payload);
      count += 1;
    }

    for (const group of seed.groups.slice(0, 3)) {
      batch.set(doc(db, 'groups', group.id), {
        id: group.id,
        creatorId: adminUid,
        title: group.title,
        university: group.university,
        subject: group.subject,
        category: group.category,
        organizerName: group.organizerName,
        meetingTime: group.meetingTime,
        location: group.location,
        capacity: group.capacity,
        joinedMembers: group.joinedMembers,
        memberIds: [adminUid],
        pricePerPerson: group.pricePerPerson,
        description: group.description,
        status: group.status,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      count += 1;
    }

    await batch.commit();
    return count;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'batch-seed');
  }
}
