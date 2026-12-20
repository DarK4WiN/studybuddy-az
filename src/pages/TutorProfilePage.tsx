import { useState, type FormEvent } from 'react';
import { ArrowLeft, Bookmark, Calendar, CheckCircle2, MessageSquare, ShieldCheck, Star } from 'lucide-react';
import { Avatar } from '../components/Avatar';
import { useLanguage } from '../i18n/LanguageContext';
import { translateDayFull, translateDayShort, translateYear } from '../i18n/translations';
import type {
  Booking,
  CommissionSettings,
  Review,
  TutorProfile,
  UserAccount,
  WeeklySlot,
} from '../types';
import { calculateSessionCommission, computeTutorStats, formatAzn } from '../utils/studybuddy';

interface TutorProfilePageProps {
  tutor: TutorProfile;
  reviews: Review[];
  bookings: Booking[];
  commission: CommissionSettings;
  currentUser: UserAccount | null;
  bookmarked: boolean;
  onBack: () => void;
  onToggleBookmark: () => void;
  onBookSession: (input: {
    tutor: TutorProfile;
    slot: WeeklySlot;
    subject: string;
    hours: number;
    format: 'online' | 'campus';
    note: string;
  }) => void;
  onStartChat: (tutorId: string) => void;
  onSubmitReview: (input: {
    tutorId: string;
    bookingId?: string;
    rating: number;
    comment: string;
  }) => void;
  onRequireAuth: () => void;
}

