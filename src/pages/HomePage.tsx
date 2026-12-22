import { useState, type FormEvent } from 'react';
import { ArrowRight, Check, Pause, Play, ShieldCheck, Star } from 'lucide-react';
import { Avatar } from '../components/Avatar';
import { UNIVERSITIES } from '../data/seed';
import { useLanguage } from '../i18n/LanguageContext';
import { translateDayFull, translateYear } from '../i18n/translations';
import type {
  Booking,
  CommissionSettings,
  PlanTier,
  Review,
  RoutePath,
  TutorProfile,
  WaitlistEntry,
} from '../types';
import { computeTutorStats, formatAzn } from '../utils/studybuddy';

interface HomePageProps {
  tutors: TutorProfile[];
  reviews: Review[];
  bookings: Booking[];
  commission: CommissionSettings;
  onNavigate: (path: RoutePath) => void;
  onSelectTutor: (tutorId: string) => void;
  onJoinWaitlist: (entry: Omit<WaitlistEntry, 'id' | 'createdAt'>) => void;
}

const MARQUEE_UNIS = [
  'Bakı Dövlət Universiteti (BDU)',
  'ADA Universiteti',
  'UNEC · İqtisad Universiteti',
  'ADNSU',
  'Xəzər Universiteti',
  'Bakı Ali Neft Məktəbi (BANM)',
  'AzTU',
  'UFAZ',
  'ATU (Tibb)',
  'BMU',
  'AzMİU',
  'ADU',
  'ADPU',
  'Qarabağ Universiteti',
  'Sumqayıt Dövlət (SDU)',
  'Gəncə Dövlət (GDU)',
  'Naxçıvan Dövlət (NDU)',
  'Milli Aviasiya Akademiyası',
  'Qərbi Kaspi Universiteti',
  'TAU',
];

