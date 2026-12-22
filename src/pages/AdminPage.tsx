import { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Calendar,
  CheckCircle2,
  CreditCard,
  Database,
  Download,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  RotateCcw,
  Search,
  Settings,
  ShieldCheck,
  Trash2,
  Users,
  XCircle,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { translateDayFull } from '../i18n/translations';
import type {
  AppState,
  BookingStatus,
  CommissionSettings,
  PaymentStatus,
  PlanTier,
  UserStatus,
} from '../types';
import { buildCsvContent, computeAdminMetrics, formatAzn } from '../utils/studybuddy';

type AdminTab =
  | 'overview'
  | 'users'
  | 'bookings'
  | 'payments'
  | 'groups'
  | 'reviews'
  | 'settings';

interface AdminPageProps {
  state: AppState;
  onUpdateUser: (userId: string, patch: Partial<{ verified: boolean; status: UserStatus; plan: PlanTier }>) => void;
  onDeleteUser: (userId: string) => void;
  onUpdateBookingStatus: (bookingId: string, status: BookingStatus) => void;
  onUpdatePaymentStatus: (paymentId: string, status: PaymentStatus) => void;
  onDeleteGroup: (groupId: string) => void;
  onDeleteWaitlist: (id: string) => void;
  onDeleteReview: (reviewId: string) => void;
  onUpdateCommission: (patch: Partial<CommissionSettings>) => void;
  onResetDemoData: () => void;
  onSeedCatalog?: () => void;
  onRemoveSeedCatalog?: () => void;
  demoPreviewActive?: boolean;
  onToggleDemoPreview?: () => void;
  onLogout: () => void;
}

const CHART_COLORS = ['#0B63F6', '#0F172A', '#15803D', '#D97706', '#64748B'];

function triggerCsvDownload(filename: string, content: string) {
  const blob = new Blob([`\uFEFF${content}`], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function AdminPage({
  state,
  onUpdateUser,
  onDeleteUser,
  onUpdateBookingStatus,
  onUpdatePaymentStatus,
  onDeleteGroup,
  onDeleteWaitlist,
  onDeleteReview,
  onUpdateCommission,
  onResetDemoData,
  onSeedCatalog,
  onRemoveSeedCatalog,
  demoPreviewActive = false,
  onToggleDemoPreview,
  onLogout,
}: AdminPageProps) {
  const { t, language } = useLanguage();
  const [tab, setTab] = useState<AdminTab>('overview');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const metrics = computeAdminMetrics({
    users: state.users,
    tutors: state.tutors,
    bookings: state.bookings,
    payments: state.payments,
    groups: state.groups,
    waitlist: state.waitlist,
    premiumMonthlyPrice: state.commission.premiumMonthlyPrice,
  });

  const navItems: Array<{ id: AdminTab; label: string; icon: typeof LayoutDashboard }> = [
    { id: 'overview', label: t.admin.tabs.overview, icon: LayoutDashboard },
    { id: 'users', label: t.admin.tabs.users(state.users.length), icon: Users },
    { id: 'bookings', label: t.admin.tabs.bookings(state.bookings.length), icon: Calendar },
    { id: 'payments', label: t.admin.tabs.payments(state.payments.length), icon: CreditCard },
    { id: 'groups', label: t.admin.tabs.groups, icon: ShieldCheck },
    { id: 'reviews', label: t.admin.tabs.reviews(state.reviews.length), icon: MessageSquare },
    { id: 'settings', label: t.admin.tabs.settings, icon: Settings },
  ];

  const q = search.trim().toLowerCase();

  const filteredUsers = state.users.filter((u) => {
    if (statusFilter !== 'all' && u.status !== statusFilter) return false;
    if (!q) return true;
    return [u.fullName, u.email, u.university, u.studentId || '', u.role].join(' ').toLowerCase().includes(q);
  });

  const filteredBookings = state.bookings.filter((b) => {
    if (statusFilter !== 'all' && b.status !== statusFilter) return false;
    if (!q) return true;
    return [b.studentName, b.tutorName, b.subject, b.university].join(' ').toLowerCase().includes(q);
  });

  const filteredPayments = state.payments.filter((p) => {
    if (statusFilter !== 'all' && p.status !== statusFilter) return false;
    if (!q) return true;
    return [p.id, p.studentName, p.tutorName, p.university, p.method].join(' ').toLowerCase().includes(q);
  });

  const exportUsersCsv = () => {
    const csv = buildCsvContent(
      t.admin.csvUsersHeaders,
      state.users.map((u) => [
        u.id,
        u.fullName,
        u.email,
        u.studentId || '',
        u.university,
        u.role,
        u.plan,
        u.verified ? t.common.yes : t.common.no,
        u.status,
        u.createdAt,
      ])
    );
    triggerCsvDownload('studybuddy-users.csv', csv);
  };

  const exportPaymentsCsv = () => {
    const csv = buildCsvContent(
      t.admin.csvPaymentsHeaders,
      state.payments.map((p) => [
        p.id,
        p.bookingId,
        p.studentName,
        p.tutorName,
        p.plan,
        p.grossAmount,
        p.platformFee,
        p.tutorNet,
        p.status,
        p.method,
        p.createdAt,
      ])
    );
    triggerCsvDownload('studybuddy-payments.csv', csv);
  };

  const planLabel = (plan: PlanTier) =>
    plan === 'pilot'
      ? `${t.common.pilot} (${Math.round(state.commission.pilotFeeRate * 100)}%)`
      : plan === 'premium'
        ? `${t.common.premium} (${Math.round(state.commission.premiumFeeRate * 100)}%)`
        : `${t.common.standard} (${Math.round(state.commission.standardFeeRate * 100)}%)`;

  const roleLabel = (role: string) =>
    role === 'admin' ? t.common.adminRole : role === 'tutor' ? t.common.tutorRole : t.common.studentRole;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <aside className="w-full lg:w-64 shrink-0 bg-white border border-slate-200 rounded-2xl p-3 space-y-1">
          <div className="px-3 py-2.5 border-b border-slate-100 mb-2">
            <p className="text-xs font-semibold text-[#0B63F6]">{t.admin.panelEyebrow}</p>
            <p className="text-sm font-bold text-slate-900">{t.admin.panelTitle}</p>
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id);
                  setSearch('');
                  setStatusFilter('all');
                }}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer text-left ${
                  active ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate tabular-nums">{item.label}</span>
              </button>
            );
          })}
          <div className="pt-2 mt-2 border-t border-slate-100 space-y-1">
            <button
              type="button"
              onClick={exportUsersCsv}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              {t.admin.usersCsv}
            </button>
            <button
              type="button"
              onClick={exportPaymentsCsv}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              {t.admin.paymentsCsv}
            </button>
            {onToggleDemoPreview && (
              <button
                type="button"
                onClick={onToggleDemoPreview}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                  demoPreviewActive
                    ? 'bg-amber-100 text-amber-900 hover:bg-amber-200'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {demoPreviewActive ? t.admin.hideDemoData : t.admin.showDemoData}
              </button>
            )}
            {onSeedCatalog && (
              <button
                type="button"
                onClick={onSeedCatalog}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-[#0B63F6] hover:bg-blue-50 cursor-pointer"
              >
                <Database className="w-3.5 h-3.5" />
                {t.admin.seedCatalog}
              </button>
            )}
            {onRemoveSeedCatalog && (
              <button
                type="button"
                onClick={onRemoveSeedCatalog}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-rose-700 hover:bg-rose-50 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                {t.admin.removeSeedCatalog}
              </button>
            )}
            <button
              type="button"
              onClick={onResetDemoData}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {t.admin.refreshLocal}
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              {t.admin.logout}
            </button>
          </div>
        </aside>

        <section className="flex-1 min-w-0 space-y-6 w-full">
          {demoPreviewActive && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-amber-900">
              <p className="font-medium">{t.admin.demoBannerText}</p>
              {onToggleDemoPreview && (
                <button
                  type="button"
                  onClick={onToggleDemoPreview}
                  className="px-3 py-1.5 rounded-lg bg-amber-900 text-white font-semibold hover:bg-amber-950 cursor-pointer shrink-0"
                >
                  {t.admin.hideDemoData}
                </button>
              )}
            </div>
          )}
          {tab === 'overview' && (
            <>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">{t.admin.overviewTitle}</h1>
                  <p className="text-xs text-slate-500 mt-0.5">{t.admin.overviewSubtitle}</p>
                </div>
                <span className="text-xs font-medium text-slate-700">
                  {t.admin.activeMode}{' '}
                  <strong className="text-[#0B63F6]">{planLabel(state.commission.activeGlobalMode)}</strong>
                </span>
              </div>

              <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 tabular-nums">
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500">{t.admin.kpiTotalUsers}</p>
                  <p className="font-mono text-2xl font-bold text-slate-900 mt-1">{metrics.totalUsers}</p>
                  <p className="text-[11px] text-emerald-700 mt-1">
                    {t.admin.kpiVerifiedCount(metrics.verifiedUsers)}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500">{t.admin.kpiGmv}</p>
                  <p className="font-mono text-2xl font-bold text-slate-900 mt-1">{formatAzn(metrics.totalGMV)}</p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    {t.admin.kpiPaidSessions(state.payments.filter((p) => p.status === 'paid').length)}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500">{t.admin.kpiPlatformRevenue}</p>
                  <p className="font-mono text-2xl font-bold text-[#0B63F6] mt-1">
                    {formatAzn(metrics.platformCommissionRevenue + metrics.subscriptionRevenue)}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1 whitespace-nowrap">
                    {t.admin.kpiRevenueSplit(
                      formatAzn(metrics.platformCommissionRevenue),
                      formatAzn(metrics.subscriptionRevenue)
                    )}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500">{t.admin.kpiBookings}</p>
                  <p className="font-mono text-2xl font-bold text-slate-900 mt-1">{metrics.totalBookings}</p>
                  <p className="text-[11px] text-amber-700 mt-1">
                    {t.admin.kpiBookingsSplit(metrics.pendingBookings, metrics.completedBookings)}
                  </p>
                </div>
              </div>

              <div className="grid lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6">
                  <h2 className="text-sm font-bold text-slate-900 mb-4">{t.admin.chartByUni}</h2>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={metrics.byUniversity}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                        <XAxis dataKey="university" tick={{ fontSize: 12, fill: '#475569' }} />
                        <YAxis tick={{ fontSize: 12, fill: '#475569' }} />
                        <Tooltip
                          formatter={(value) => [`${value} AZN`, t.admin.chartRevenueLabel]}
                          contentStyle={{ borderRadius: 10, border: '1px solid #E2E8F0', fontSize: 12 }}
                        />
                        <Bar dataKey="revenue" fill="#0B63F6" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6">
                  <h2 className="text-sm font-bold text-slate-900 mb-4">{t.admin.chartByPlan}</h2>
                  <div className="h-52 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={metrics.byPlan}
                          dataKey="count"
                          nameKey="name"
                          innerRadius={52}
                          outerRadius={80}
                          paddingAngle={3}
                        >
                          {metrics.byPlan.map((entry, idx) => (
                            <Cell key={entry.name} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-1.5 text-xs tabular-nums">
                    {metrics.byPlan.map((p, idx) => (
                      <div key={p.name} className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 text-slate-700">
                          <span
                            className="w-2.5 h-2.5 rounded-sm shrink-0"
                            style={{ backgroundColor: CHART_COLORS[idx % CHART_COLORS.length] }}
                          />
                          {p.name}
                        </span>
                        <span className="font-mono text-slate-900 font-semibold">
                          {t.admin.peopleCount(p.count)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4 tabular-nums">
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500">{t.admin.kpiTutorPayouts}</p>
                  <p className="font-mono text-xl font-bold text-slate-900 mt-1">
                    {formatAzn(metrics.totalTutorPayouts)}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500">{t.admin.kpiActiveGroups}</p>
                  <p className="font-mono text-xl font-bold text-slate-900 mt-1">{metrics.activeGroups}</p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500">{t.admin.kpiWaitlist}</p>
                  <p className="font-mono text-xl font-bold text-slate-900 mt-1">{metrics.waitlistCount}</p>
                </div>
              </div>
            </>
          )}

          {tab === 'users' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h1 className="text-2xl font-bold text-slate-900">{t.admin.usersTitle}</h1>
                <div className="flex flex-wrap gap-2">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder={t.admin.usersSearchPlaceholder}
                      className="pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                    />
                  </div>
                  <select
                    aria-label={t.admin.statusFilterAria}
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                  >
                    <option value="all">{t.admin.allStatuses}</option>
                    <option value="active">{t.common.active}</option>
                    <option value="pending">{t.admin.pendingApproval}</option>
                    <option value="suspended">{t.common.suspended}</option>
                  </select>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                    <tr>
                      <th className="py-3 px-4">{t.admin.colUser}</th>
                      <th className="py-3 px-4">{t.admin.colUniId}</th>
                      <th className="py-3 px-4">{t.admin.colRole}</th>
                      <th className="py-3 px-4">{t.admin.colPlan}</th>
                      <th className="py-3 px-4">{t.admin.colStatus}</th>
                      <th className="py-3 px-4 text-right">{t.admin.colAction}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredUsers.map((user) => (
                      <tr key={user.id} className="hover:bg-slate-50">
                        <td className="py-3 px-4">
                          <p className="font-semibold text-slate-900">{user.fullName}</p>
                          <p className="text-slate-500">{user.email}</p>
                        </td>
                        <td className="py-3 px-4 text-slate-700">
                          <p>{user.university}</p>
                          {user.studentId && <p className="font-mono text-slate-500">{user.studentId}</p>}
                        </td>
                        <td className="py-3 px-4 text-slate-700">{roleLabel(user.role)}</td>
                        <td className="py-3 px-4">
                          <select
                            aria-label={`${user.fullName} ${t.admin.colPlan}`}
                            value={user.plan}
                            onChange={(e) => onUpdateUser(user.id, { plan: e.target.value as PlanTier })}
                            className="px-2 py-1 rounded border border-slate-200 bg-white text-xs"
                          >
                            <option value="pilot">{planLabel('pilot')}</option>
                            <option value="standard">{planLabel('standard')}</option>
                            <option value="premium">{planLabel('premium')}</option>
                          </select>
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`font-semibold ${
                              user.status === 'active'
                                ? 'text-emerald-700'
                                : user.status === 'pending'
                                  ? 'text-amber-700'
                                  : 'text-rose-700'
                            }`}
                          >
                            {user.status === 'active'
                              ? user.verified
                                ? t.common.verified
                                : t.common.active
                              : user.status === 'pending'
                                ? t.common.pending
                                : t.common.suspended}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap space-x-1.5">
                          <button
                            type="button"
                            onClick={() => onUpdateUser(user.id, { verified: !user.verified, status: 'active' })}
                            className="px-2 py-1 rounded border border-slate-200 hover:bg-slate-100 text-slate-700 cursor-pointer"
                          >
                            {user.verified ? t.admin.revokeVerify : t.admin.verify}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateUser(user.id, {
                                status: user.status === 'suspended' ? 'active' : 'suspended',
                              })
                            }
                            className="px-2 py-1 rounded border border-slate-200 hover:bg-slate-100 text-amber-700 cursor-pointer"
                          >
                            {user.status === 'suspended' ? t.admin.unblock : t.admin.suspend}
                          </button>
                          {user.role !== 'admin' && (
                            <button
                              type="button"
                              aria-label={`${t.common.delete} ${user.fullName}`}
                              onClick={() => onDeleteUser(user.id)}
                              className="p-1 rounded text-rose-700 hover:bg-rose-50 inline-flex align-middle cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === 'bookings' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h1 className="text-2xl font-bold text-slate-900">{t.admin.bookingsTitle}</h1>
                <select
                  aria-label={t.admin.statusFilterAria}
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white w-fit"
                >
                  <option value="all">{t.common.all}</option>
                  <option value="pending">{t.common.pending}</option>
                  <option value="confirmed">{t.common.confirmed}</option>
                  <option value="completed">{t.common.completed}</option>
                  <option value="cancelled">{t.common.cancelled}</option>
                </select>
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
                <table className="w-full text-left text-xs tabular-nums">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                    <tr>
                      <th className="py-3 px-4">{t.admin.colSubjectTime}</th>
                      <th className="py-3 px-4">{t.admin.colStudentTutor}</th>
                      <th className="py-3 px-4 text-right">{t.admin.colAmount}</th>
                      <th className="py-3 px-4">{t.admin.colStatus}</th>
                      <th className="py-3 px-4 text-right">{t.admin.colManage}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredBookings.map((b) => (
                      <tr key={b.id} className="hover:bg-slate-50">
                        <td className="py-3 px-4">
                          <p className="font-semibold text-slate-900">{b.subject}</p>
                          <p className="text-slate-500">
                            {translateDayFull(b.slotDay, language)}, {b.slotTime} ·{' '}
                            {t.bookingsDrawer.hoursUnit(b.hours)}
                          </p>
                        </td>
                        <td className="py-3 px-4 text-slate-700">
                          {b.studentName} → <strong>{b.tutorName}</strong>
                        </td>
                        <td className="py-3 px-4 text-right font-mono font-semibold text-slate-900">
                          {b.grossAmount === 0 ? t.common.free : formatAzn(b.grossAmount)}
                        </td>
                        <td className="py-3 px-4 font-semibold">
                          <span
                            className={
                              b.status === 'completed'
                                ? 'text-emerald-700'
                                : b.status === 'confirmed'
                                  ? 'text-[#0B63F6]'
                                  : b.status === 'pending'
                                    ? 'text-amber-700'
                                    : 'text-rose-700'
                            }
                          >
                            {b.status === 'pending'
                              ? t.common.pending
                              : b.status === 'confirmed'
                                ? t.common.confirmed
                                : b.status === 'completed'
                                  ? t.common.completed
                                  : t.common.cancelled}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <select
                            aria-label={`${b.id} ${t.admin.colStatus}`}
                            value={b.status}
                            onChange={(e) => onUpdateBookingStatus(b.id, e.target.value as BookingStatus)}
                            className="px-2 py-1 rounded border border-slate-200 bg-white text-xs"
                          >
                            <option value="pending">{t.common.pending}</option>
                            <option value="confirmed">{t.common.confirmed}</option>
                            <option value="completed">{t.common.completed}</option>
                            <option value="cancelled">{t.common.cancelled}</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === 'payments' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h1 className="text-2xl font-bold text-slate-900">{t.admin.paymentsTitle}</h1>
                <button
                  type="button"
                  onClick={exportPaymentsCsv}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer w-fit"
                >
                  <Download className="w-3.5 h-3.5" />
                  {t.admin.exportCsv}
                </button>
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
                <table className="w-full text-left text-xs tabular-nums">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                    <tr>
                      <th className="py-3 px-4">{t.admin.colIdDate}</th>
                      <th className="py-3 px-4">{t.admin.colStudentTutor}</th>
                      <th className="py-3 px-4">{t.admin.colPlan}</th>
                      <th className="py-3 px-4 text-right">{t.admin.colGross}</th>
                      <th className="py-3 px-4 text-right">{t.admin.colCommission}</th>
                      <th className="py-3 px-4 text-right">{t.admin.colNet}</th>
                      <th className="py-3 px-4">{t.admin.colStatus}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredPayments.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50">
                        <td className="py-3 px-4">
                          <p className="font-mono font-semibold text-slate-900">{p.id}</p>
                          <p className="text-slate-500">{p.createdAt}</p>
                        </td>
                        <td className="py-3 px-4 text-slate-700">
                          {p.studentName} → <strong>{p.tutorName}</strong>
                          <p className="text-slate-500">{p.method}</p>
                        </td>
                        <td className="py-3 px-4 text-slate-700">{planLabel(p.plan)}</td>
                        <td className="py-3 px-4 text-right font-mono">{formatAzn(p.grossAmount)}</td>
                        <td className="py-3 px-4 text-right font-mono text-[#0B63F6]">
                          {formatAzn(p.platformFee)}
                        </td>
                        <td className="py-3 px-4 text-right font-mono text-emerald-700">
                          {formatAzn(p.tutorNet)}
                        </td>
                        <td className="py-3 px-4">
                          <select
                            aria-label={`${p.id} ${t.admin.colStatus}`}
                            value={p.status}
                            onChange={(e) => onUpdatePaymentStatus(p.id, e.target.value as PaymentStatus)}
                            className="px-2 py-1 rounded border border-slate-200 bg-white text-xs"
                          >
                            <option value="paid">{t.common.paid}</option>
                            <option value="pending">{t.common.pending}</option>
                            <option value="refunded">{t.common.refunded}</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === 'groups' && (
            <div className="space-y-8">
              <div className="space-y-3">
                <h1 className="text-2xl font-bold text-slate-900">
                  {t.admin.groupsTitle(state.groups.length)}
                </h1>
                <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100">
                  {state.groups.map((g) => (
                    <div key={g.id} className="p-4 flex items-center justify-between gap-4 text-xs">
                      <div>
                        <p className="font-bold text-slate-900">{g.title}</p>
                        <p className="text-slate-500 mt-0.5 tabular-nums">
                          {g.university} · {g.meetingTime} ·{' '}
                          {t.admin.membersCount(g.joinedMembers.length, g.capacity)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteGroup(g.id)}
                        className="p-2 rounded-lg text-rose-700 hover:bg-rose-50 cursor-pointer"
                        aria-label={`${t.common.delete} ${g.title}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h2 className="text-xl font-bold text-slate-900">
                  {t.admin.waitlistTitle(state.waitlist.length)}
                </h2>
                <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                      <tr>
                        <th className="py-3 px-4">{t.admin.colName}</th>
                        <th className="py-3 px-4">{t.admin.colUni}</th>
                        <th className="py-3 px-4">{t.admin.colContact}</th>
                        <th className="py-3 px-4">{t.admin.colSubjectPlan}</th>
                        <th className="py-3 px-4 text-right">{t.common.delete}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {state.waitlist.map((w) => (
                        <tr key={w.id}>
                          <td className="py-3 px-4 font-semibold text-slate-900">{w.fullName}</td>
                          <td className="py-3 px-4 text-slate-700">{w.university}</td>
                          <td className="py-3 px-4 font-mono text-slate-600">{w.contact}</td>
                          <td className="py-3 px-4 text-slate-700">
                            {w.subjectInterest} · <span>{planLabel(w.planInterest)}</span>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <button
                              type="button"
                              onClick={() => onDeleteWaitlist(w.id)}
                              className="p-1.5 rounded text-rose-700 hover:bg-rose-50 cursor-pointer"
                              aria-label={`${t.common.delete} ${w.fullName}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {tab === 'reviews' && (
            <div className="space-y-4">
              <h1 className="text-2xl font-bold text-slate-900">{t.admin.reviewsTitle}</h1>
              <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100">
                {state.reviews.map((r) => (
                  <div key={r.id} className="p-5 flex items-start justify-between gap-4 text-xs">
                    <div className="space-y-1">
                      <p className="font-semibold text-slate-900">
                        {r.authorName} · {r.authorUniversity} ·{' '}
                        <span className="font-mono">{r.rating}.0 ★</span>
                      </p>
                      <p className="text-sm text-slate-600">{r.comment}</p>
                      <p className="text-slate-400 font-mono">{r.createdAt}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteReview(r.id)}
                      className="p-2 rounded-lg text-rose-700 hover:bg-rose-50 cursor-pointer shrink-0"
                      aria-label={t.common.delete}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'settings' && (
            <div className="space-y-6 max-w-2xl">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">{t.admin.settingsTitle}</h1>
                <p className="text-xs text-slate-500 mt-1">{t.admin.settingsSubtitle}</p>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
                <div>
                  <p className="text-xs font-semibold text-slate-700 mb-2">{t.admin.globalModeLabel}</p>
                  <div className="grid sm:grid-cols-3 gap-2">
                    {[
                      { id: 'pilot' as PlanTier, desc: t.admin.modePilotDesc },
                      { id: 'standard' as PlanTier, desc: t.admin.modeStandardDesc },
                      { id: 'premium' as PlanTier, desc: t.admin.modePremiumDesc },
                    ].map((mode) => {
                      const active = state.commission.activeGlobalMode === mode.id;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => onUpdateCommission({ activeGlobalMode: mode.id })}
                          className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-slate-900 border-slate-900 text-white'
                              : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                          }`}
                        >
                          <p className="text-sm font-bold">{planLabel(mode.id)}</p>
                          <p className={`text-[11px] mt-0.5 ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                            {mode.desc}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 pt-3 border-t border-slate-200">
                  <div>
                    <label htmlFor="adm-std-fee" className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.admin.stdFeeLabel}
                    </label>
                    <input
                      id="adm-std-fee"
                      type="number"
                      min={0}
                      max={30}
                      value={Math.round(state.commission.standardFeeRate * 100)}
                      onChange={(e) =>
                        onUpdateCommission({ standardFeeRate: Math.max(0, Number(e.target.value)) / 100 })
                      }
                      className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-300"
                    />
                  </div>
                  <div>
                    <label htmlFor="adm-std-mutual-fee" className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.admin.stdMutualFeeLabel}
                    </label>
                    <input
                      id="adm-std-mutual-fee"
                      type="number"
                      min={0}
                      max={20}
                      value={Math.round(state.commission.standardMutualFeeRate * 100)}
                      onChange={(e) =>
                        onUpdateCommission({
                          standardMutualFeeRate: Math.max(0, Number(e.target.value)) / 100,
                        })
                      }
                      className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-300"
                    />
                  </div>
                  <div>
                    <label htmlFor="adm-prm-fee" className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.admin.prmFeeLabel}
                    </label>
                    <input
                      id="adm-prm-fee"
                      type="number"
                      min={0}
                      max={20}
                      value={Math.round(state.commission.premiumFeeRate * 100)}
                      onChange={(e) =>
                        onUpdateCommission({ premiumFeeRate: Math.max(0, Number(e.target.value)) / 100 })
                      }
                      className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-300"
                    />
                  </div>
                  <div>
                    <label htmlFor="adm-prm-price" className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.admin.prmPriceLabel}
                    </label>
                    <input
                      id="adm-prm-price"
                      type="number"
                      min={1}
                      max={50}
                      value={state.commission.premiumMonthlyPrice}
                      onChange={(e) =>
                        onUpdateCommission({ premiumMonthlyPrice: Math.max(1, Number(e.target.value)) })
                      }
                      className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-300"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="adm-pilot-spots" className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.admin.pilotSpotsLabel}
                    </label>
                    <input
                      id="adm-pilot-spots"
                      type="number"
                      min={0}
                      max={state.commission.pilotSpotsTotal}
                      value={state.commission.pilotSpotsTaken}
                      onChange={(e) =>
                        onUpdateCommission({ pilotSpotsTaken: Math.max(0, Number(e.target.value)) })
                      }
                      className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-300"
                    />
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    {state.commission.pilotActive ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                    ) : (
                      <XCircle className="w-4 h-4 text-slate-400" />
                    )}
                    {state.commission.pilotActive ? t.admin.pilotCampaignActive : t.admin.pilotCampaignPaused}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateCommission({ pilotActive: !state.commission.pilotActive })}
                    className="px-3 py-1.5 rounded-lg border border-slate-300 font-semibold hover:bg-slate-50 cursor-pointer"
                  >
                    {state.commission.pilotActive ? t.admin.pauseBtn : t.admin.activateBtn}
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
