import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Bookmark,
  Calendar,
  CheckCircle2,
  Loader2,
  LogOut,
  ShieldCheck,
  User as UserIcon,
  Users,
} from 'lucide-react';
import { UNIVERSITIES } from '../data/seed';
import { useLanguage } from '../i18n/LanguageContext';
import { translateDayFull } from '../i18n/translations';
import type {
  Booking,
  RoutePath,
  StudyGroup,
  TutorProfile,
  UserAccount,
} from '../types';
import { formatAzn } from '../utils/studybuddy';

interface ProfilePageProps {
  currentUser: UserAccount | null;
  bookings: Booking[];
  groups: StudyGroup[];
  tutors: TutorProfile[];
  bookmarks: string[];
  onSaveProfile: (patch: {
    fullName: string;
    university: string;
    studentId?: string;
    role: 'student' | 'tutor' | 'admin';
  }) => Promise<boolean>;
  onOpenBookings: () => void;
  onOpenAuth: () => void;
  onSelectTutor: (tutorId: string) => void;
  onNavigate: (path: RoutePath) => void;
  onLogout: () => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'SB';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function ProfilePage({
  currentUser,
  bookings,
  groups,
  tutors,
  bookmarks,
  onSaveProfile,
  onOpenBookings,
  onOpenAuth,
  onSelectTutor,
  onNavigate,
  onLogout,
}: ProfilePageProps) {
  const { t, language } = useLanguage();
  const [fullName, setFullName] = useState(currentUser?.fullName || '');
  const [university, setUniversity] = useState(String(currentUser?.university || ''));
  const [studentId, setStudentId] = useState(currentUser?.studentId || '');
  const [role, setRole] = useState<'student' | 'tutor' | 'admin'>(currentUser?.role || 'student');
  const [saving, setSaving] = useState(false);
  const [savedFlag, setSavedFlag] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!currentUser) return;
    setFullName(currentUser.fullName);
    setUniversity(String(currentUser.university || ''));
    setStudentId(currentUser.studentId || '');
    setRole(currentUser.role);
    setFieldErrors({});
  }, [currentUser]);

  if (!currentUser) {
    return (
      <div className="min-h-[calc(100vh-12rem)] flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-sm space-y-5">
          <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center mx-auto">
            <UserIcon className="w-6 h-6" />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-xl font-bold text-slate-900">{t.profile.signInTitle}</h1>
            <p className="text-sm text-slate-600 leading-relaxed">{t.profile.signInDesc}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-1">
            <button
              type="button"
              onClick={onOpenAuth}
              className="px-5 py-2.5 rounded-lg bg-[#0B63F6] hover:bg-[#0952CC] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {t.header.signInRegister}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="px-5 py-2.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 text-sm font-semibold transition-colors cursor-pointer"
            >
              {t.common.backHome}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const joinedGroups = groups.filter(
    (g) =>
      (Array.isArray(g.memberIds) && g.memberIds.includes(currentUser.id)) ||
      g.joinedMembers.includes(currentUser.fullName)
  );
  const savedTutors = tutors.filter((tutor) => bookmarks.includes(tutor.id));
  const completedCount = bookings.filter((b) => b.status === 'completed').length;
  const recentBookings = bookings.slice(0, 4);

  const planLabel =
    currentUser.plan === 'pilot'
      ? t.common.pilot
      : currentUser.plan === 'premium'
        ? t.common.premium
        : t.common.standard;

  const roleLabel =
    currentUser.role === 'admin'
      ? t.common.adminRole
      : currentUser.role === 'tutor'
        ? t.common.tutorRole
        : t.common.studentRole;

  const statusLabel =
    currentUser.status === 'active'
      ? t.common.active
      : currentUser.status === 'suspended'
        ? t.common.suspended
        : t.common.pending;

  const universityOptions =
    university && !UNIVERSITIES.includes(university as (typeof UNIVERSITIES)[number])
      ? [university, ...UNIVERSITIES]
      : [...UNIVERSITIES];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    const trimmedName = fullName.trim();
    const trimmedId = studentId.trim().toUpperCase();

    if (trimmedName.length < 3 || !trimmedName.includes(' ')) {
      errs.fullName = t.profile.errFullName;
    }
    if (!university) {
      errs.university = t.profile.errUniversity;
    }
    if (trimmedId && trimmedId.length < 4) {
      errs.studentId = t.profile.errStudentId;
    }

    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSaving(true);
    setSavedFlag(false);
    try {
      const ok = await onSaveProfile({
        fullName: trimmedName,
        university,
        studentId: trimmedId || undefined,
        role: currentUser.role === 'admin' ? 'admin' : role === 'tutor' ? 'tutor' : 'student',
      });
      if (ok) {
        setSavedFlag(true);
        window.setTimeout(() => setSavedFlag(false), 3000);
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Dark editorial header card */}
      <section className="rounded-2xl bg-[#0A0D12] text-white p-6 sm:p-8 border border-white/10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4 sm:gap-5 min-w-0">
            <div className="w-16 h-16 rounded-2xl bg-[#0B63F6] text-white flex items-center justify-center text-xl font-bold shrink-0">
              {getInitials(currentUser.fullName)}
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl font-bold tracking-tight truncate">{currentUser.fullName}</h1>
                {currentUser.verified && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {t.common.verified}
                  </span>
                )}
              </div>
              <p className="text-sm text-slate-300 truncate">{currentUser.email}</p>
              <p className="text-xs text-slate-400">
                {currentUser.university} · {roleLabel} · {planLabel}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenBookings}
              className="px-4 py-2 rounded-lg bg-[#0B63F6] hover:bg-[#0952CC] text-white text-xs font-semibold transition-colors cursor-pointer tabular-nums"
            >
              {t.header.myLessons} ({bookings.length})
            </button>
            {currentUser.role === 'admin' && (
              <button
                type="button"
                onClick={() => onNavigate('/admin')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-white/20 text-white hover:bg-white/10 text-xs font-semibold transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                {t.profile.openAdminPanel}
              </button>
            )}
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/15 text-slate-200 hover:bg-white/10 text-xs font-semibold transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              {t.bookingsDrawer.logout}
            </button>
          </div>
        </div>
      </section>

      {/* Summary metrics */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>{t.profile.statsBookings}</span>
            <Calendar className="w-4 h-4 text-[#0B63F6]" />
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2 tabular-nums">{bookings.length}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>{t.profile.statsCompleted}</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2 tabular-nums">{completedCount}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>{t.profile.statsGroups}</span>
            <Users className="w-4 h-4 text-[#0B63F6]" />
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2 tabular-nums">{joinedGroups.length}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>{t.profile.statsSavedTutors}</span>
            <Bookmark className="w-4 h-4 text-slate-700" />
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2 tabular-nums">{savedTutors.length}</p>
        </div>
      </section>

      {/* Main content grid */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left: Edit profile form */}
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">{t.profile.editTitle}</h2>
            <p className="text-xs text-slate-500 mt-1">{t.profile.editSubtitle}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="profile-name" className="block text-xs font-semibold text-slate-700 mb-1">
                {t.profile.fullNameLabel}
              </label>
              <input
                id="profile-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-[#0B63F6] focus:outline-none"
              />
              {fieldErrors.fullName && (
                <p className="text-xs text-rose-700 mt-1">{fieldErrors.fullName}</p>
              )}
            </div>

            <div>
              <label htmlFor="profile-university" className="block text-xs font-semibold text-slate-700 mb-1">
                {t.profile.universityLabel}
              </label>
              <select
                id="profile-university"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:border-[#0B63F6] focus:outline-none"
              >
                <option value="">{t.common.selectPlaceholder}</option>
                {universityOptions.map((uni) => (
                  <option key={uni} value={uni}>
                    {uni}
                  </option>
                ))}
              </select>
              {fieldErrors.university && (
                <p className="text-xs text-rose-700 mt-1">{fieldErrors.university}</p>
              )}
            </div>

            <div>
              <label htmlFor="profile-student-id" className="block text-xs font-semibold text-slate-700 mb-1">
                {t.profile.studentIdLabel}
              </label>
              <input
                id="profile-student-id"
                type="text"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                placeholder={t.profile.studentIdPlaceholder}
                className="w-full px-3.5 py-2.5 text-sm font-mono uppercase rounded-lg border border-slate-300 focus:border-[#0B63F6] focus:outline-none"
              />
              {fieldErrors.studentId && (
                <p className="text-xs text-rose-700 mt-1">{fieldErrors.studentId}</p>
              )}
            </div>

            <div>
              <label htmlFor="profile-role" className="block text-xs font-semibold text-slate-700 mb-1">
                {t.profile.roleLabel}
              </label>
              {currentUser.role === 'admin' ? (
                <div className="space-y-1">
                  <input
                    id="profile-role"
                    type="text"
                    readOnly
                    value={t.common.adminRole}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 bg-slate-50 text-slate-600"
                  />
                  <p className="text-xs text-slate-500">{t.profile.roleAdminLocked}</p>
                </div>
              ) : (
                <select
                  id="profile-role"
                  value={role === 'tutor' ? 'tutor' : 'student'}
                  onChange={(e) => setRole(e.target.value as 'student' | 'tutor')}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:border-[#0B63F6] focus:outline-none"
                >
                  <option value="student">{t.auth.goalStudent}</option>
                  <option value="tutor">{t.auth.goalTutor}</option>
                </select>
              )}
            </div>

            <div className="pt-1 flex items-center gap-3">
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2.5 rounded-lg bg-[#0B63F6] hover:bg-[#0952CC] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60 inline-flex items-center gap-2"
              >
                {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                {t.profile.saveChanges}
              </button>
              {savedFlag && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" />
                  {t.profile.savedNote}
                </span>
              )}
            </div>
          </form>
        </section>

        {/* Right: Account summary + activity */}
        <div className="lg:col-span-7 space-y-6">
          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900">{t.profile.accountSummary}</h2>
            <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
              <div className="border-b border-slate-100 pb-3">
                <dt className="text-xs text-slate-500">{t.profile.emailLabel}</dt>
                <dd className="font-medium text-slate-900 mt-0.5 truncate">{currentUser.email}</dd>
              </div>
              <div className="border-b border-slate-100 pb-3">
                <dt className="text-xs text-slate-500">{t.profile.planLabel}</dt>
                <dd className="font-medium text-slate-900 mt-0.5">{planLabel}</dd>
              </div>
              <div className="border-b border-slate-100 pb-3">
                <dt className="text-xs text-slate-500">{t.profile.statusLabel}</dt>
                <dd className="font-medium text-slate-900 mt-0.5">{statusLabel}</dd>
              </div>
              <div className="border-b border-slate-100 pb-3">
                <dt className="text-xs text-slate-500">{t.profile.memberSinceLabel}</dt>
                <dd className="font-mono text-xs font-medium text-slate-900 mt-1">{currentUser.createdAt}</dd>
              </div>
              <div className="border-b border-slate-100 pb-3 sm:border-b-0 sm:pb-0">
                <dt className="text-xs text-slate-500">{t.profile.totalSpentLabel}</dt>
                <dd className="font-mono font-semibold text-slate-900 mt-0.5 tabular-nums">
                  {formatAzn(currentUser.totalSpent)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">{t.profile.totalEarnedLabel}</dt>
                <dd className="font-mono font-semibold text-slate-900 mt-0.5 tabular-nums">
                  {formatAzn(currentUser.totalEarned)}
                </dd>
              </div>
            </dl>
          </section>

          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-slate-900">{t.profile.recentBookingsTitle}</h2>
              {bookings.length > 0 && (
                <button
                  type="button"
                  onClick={onOpenBookings}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B63F6] hover:text-[#0952CC] cursor-pointer"
                >
                  {t.profile.viewAllBookings}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {recentBookings.length === 0 ? (
              <p className="text-sm text-slate-500">{t.profile.recentBookingsEmpty}</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {recentBookings.map((booking) => (
                  <div key={booking.id} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 truncate">{booking.subject}</p>
                      <p className="text-xs text-slate-500 mt-0.5 truncate">
                        {booking.tutorName} · {translateDayFull(booking.slotDay, language)}, {booking.slotTime}
                      </p>
                    </div>
                    <span className="font-mono text-xs font-semibold text-slate-900 shrink-0 tabular-nums">
                      {booking.grossAmount === 0 ? t.common.free : formatAzn(booking.grossAmount)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <div className="grid sm:grid-cols-2 gap-6">
            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-bold text-slate-900">{t.profile.myGroupsTitle}</h2>
                <button
                  type="button"
                  onClick={() => onNavigate('/groups')}
                  className="text-xs font-semibold text-[#0B63F6] hover:text-[#0952CC] cursor-pointer shrink-0"
                >
                  {t.profile.browseGroups}
                </button>
              </div>
              {joinedGroups.length === 0 ? (
                <p className="text-xs text-slate-500 leading-relaxed">{t.profile.myGroupsEmpty}</p>
              ) : (
                <ul className="space-y-2.5">
                  {joinedGroups.slice(0, 4).map((group) => (
                    <li key={group.id} className="text-xs border-b border-slate-100 pb-2 last:border-b-0 last:pb-0">
                      <p className="font-semibold text-slate-900 truncate">{group.title}</p>
                      <p className="text-slate-500 mt-0.5 truncate">{group.meetingTime}</p>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-bold text-slate-900">{t.profile.savedTutorsTitle}</h2>
                <button
                  type="button"
                  onClick={() => onNavigate('/tutors')}
                  className="text-xs font-semibold text-[#0B63F6] hover:text-[#0952CC] cursor-pointer shrink-0"
                >
                  {t.profile.browseTutors}
                </button>
              </div>
              {savedTutors.length === 0 ? (
                <p className="text-xs text-slate-500 leading-relaxed">{t.profile.savedTutorsEmpty}</p>
              ) : (
                <ul className="space-y-2.5">
                  {savedTutors.slice(0, 4).map((tutor) => (
                    <li key={tutor.id}>
                      <button
                        type="button"
                        onClick={() => onSelectTutor(tutor.id)}
                        className="w-full text-left flex items-center justify-between gap-2 py-1 hover:text-[#0B63F6] transition-colors cursor-pointer"
                      >
                        <span className="min-w-0">
                          <span className="block text-xs font-semibold text-slate-900 truncate">{tutor.name}</span>
                          <span className="block text-[11px] text-slate-500 truncate">{tutor.university}</span>
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