export function TutorProfilePage({
  tutor,
  reviews,
  bookings,
  commission,
  currentUser,
  bookmarked,
  onBack,
  onToggleBookmark,
  onBookSession,
  onStartChat,
  onSubmitReview,
  onRequireAuth,
}: TutorProfilePageProps) {
  const { t, language } = useLanguage();
  const tutorReviews = reviews.filter((r) => r.tutorId === tutor.id);
  const stats = computeTutorStats(tutor, reviews, bookings);

  const completedBooking = currentUser
    ? bookings.find(
        (b) =>
          b.tutorId === tutor.id &&
          b.studentId === currentUser.id &&
          b.status === 'completed' &&
          !b.reviewed
      )
    : undefined;

  const firstFree = tutor.weeklySlots.find((s) => !s.booked);
  const [selectedSlotId, setSelectedSlotId] = useState<string>(firstFree?.id || '');
  const [selectedSubject, setSelectedSubject] = useState(tutor.subjects[0] || '');
  const [hours, setHours] = useState<number>(1);
  const [sessionFormat, setSessionFormat] = useState<'online' | 'campus'>(
    tutor.format === 'campus' ? 'campus' : 'online'
  );
  const [note, setNote] = useState('');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const selectedSlot = tutor.weeklySlots.find((s) => s.id === selectedSlotId);
  const effectivePlan = currentUser?.plan ?? commission.activeGlobalMode;
  const price = calculateSessionCommission(
    tutor.hourlyRate,
    hours,
    effectivePlan,
    commission,
    tutor.isMutualFree
  );

  const handleBook = (e: FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      onRequireAuth();
      return;
    }
    if (!selectedSlot || selectedSlot.booked) return;
    onBookSession({
      tutor,
      slot: selectedSlot,
      subject: selectedSubject,
      hours,
      format: sessionFormat,
      note: note.trim(),
    });
    setBookingConfirmed(true);
    setNote('');
    const next = tutor.weeklySlots.find((s) => !s.booked && s.id !== selectedSlot.id);
    setSelectedSlotId(next?.id || '');
  };

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    onSubmitReview({
      tutorId: tutor.id,
      bookingId: completedBooking?.id,
      rating: reviewRating,
      comment: reviewComment.trim(),
    });
    setReviewComment('');
    setReviewSubmitted(true);
  };

  const feePct = Math.round(price.commissionRate * 100);
  const feeBadgeLabel = tutor.isMutualFree
    ? effectivePlan === 'standard'
      ? t.tutorProfile.mutualStandardLabel(feePct)
      : effectivePlan === 'pilot'
        ? `${t.common.pilot} 0%`
        : `${t.common.premium} 0%`
    : effectivePlan === 'pilot'
      ? `${t.common.pilot} ${feePct}%`
      : effectivePlan === 'premium'
        ? `${t.common.premium} ${feePct}%`
        : `${t.common.standard} ${feePct}%`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        {t.tutorProfile.backToAll}
      </button>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <Avatar name={tutor.name} initials={tutor.initials} src={tutor.avatarUrl} size="xl" />
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-2xl font-bold text-slate-900">{tutor.name}</h1>
                    {tutor.verified && (
                      <ShieldCheck className="w-5 h-5 text-[#0B63F6]" aria-label={t.common.verified} />
                    )}
                  </div>
                  <p className="text-sm text-slate-600 mt-0.5">{tutor.university}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {tutor.major} · {translateYear(tutor.year, language)} · {tutor.locationNote}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onToggleBookmark}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-semibold shrink-0 cursor-pointer ${
                  bookmarked
                    ? 'bg-slate-900 border-slate-900 text-white'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                {bookmarked ? t.tutorProfile.saved : t.tutorProfile.save}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 py-5 border-y border-slate-200 text-center tabular-nums">
              <div>
                <p className="font-mono text-2xl font-bold text-slate-900">{stats.rating.toFixed(1)} ★</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {t.tutorProfile.reviewsLabel(stats.reviewCount)}
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold text-slate-900">{stats.completedSessions}</p>
                <p className="text-xs text-slate-500 mt-0.5">{t.tutorProfile.completedLessons}</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold text-slate-900">{tutor.responseTime}</p>
                <p className="text-xs text-slate-500 mt-0.5">{t.tutorProfile.avgResponse}</p>
              </div>
            </div>

            <div>
              <h2 className="text-base font-bold text-slate-900 mb-2">{t.tutorProfile.aboutHeading}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{tutor.bio}</p>
            </div>

            <div>
              <h2 className="text-base font-bold text-slate-900 mb-2">{t.tutorProfile.subjectsHeading}</h2>
              <p className="text-sm font-medium text-slate-700">{tutor.subjects.join(' · ')}</p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">
                {t.tutorProfile.studentReviews(tutorReviews.length)}
              </h2>
              <span className="text-xs text-slate-500">{t.tutorProfile.verifiedSessionsOnly}</span>
            </div>

            <div className="divide-y divide-slate-200">
              {tutorReviews.map((review) => (
                <div key={review.id} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-900">
                      {review.authorName} ·{' '}
                      <span className="font-normal text-slate-500">{review.authorUniversity}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-slate-700 tabular-nums">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      {review.rating.toFixed(1)} · {review.createdAt}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{review.comment}</p>
                </div>
              ))}
            </div>

            <div className="pt-5 border-t border-slate-200 space-y-3">
              <h3 className="text-sm font-bold text-slate-900">{t.tutorProfile.addReview}</h3>
              {reviewSubmitted ? (
                <p className="text-xs text-emerald-800 bg-emerald-50 px-3.5 py-2.5 rounded-lg inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  {t.tutorProfile.reviewSuccess}
                </p>
              ) : completedBooking ? (
                <form onSubmit={handleReviewSubmit} className="space-y-3">
                  <p className="text-xs text-emerald-700">
                    {t.tutorProfile.reviewUnlockedPrefix(
                      completedBooking.subject,
                      translateDayFull(completedBooking.slotDay, language),
                      completedBooking.slotTime
                    )}
                  </p>
                  <select
                    aria-label={t.tutorProfile.ratingAria}
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
                  >
                    {t.tutorProfile.ratingOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <textarea
                    rows={3}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder={t.tutorProfile.reviewPlaceholder}
                    className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 focus:border-[#0B63F6] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer"
                  >
                    {t.tutorProfile.publishReview}
                  </button>
                </form>
              ) : (
                <p className="text-xs text-slate-500">{t.tutorProfile.reviewLockedHint}</p>
              )}
            </div>
          </div>
        </div>

        <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
          <form onSubmit={handleBook} className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex items-start justify-between border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs text-slate-500">{t.tutorProfile.sessionFee}</p>
                <p className="font-mono text-2xl font-bold text-slate-900 mt-0.5 tabular-nums">
                  {tutor.isMutualFree ? t.common.free : `${formatAzn(tutor.hourlyRate)} / ${t.common.hour}`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onStartChat(tutor.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                {t.tutorProfile.writeMessage}
              </button>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2.5">
                <Calendar className="w-4 h-4 text-[#0B63F6]" />
                <p className="text-xs font-semibold text-slate-800">{t.tutorProfile.pickSlotHeading}</p>
              </div>
              <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label={t.tutorProfile.slotsAria}>
                {tutor.weeklySlots.map((slot) => {
                  const active = selectedSlotId === slot.id && !slot.booked;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      disabled={slot.booked}
                      onClick={() => {
                        setSelectedSlotId(slot.id);
                        setBookingConfirmed(false);
                      }}
                      className={`px-3 py-2.5 rounded-lg border text-left transition-colors tabular-nums ${
                        slot.booked
                          ? 'bg-slate-50 border-slate-200 text-slate-400 line-through cursor-not-allowed'
                          : active
                            ? 'bg-[#0B63F6] border-[#0B63F6] text-white cursor-pointer'
                            : 'bg-white border-slate-200 text-slate-800 hover:border-slate-400 cursor-pointer'
                      }`}
                    >
                      <span className="block text-xs font-semibold">
                        {translateDayFull(slot.dayFull, language)}
                      </span>
                      <span className={`block text-[11px] font-mono ${active ? 'text-blue-100' : 'text-slate-500'}`}>
                        {slot.time} {slot.booked ? t.tutorProfile.bookedSuffix : ''}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="bk-subject" className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.tutorProfile.subjectLabel}
                </label>
                <select
                  id="bk-subject"
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                >
                  {tutor.subjects.map((sub) => (
                    <option key={sub} value={sub}>
                      {sub}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="bk-hours" className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.tutorProfile.durationLabel}
                </label>
                <select
                  id="bk-hours"
                  value={hours}
                  onChange={(e) => setHours(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                >
                  <option value={1}>{t.tutorProfile.hoursOption(1)}</option>
                  <option value={2}>{t.tutorProfile.hoursOption(2)}</option>
                </select>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-700 mb-1.5">{t.tutorProfile.formatLabel}</p>
              <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => setSessionFormat('online')}
                  className={`py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                    sessionFormat === 'online' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  {t.tutorProfile.online}
                </button>
                <button
                  type="button"
                  onClick={() => setSessionFormat('campus')}
                  className={`py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                    sessionFormat === 'campus' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  {t.tutorProfile.campus}
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="bk-note" className="block text-xs font-semibold text-slate-700 mb-1">
                {t.tutorProfile.noteLabel}
              </label>
              <textarea
                id="bk-note"
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={t.tutorProfile.notePlaceholder}
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:border-[#0B63F6] focus:outline-none"
              />
            </div>

            <div className="bg-slate-50 rounded-xl p-3.5 text-xs space-y-1.5 tabular-nums border border-slate-200">
              <div className="flex justify-between text-slate-600">
                <span>{t.tutorProfile.feeLine(hours)}</span>
                <span className="font-mono">
                  {price.grossAmount === 0 ? t.common.free : formatAzn(price.grossAmount)}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>
                  {t.tutorProfile.platformFeeLabel} ({feeBadgeLabel})
                </span>
                <span className="font-mono">{formatAzn(price.platformFee)}</span>
              </div>
              <div className="flex justify-between font-semibold text-slate-900 pt-1.5 border-t border-slate-200">
                <span>{t.tutorProfile.tutorNetLabel}</span>
                <span className="font-mono">{price.tutorNet === 0 ? '0 AZN' : formatAzn(price.tutorNet)}</span>
              </div>
            </div>

            {bookingConfirmed && (
              <p className="text-xs text-emerald-800 bg-emerald-50 px-3 py-2.5 rounded-lg">
                {t.tutorProfile.bookingCreatedHint}
              </p>
            )}

            <button
              type="submit"
              disabled={!selectedSlot || selectedSlot.booked}
              className="w-full py-3 rounded-lg bg-[#0B63F6] hover:bg-[#0952CC] disabled:bg-slate-300 text-white text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              {selectedSlot && !selectedSlot.booked
                ? t.tutorProfile.reserveCta(translateDayShort(selectedSlot.day, language), selectedSlot.time)
                : t.tutorProfile.chooseFreeSlot}
            </button>
          </form>
        </aside>
      </div>
    </div>
  );
}
