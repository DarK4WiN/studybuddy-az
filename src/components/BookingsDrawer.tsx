import { Calendar, CheckCircle2, Clock, LogOut, Star, X, XCircle } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { translateDayFull } from '../i18n/translations';
import type { Booking, BookingStatus, UserAccount } from '../types';
import { formatAzn } from '../utils/studybuddy';

interface BookingsDrawerProps {
  open: boolean;
  onClose: () => void;
  currentUser: UserAccount | null;
  bookings: Booking[];
  onUpdateStatus: (bookingId: string, status: BookingStatus) => void;
  onOpenProfile: (tutorId: string) => void;
  onOpenAccountProfile?: () => void;
  onLogout: () => void;
  onOpenAuth: () => void;
}

export function BookingsDrawer({
  open,
  onClose,
  currentUser,
  bookings,
  onUpdateStatus,
  onOpenProfile,
  onOpenAccountProfile,
  onLogout,
  onOpenAuth,
}: BookingsDrawerProps) {
  const { t, language } = useLanguage();

  if (!open) return null;

  const statusMeta: Record<BookingStatus, { label: string; color: string; icon: typeof Clock }> = {
    pending: { label: t.common.pending, color: 'text-amber-700', icon: Clock },
    confirmed: { label: t.common.confirmed, color: 'text-[#0B63F6]', icon: CheckCircle2 },
    completed: { label: t.common.completed, color: 'text-emerald-700', icon: CheckCircle2 },
    cancelled: { label: t.common.cancelled, color: 'text-rose-700', icon: XCircle },
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={t.bookingsDrawer.ariaLabel}
    >
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-slate-200">
        <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">{t.bookingsDrawer.title}</h2>
            {currentUser && (
              onOpenAccountProfile ? (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenAccountProfile();
                  }}
                  className="text-xs text-[#0B63F6] hover:underline mt-0.5 cursor-pointer"
                >
                  {currentUser.fullName} · {currentUser.studentId || currentUser.university}
                </button>
              ) : (
                <p className="text-xs text-slate-500 mt-0.5">
                  {currentUser.fullName} · {currentUser.studentId || currentUser.university}
                </p>
              )
            )}
          </div>
          <button
            type="button"
            aria-label={t.common.close}
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {bookings.length === 0 ? (
            <div className="py-16 text-center">
              <Calendar className="w-8 h-8 text-slate-300 mx-auto mb-3" />
              <p className="text-sm font-semibold text-slate-900">{t.bookingsDrawer.emptyTitle}</p>
              <p className="text-xs text-slate-500 mt-1">{t.bookingsDrawer.emptyDesc}</p>
            </div>
          ) : (
            bookings.map((booking) => {
              const meta = statusMeta[booking.status];
              const StatusIcon = meta.icon;
              const ratePct = Math.round(booking.commissionRate * 100);
              return (
                <div key={booking.id} className="border-b border-slate-200 pb-4 last:border-b-0 space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-slate-900">{booking.subject}</p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {booking.tutorName} · {translateDayFull(booking.slotDay, language)}, {booking.slotTime}
                      </p>
                    </div>
                    <span className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${meta.color}`}>
                      <StatusIcon className="w-3.5 h-3.5" />
                      {meta.label}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
                    <span>
                      {booking.format === 'online' ? t.common.online : t.common.campus} ·{' '}
                      {t.bookingsDrawer.hoursUnit(booking.hours)} ·{' '}
                      {t.bookingsDrawer.planFeeLabel(booking.planApplied, ratePct)}
                    </span>
                    <span className="font-mono font-semibold text-slate-900">
                      {booking.grossAmount === 0 ? t.common.free : formatAzn(booking.grossAmount)}
                    </span>
                  </div>

                  {booking.note && <p className="text-xs text-slate-600">{booking.note}</p>}

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {booking.status === 'pending' && (
                      <button
                        type="button"
                        onClick={() => onUpdateStatus(booking.id, 'confirmed')}
                        className="px-3 py-1.5 rounded-lg bg-[#0B63F6] text-white text-xs font-semibold hover:bg-[#0952CC] cursor-pointer"
                      >
                        {t.bookingsDrawer.confirm}
                      </button>
                    )}
                    {booking.status === 'confirmed' && (
                      <button
                        type="button"
                        onClick={() => onUpdateStatus(booking.id, 'completed')}
                        className="px-3 py-1.5 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 cursor-pointer"
                      >
                        {t.bookingsDrawer.markCompleted}
                      </button>
                    )}
                    {(booking.status === 'pending' || booking.status === 'confirmed') && (
                      <button
                        type="button"
                        onClick={() => onUpdateStatus(booking.id, 'cancelled')}
                        className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 text-xs font-medium hover:bg-slate-50 cursor-pointer"
                      >
                        {t.bookingsDrawer.cancel}
                      </button>
                    )}
                    {booking.status === 'completed' && !booking.reviewed && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenProfile(booking.tutorId);
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer"
                      >
                        <Star className="w-3.5 h-3.5" />
                        {t.bookingsDrawer.writeReview}
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
          {currentUser ? (
            <>
              <span className="text-xs text-slate-600 truncate">
                {t.bookingsDrawer.planLabel}:{' '}
                {currentUser.plan === 'pilot'
                  ? t.common.pilot
                  : currentUser.plan === 'premium'
                    ? t.common.premium
                    : t.common.standard}
              </span>
              <button
                type="button"
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                {t.bookingsDrawer.logout}
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenAuth();
              }}
              className="w-full py-2.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer"
            >
              {t.bookingsDrawer.signInRegister}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