export function HomePage({
  tutors,
  reviews,
  bookings,
  commission,
  onNavigate,
  onSelectTutor,
  onJoinWaitlist,
}: HomePageProps) {
  const { t, language } = useLanguage();
  const [marqueePaused, setMarqueePaused] = useState(false);

  const [fullName, setFullName] = useState('');
  const [university, setUniversity] = useState('');
  const [contact, setContact] = useState('');
  const [goal, setGoal] = useState<'learn' | 'teach' | 'both'>('learn');
  const [subjectInterest, setSubjectInterest] = useState('');
  const [planInterest, setPlanInterest] = useState<PlanTier>('pilot');
  const [waitlistError, setWaitlistError] = useState('');
  const [waitlistDone, setWaitlistDone] = useState(false);

  const featuredTutor = tutors[0];
  const featuredStats = featuredTutor
    ? computeTutorStats(featuredTutor, reviews, bookings)
    : { rating: 5.0, reviewCount: 0, completedSessions: 0 };
  const nextFreeSlot = featuredTutor?.weeklySlots.find((s) => !s.booked);

  const spotsPercent = Math.min(100, Math.round((commission.pilotSpotsTaken / commission.pilotSpotsTotal) * 100));

  const pilotPct = Math.round(commission.pilotFeeRate * 100);
  const standardPct = Math.round(commission.standardFeeRate * 100);
  const standardMutualPct = Math.round(commission.standardMutualFeeRate * 100);
  const premiumPct = Math.round(commission.premiumFeeRate * 100);

  const scrollToWaitlist = (plan: PlanTier) => {
    setPlanInterest(plan);
    const el = document.getElementById('waitlist-section');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleWaitlistSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setWaitlistError(t.home.wlErrName);
      return;
    }
    if (!university) {
      setWaitlistError(t.home.wlErrUni);
      return;
    }
    if (contact.trim().length < 5) {
      setWaitlistError(t.home.wlErrContact);
      return;
    }
    setWaitlistError('');
    onJoinWaitlist({
      fullName: fullName.trim(),
      university,
      contact: contact.trim(),
      goal,
      subjectInterest: subjectInterest.trim() || t.home.defaultSubject,
      planInterest,
    });
    setWaitlistDone(true);
    setFullName('');
    setUniversity('');
    setContact('');
    setSubjectInterest('');
  };

  return (
    <div>
      {/* Dark Obsidian Hero */}
      <section className="relative bg-[#0A0D12] text-white overflow-hidden">
        <img
          src="/src/assets/images/campus_study_hero_1797803245934.jpg"
          alt={t.home.heroImageAlt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0D12]/80 via-[#0A0D12]/85 to-[#0A0D12]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className={featuredTutor ? 'lg:col-span-7 space-y-6' : 'lg:col-span-9 max-w-3xl space-y-6'}>
              <p className="text-xs font-medium tracking-wide text-slate-300">{t.home.heroEyebrow}</p>
              <h1
                className="font-bold tracking-tight text-white leading-[1.08]"
                style={{ fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)' }}
              >
                {t.home.heroTitle}
              </h1>
              <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
                {t.home.heroSubtitle}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/tutors')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0B63F6] hover:bg-[#0952CC] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  {t.home.ctaFindBuddy}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/groups')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/20 hover:bg-white/10 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  {t.home.ctaGroups}
                </button>
              </div>
            </div>

            {featuredTutor && (
              <div className="lg:col-span-5">
                <div className="rounded-2xl bg-[#131820]/95 border border-white/10 p-6 sm:p-7 space-y-5 shadow-2xl">
                  <div className="flex items-center justify-between text-xs text-slate-400 border-b border-white/10 pb-3">
                    <span>{t.home.sampleProfile}</span>
                    <span className="inline-flex items-center gap-1 text-slate-300">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#0B63F6]" />
                      {t.common.verifiedStudent}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <Avatar
                      name={featuredTutor.name}
                      initials={featuredTutor.initials}
                      src={featuredTutor.avatarUrl}
                      size="lg"
                      dark
                    />
                    <div className="min-w-0">
                      <h2 className="text-lg font-bold text-white truncate">{featuredTutor.name}</h2>
                      <p className="text-xs text-slate-300 mt-0.5">
                        {featuredTutor.university} · {featuredTutor.major} ({translateYear(featuredTutor.year, language)})
                      </p>
                      <p className="inline-flex items-center gap-1.5 text-xs text-slate-300 mt-1.5 tabular-nums">
                        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                        <span className="font-semibold text-white">{featuredStats.rating.toFixed(1)}</span>
                        <span>
                          ({featuredStats.reviewCount} {t.common.reviews})
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {featuredStats.completedSessions} {t.common.sessions}
                        </span>
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">“{featuredTutor.bio}”</p>

                  <p className="text-xs text-slate-400">{featuredTutor.subjects.join(' · ')}</p>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 text-xs">
                    <div>
                      <p className="text-slate-400">{t.home.nextFreeSlot}</p>
                      <p className="text-white font-semibold mt-0.5 tabular-nums">
                        {nextFreeSlot
                          ? `${translateDayFull(nextFreeSlot.dayFull, language)}, ${nextFreeSlot.time}`
                          : `${translateDayFull('Çərşənbə', language)}, 14:00`}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-400">{t.home.sessionFee}</p>
                      <p className="text-white font-mono font-semibold mt-0.5 tabular-nums">
                        {formatAzn(featuredTutor.hourlyRate)} / {t.common.hour}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectTutor(featuredTutor.id)}
                    className="w-full py-2.5 rounded-lg bg-white text-slate-900 hover:bg-slate-100 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {t.home.viewScheduleBook}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* University Marquee */}
      <section className="bg-white border-b border-slate-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-6">
          <div className="overflow-hidden flex-1">
            <div
              className={`flex items-center gap-8 whitespace-nowrap w-max animate-marquee ${
                marqueePaused ? 'animate-marquee-paused' : ''
              }`}
            >
              {[...MARQUEE_UNIS, ...MARQUEE_UNIS].map((uni, idx) => (
                <span key={`${uni}-${idx}`} className="text-xs font-medium text-slate-600">
                  {uni}
                  <span className="ml-8 text-slate-300" aria-hidden="true">
                    ·
                  </span>
                </span>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMarqueePaused((v) => !v)}
            aria-label={marqueePaused ? t.home.marqueeResumeLabel : t.home.marqueePauseLabel}
            className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900 shrink-0 cursor-pointer"
          >
            {marqueePaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">
              {marqueePaused ? t.home.marqueeResume : t.home.marqueePause}
            </span>
          </button>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {t.home.metrics.map((metric) => (
            <div key={metric.label}>
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
                {metric.value}
              </p>
              <p className="text-xs text-slate-600 mt-1">{metric.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-[#0B63F6] mb-2">{t.home.howEyebrow}</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              {t.home.howTitle}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.home.steps.map((item) => (
              <div key={item.title} className="border-t border-slate-200 pt-5 space-y-2.5">
                <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-semibold text-[#0B63F6] mb-2">{t.home.compareEyebrow}</p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">{t.home.compareTitle}</h2>
          </div>

          <div className="overflow-x-auto bg-white border border-slate-200 rounded-2xl">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                  <th className="py-3.5 px-5">{t.home.compareHeaders[0]}</th>
                  <th className="py-3.5 px-5">{t.home.compareHeaders[1]}</th>
                  <th className="py-3.5 px-5">{t.home.compareHeaders[2]}</th>
                  <th className="py-3.5 px-5 text-[#0B63F6]">{t.home.compareHeaders[3]}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {t.home.compareRows.map((row) => (
                  <tr key={row[0]}>
                    <td className="py-4 px-5 font-medium text-slate-900">{row[0]}</td>
                    <td className="py-4 px-5 text-slate-600 tabular-nums">{row[1]}</td>
                    <td className="py-4 px-5 text-slate-600">{row[2]}</td>
                    <td className="py-4 px-5 font-semibold text-slate-900 tabular-nums">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Transparent Pricing & Commission Models */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-[#0B63F6] mb-2">{t.home.pricingEyebrow}</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              {t.home.pricingTitle}
            </h2>
            <p className="text-sm text-slate-600 mt-3">
              {t.home.activeGlobalMode}:{' '}
              <span className="font-semibold text-slate-900">
                {commission.activeGlobalMode === 'pilot'
                  ? `${t.common.pilot} (${pilotPct}% ${t.home.commissionSuffix})`
                  : commission.activeGlobalMode === 'premium'
                    ? `${t.common.premium} (${premiumPct}% ${t.home.commissionSuffix})`
                    : `${t.common.standard} (${standardPct}% ${t.home.commissionSuffix})`}
              </span>
              .
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 items-stretch">
            {/* Pilot */}
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900">{t.common.pilot}</h3>
                  <span className="text-xs font-medium text-emerald-700">{t.home.pilotBadge}</span>
                </div>
                <p className="font-mono text-3xl font-bold text-slate-900 mt-3 tabular-nums">
                  0 AZN <span className="text-sm font-sans font-normal text-slate-500">/ {t.common.month}</span>
                </p>
                <p className="text-xs text-slate-600 mt-2">{t.home.pilotDesc(commission.pilotSpotsTotal)}</p>
                <ul className="mt-6 space-y-3 text-sm text-slate-700">
                  {t.home.pilotFeatures(pilotPct).map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => scrollToWaitlist('pilot')}
                className="mt-8 w-full py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-sm font-semibold text-slate-900 transition-colors cursor-pointer"
              >
                {t.home.pilotCta}
              </button>
            </div>

            {/* Standart */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">{t.common.standard}</h3>
                <p className="font-mono text-3xl font-bold text-slate-900 mt-3 tabular-nums">
                  0 AZN <span className="text-sm font-sans font-normal text-slate-500">/ {t.common.month}</span>
                </p>
                <p className="text-xs text-slate-600 mt-2">{t.home.standardDesc}</p>
                <ul className="mt-6 space-y-3 text-sm text-slate-700">
                  {t.home.standardFeatures(standardPct, standardMutualPct).map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-slate-900 shrink-0 mt-0.5" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/tutors')}
                className="mt-8 w-full py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                {t.home.standardCta}
              </button>
            </div>

            {/* Premium */}
            <div className="rounded-2xl border border-[#0B63F6] bg-[#0A0D12] text-white p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold">{t.common.premium}</h3>
                  <span className="text-xs font-medium text-blue-300">{t.home.premiumBadge}</span>
                </div>
                <p className="font-mono text-3xl font-bold mt-3 tabular-nums">
                  {commission.premiumMonthlyPrice} AZN{' '}
                  <span className="text-sm font-sans font-normal text-slate-400">/ {t.common.month}</span>
                </p>
                <p className="text-xs text-slate-300 mt-2">{t.home.premiumDesc}</p>
                <ul className="mt-6 space-y-3 text-sm text-slate-200">
                  {t.home.premiumFeatures(premiumPct).map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#0B63F6] shrink-0 mt-0.5" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => scrollToWaitlist('premium')}
                className="mt-8 w-full py-2.5 rounded-lg bg-[#0B63F6] hover:bg-[#0952CC] text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                {t.home.premiumCta}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Waitlist */}
      <section id="waitlist-section" className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
              {t.home.waitlistTaken(commission.pilotSpotsTaken, commission.pilotSpotsTotal)}
            </p>
            <div
              className="h-2 w-full rounded-full bg-slate-200 overflow-hidden"
              role="progressbar"
              aria-valuenow={spotsPercent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="h-full bg-[#0B63F6] transition-all" style={{ width: `${spotsPercent}%` }} />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 pt-2">
              {t.home.waitlistTitle}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {t.home.waitlistDesc(commission.pilotSpotsTotal)}
            </p>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
            {waitlistDone ? (
              <div className="py-8 text-center space-y-3">
                <p className="text-lg font-bold text-slate-900">{t.home.waitlistDoneTitle}</p>
                <p className="text-sm text-slate-600">{t.home.waitlistDoneDesc}</p>
                <button
                  type="button"
                  onClick={() => setWaitlistDone(false)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  {t.home.waitlistAddAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleWaitlistSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="wl-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {t.home.wlNameLabel}
                    </label>
                    <input
                      id="wl-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={t.home.wlNamePlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-[#0B63F6] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="wl-uni" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {t.home.wlUniLabel}
                    </label>
                    <select
                      id="wl-uni"
                      value={university}
                      onChange={(e) => setUniversity(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:border-[#0B63F6] focus:outline-none"
                    >
                      <option value="">{t.common.selectPlaceholder}</option>
                      {UNIVERSITIES.map((uni) => (
                        <option key={uni} value={uni}>
                          {uni}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="wl-contact" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {t.home.wlContactLabel}
                    </label>
                    <input
                      id="wl-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder={t.home.wlContactPlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-[#0B63F6] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="wl-goal" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {t.home.wlGoalLabel}
                    </label>
                    <select
                      id="wl-goal"
                      value={goal}
                      onChange={(e) => setGoal(e.target.value as 'learn' | 'teach' | 'both')}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:border-[#0B63F6] focus:outline-none"
                    >
                      <option value="learn">{t.home.wlGoalLearn}</option>
                      <option value="teach">{t.home.wlGoalTeach}</option>
                      <option value="both">{t.home.wlGoalBoth}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="wl-subject" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {t.home.wlSubjectLabel}
                  </label>
                  <input
                    id="wl-subject"
                    type="text"
                    value={subjectInterest}
                    onChange={(e) => setSubjectInterest(e.target.value)}
                    placeholder={t.home.wlSubjectPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-[#0B63F6] focus:outline-none"
                  />
                </div>

                {waitlistError && <p className="text-xs text-rose-700">{waitlistError}</p>}

                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-[#0B63F6] hover:bg-[#0952CC] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  {t.home.wlSubmit}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
