import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { SUBJECT_CATEGORIES, UNIVERSITIES } from '../data/seed';
import { useLanguage } from '../i18n/LanguageContext';
import { translateCategory, translateDayFull } from '../i18n/translations';
import type { CommissionSettings, SubjectCategory, TutorProfile, UniversityKey } from '../types';
import { calculateMonthlyEarnings, formatAzn, getInitials } from '../utils/studybuddy';

interface BecomeBuddyPageProps {
  commission: CommissionSettings;
  onPublishTutor: (tutor: TutorProfile) => void;
  onGoToTutors: () => void;
}

const DEFAULT_SLOT_OPTIONS = [
  { id: 'mon-15', day: 'B.e', dayFull: 'Bazar ertəsi', time: '15:00' },
  { id: 'tue-17', day: 'Ç.a', dayFull: 'Çərşənbə axşamı', time: '17:00' },
  { id: 'wed-14', day: 'Ç.', dayFull: 'Çərşənbə', time: '14:00' },
  { id: 'thu-18', day: 'C.a', dayFull: 'Cümə axşamı', time: '18:00' },
  { id: 'fri-16', day: 'C.', dayFull: 'Cümə', time: '16:00' },
  { id: 'sat-12', day: 'Ş.', dayFull: 'Şənbə', time: '12:00' },
];

const YEAR_KEYS = ['2-ci kurs', '3-cü kurs', '4-cü kurs', 'Magistratura'];

export function BecomeBuddyPage({ commission, onPublishTutor, onGoToTutors }: BecomeBuddyPageProps) {
  const { t, language } = useLanguage();
  const [weeklyHours, setWeeklyHours] = useState(6);
  const [calcRate, setCalcRate] = useState(9);

  const [name, setName] = useState('');
  const [university, setUniversity] = useState<UniversityKey>(UNIVERSITIES[0]);
  const [major, setMajor] = useState('');
  const [year, setYear] = useState(YEAR_KEYS[1]);
  const [category, setCategory] = useState<SubjectCategory>(SUBJECT_CATEGORIES[0]);
  const [isMutualFree, setIsMutualFree] = useState(false);
  const [hourlyRate, setHourlyRate] = useState(8);
  const [subjectsText, setSubjectsText] = useState('');
  const [bio, setBio] = useState('');
  const [selectedSlots, setSelectedSlots] = useState<string[]>(['mon-15', 'wed-14', 'sat-12']);
  const [error, setError] = useState('');
  const [published, setPublished] = useState(false);

  const earnings = calculateMonthlyEarnings(weeklyHours, calcRate, commission);

  const toggleSlot = (id: string) => {
    setSelectedSlots((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 3 || !major.trim() || !subjectsText.trim() || bio.trim().length < 10) {
      setError(t.becomeBuddy.errFields);
      return;
    }
    if (selectedSlots.length === 0) {
      setError(t.becomeBuddy.errSlots);
      return;
    }
    setError('');
    const id = `t-${Date.now()}`;
    const newTutor: TutorProfile = {
      id,
      name: name.trim(),
      initials: getInitials(name),
      university,
      major: major.trim(),
      year,
      category,
      subjects: subjectsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      bio: bio.trim(),
      hourlyRate: isMutualFree ? 0 : Math.max(1, hourlyRate),
      isMutualFree,
      format: 'hybrid',
      locationNote: `${university} / ${t.common.online}`,
      responseTime: '~20 min',
      verified: true,
      plan: commission.activeGlobalMode,
      baseCompletedSessions: 0,
      joinedAt: new Date().toISOString().slice(0, 10),
      weeklySlots: DEFAULT_SLOT_OPTIONS.filter((s) => selectedSlots.includes(s.id)).map((s, idx) => ({
        id: `${id}-s${idx + 1}`,
        day: s.day,
        dayFull: s.dayFull,
        time: s.time,
      })),
    };
    onPublishTutor(newTutor);
    setPublished(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-4">
          <p className="text-xs font-semibold text-[#0B63F6]">{t.becomeBuddy.eyebrow}</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            {t.becomeBuddy.title}
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">{t.becomeBuddy.subtitle}</p>
        </div>

        <div className="lg:col-span-6 bg-[#0A0D12] text-white rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h2 className="text-base font-bold">{t.becomeBuddy.calcTitle}</h2>
            <span className="text-xs text-slate-400">{t.becomeBuddy.calcPeriod}</span>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-1.5 tabular-nums">
                <label htmlFor="calc-hours" className="text-slate-300">
                  {t.becomeBuddy.weeklyHoursLabel}
                </label>
                <span className="font-mono font-semibold text-white">
                  {t.becomeBuddy.hoursPerWeek(weeklyHours)}
                </span>
              </div>
              <input
                id="calc-hours"
                type="range"
                min={1}
                max={20}
                value={weeklyHours}
                onChange={(e) => setWeeklyHours(Number(e.target.value))}
                className="w-full accent-[#0B63F6]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5 tabular-nums">
                <label htmlFor="calc-rate" className="text-slate-300">
                  {t.becomeBuddy.hourlyRateLabel}
                </label>
                <span className="font-mono font-semibold text-white">
                  {t.becomeBuddy.aznPerHour(calcRate)}
                </span>
              </div>
              <input
                id="calc-rate"
                type="range"
                min={4}
                max={20}
                value={calcRate}
                onChange={(e) => setCalcRate(Number(e.target.value))}
                className="w-full accent-[#0B63F6]"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-2 border-t border-white/10 tabular-nums">
            <div>
              <p className="text-[11px] text-emerald-300">
                {t.common.pilot} ({Math.round(commission.pilotFeeRate * 100)}%)
              </p>
              <p className="font-mono text-lg font-bold text-white mt-0.5">{formatAzn(earnings.pilotNet)}</p>
              <p className="text-[11px] text-slate-400">{t.becomeBuddy.commissionZero}</p>
            </div>
            <div>
              <p className="text-[11px] text-slate-300">
                {t.common.standard} ({Math.round(commission.standardFeeRate * 100)}%)
              </p>
              <p className="font-mono text-lg font-bold text-white mt-0.5">{formatAzn(earnings.standardNet)}</p>
              <p className="text-[11px] text-slate-400">
                {t.becomeBuddy.feePrefix} {formatAzn(earnings.standardFee)}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-blue-300">
                {t.common.premium} ({Math.round(commission.premiumFeeRate * 100)}%)
              </p>
              <p className="font-mono text-lg font-bold text-white mt-0.5">{formatAzn(earnings.premiumNet)}</p>
              <p className="text-[11px] text-slate-400">
                {t.becomeBuddy.subIncluded(commission.premiumMonthlyPrice)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 max-w-4xl">
        {published ? (
          <div className="py-10 text-center space-y-4">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
            <h2 className="text-2xl font-bold text-slate-900">{t.becomeBuddy.publishedTitle}</h2>
            <p className="text-sm text-slate-600">{t.becomeBuddy.publishedDesc}</p>
            <button
              type="button"
              onClick={onGoToTutors}
              className="px-6 py-2.5 rounded-lg bg-[#0B63F6] text-white text-sm font-semibold hover:bg-[#0952CC] cursor-pointer"
            >
              {t.becomeBuddy.viewTutorsBtn}
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <h2 className="text-xl font-bold text-slate-900">{t.becomeBuddy.formTitle}</h2>
              <p className="text-xs text-slate-600 mt-1">{t.becomeBuddy.formDesc}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="tb-name" className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.becomeBuddy.nameLabel}
                  </label>
                  <input
                    id="tb-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.becomeBuddy.namePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label htmlFor="tb-uni" className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.becomeBuddy.uniLabel}
                  </label>
                  <select
                    id="tb-uni"
                    value={university}
                    onChange={(e) => setUniversity(e.target.value as UniversityKey)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white"
                  >
                    {UNIVERSITIES.map((u) => (
                      <option key={u} value={u}>
                        {u}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="tb-major" className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.becomeBuddy.majorLabel}
                  </label>
                  <input
                    id="tb-major"
                    type="text"
                    value={major}
                    onChange={(e) => setMajor(e.target.value)}
                    placeholder={t.becomeBuddy.majorPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label htmlFor="tb-year" className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.becomeBuddy.yearLabel}
                  </label>
                  <select
                    id="tb-year"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white"
                  >
                    {YEAR_KEYS.map((key, idx) => (
                      <option key={key} value={key}>
                        {t.becomeBuddy.years[idx]}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="tb-cat" className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.becomeBuddy.categoryLabel}
                  </label>
                  <select
                    id="tb-cat"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as SubjectCategory)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white"
                  >
                    {SUBJECT_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {translateCategory(c, language)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="tb-mode" className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.becomeBuddy.formatLabel}
                  </label>
                  <select
                    id="tb-mode"
                    value={isMutualFree ? 'free' : 'paid'}
                    onChange={(e) => setIsMutualFree(e.target.value === 'free')}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white"
                  >
                    <option value="paid">{t.becomeBuddy.formatPaid}</option>
                    <option value="free">{t.becomeBuddy.formatFree}</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="tb-rate" className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.becomeBuddy.rateLabel}
                  </label>
                  <input
                    id="tb-rate"
                    type="number"
                    min={4}
                    max={25}
                    disabled={isMutualFree}
                    value={isMutualFree ? 0 : hourlyRate}
                    onChange={(e) => setHourlyRate(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300 disabled:bg-slate-100"
                  />
                </div>
                <div>
                  <label htmlFor="tb-subjects" className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.becomeBuddy.subjectsLabel}
                  </label>
                  <input
                    id="tb-subjects"
                    type="text"
                    value={subjectsText}
                    onChange={(e) => setSubjectsText(e.target.value)}
                    placeholder={t.becomeBuddy.subjectsPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300"
                  />
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-700 mb-2">{t.becomeBuddy.slotsLabel}</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {DEFAULT_SLOT_OPTIONS.map((slot) => {
                    const active = selectedSlots.includes(slot.id);
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleSlot(slot.id)}
                        className={`px-3 py-2 rounded-lg border text-xs font-medium text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-slate-900 border-slate-900 text-white'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {translateDayFull(slot.dayFull, language)} ·{' '}
                        <span className="font-mono">{slot.time}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="tb-bio" className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.becomeBuddy.bioLabel}
                </label>
                <textarea
                  id="tb-bio"
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder={t.becomeBuddy.bioPlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300"
                />
              </div>

              {error && <p className="text-xs text-rose-700">{error}</p>}

              <button
                type="submit"
                className="px-6 py-3 rounded-lg bg-[#0B63F6] hover:bg-[#0952CC] text-white text-sm font-semibold cursor-pointer"
              >
                {t.becomeBuddy.submitBtn}
              </button>
            </form>
          </>
        )}
      </section>
    </div>
  );
}
