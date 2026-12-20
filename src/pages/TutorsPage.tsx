import { useEffect, useRef, useState } from 'react';
import { Bookmark, MessageSquare, RotateCcw, Search, ShieldCheck, Star } from 'lucide-react';
import { Avatar } from '../components/Avatar';
import { SUBJECT_CATEGORIES, UNIVERSITIES } from '../data/seed';
import { useLanguage } from '../i18n/LanguageContext';
import { translateCategory, translateDayFull, translateYear } from '../i18n/translations';
import type { Booking, Review, TutorProfile } from '../types';
import { computeTutorStats, filterAndSortTutors, formatAzn } from '../utils/studybuddy';

interface TutorsPageProps {
  tutors: TutorProfile[];
  reviews: Review[];
  bookings: Booking[];
  bookmarks: string[];
  onToggleBookmark: (tutorId: string) => void;
  onSelectTutor: (tutorId: string) => void;
  onStartChat: (tutorId: string) => void;
}

export function TutorsPage({
  tutors,
  reviews,
  bookings,
  bookmarks,
  onToggleBookmark,
  onSelectTutor,
  onStartChat,
}: TutorsPageProps) {
  const { t, language } = useLanguage();
  const [query, setQuery] = useState('');
  const [university, setUniversity] = useState('all');
  const [category, setCategory] = useState('all');
  const [format, setFormat] = useState<'all' | 'paid' | 'free'>('all');
  const [sortBy, setSortBy] = useState<'rating' | 'price_asc' | 'experience'>('rating');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);

  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filtered = filterAndSortTutors(tutors, reviews, bookings, {
    query,
    university,
    category,
    format,
    sortBy,
    onlyBookmarked,
    bookmarks,
  });

  const resetFilters = () => {
    setQuery('');
    setUniversity('all');
    setCategory('all');
    setFormat('all');
    setSortBy('rating');
    setOnlyBookmarked(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-semibold text-[#0B63F6] mb-1.5">{t.tutors.eyebrow}</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            {t.tutors.title}
          </h1>
          <p className="text-sm text-slate-600 mt-1.5">{t.tutors.subtitle}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            aria-pressed={onlyBookmarked}
            onClick={() => setOnlyBookmarked((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer tabular-nums ${
              onlyBookmarked
                ? 'bg-slate-900 border-slate-900 text-white'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            {t.tutors.savedCount(bookmarks.length)}
          </button>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {t.tutors.reset}
          </button>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4 mb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              ref={searchRef}
              type="text"
              aria-label={t.tutors.searchAria}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.tutors.searchPlaceholder}
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 focus:border-[#0B63F6] focus:outline-none"
            />
          </div>

          <select
            aria-label={t.tutors.uniAria}
            value={university}
            onChange={(e) => setUniversity(e.target.value)}
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:border-[#0B63F6] focus:outline-none"
          >
            <option value="all">{t.tutors.allUnis}</option>
            {UNIVERSITIES.map((uni) => (
              <option key={uni} value={uni}>
                {uni}
              </option>
            ))}
          </select>

          <select
            aria-label={t.tutors.categoryAria}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:border-[#0B63F6] focus:outline-none"
          >
            <option value="all">{t.tutors.allSubjects}</option>
            {SUBJECT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {translateCategory(cat, language)}
              </option>
            ))}
          </select>

          <select
            aria-label={t.tutors.sortAria}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'rating' | 'price_asc' | 'experience')}
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:border-[#0B63F6] focus:outline-none"
          >
            <option value="rating">{t.tutors.sortRating}</option>
            <option value="price_asc">{t.tutors.sortPriceAsc}</option>
            <option value="experience">{t.tutors.sortExperience}</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg"
            role="group"
            aria-label={t.tutors.formatAria}
          >
            {[
              { id: 'all', label: t.tutors.formatAll },
              { id: 'paid', label: t.tutors.formatPaid },
              { id: 'free', label: t.tutors.formatFree },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={format === item.id}
                onClick={() => setFormat(item.id as 'all' | 'paid' | 'free')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  format === item.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <p className="text-xs text-slate-600 tabular-nums font-medium">
            {t.tutors.matchingCount(filtered.length)}
          </p>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-3">
          <p className="text-base font-bold text-slate-900">{t.tutors.emptyTitle}</p>
          <p className="text-sm text-slate-600">{t.tutors.emptyDesc}</p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer"
          >
            {t.tutors.emptyReset}
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((tutor) => {
            const stats = computeTutorStats(tutor, reviews, bookings);
            const saved = bookmarks.includes(tutor.id);
            const freeSlot = tutor.weeklySlots.find((s) => !s.booked);
            return (
              <article
                key={tutor.id}
                className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between hover:border-slate-300 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <Avatar name={tutor.name} initials={tutor.initials} src={tutor.avatarUrl} size="md" />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h2 className="text-base font-bold text-slate-900 truncate">{tutor.name}</h2>
                          {tutor.verified && (
                            <ShieldCheck
                              className="w-4 h-4 text-[#0B63F6] shrink-0"
                              aria-label={t.common.verifiedStudent}
                            />
                          )}
                        </div>
                        <p className="text-xs text-slate-600 truncate">
                          {tutor.university} · {translateYear(tutor.year, language)}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      aria-label={t.tutors.saveAria(tutor.name, saved)}
                      aria-pressed={saved}
                      onClick={() => onToggleBookmark(tutor.id)}
                      className={`p-2 rounded-lg border shrink-0 transition-colors cursor-pointer ${
                        saved
                          ? 'bg-slate-900 border-slate-900 text-white'
                          : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                      }`}
                    >
                      <Bookmark className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs font-medium text-slate-700">{tutor.subjects.join(' · ')}</p>

                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">{tutor.bio}</p>

                  <p className="text-xs text-slate-500 tabular-nums">
                    {freeSlot
                      ? t.tutors.nextFreeSlot(translateDayFull(freeSlot.dayFull, language), freeSlot.time)
                      : t.tutors.checkSchedule}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-100 space-y-3">
                  <div className="flex items-center justify-between text-xs tabular-nums">
                    <span className="inline-flex items-center gap-1 text-slate-700">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      <span className="font-semibold text-slate-900">{stats.rating.toFixed(1)}</span>
                      <span className="text-slate-500">
                        {t.tutors.reviewCountShort(stats.reviewCount)} ·{' '}
                        {t.tutors.lessonCountShort(stats.completedSessions)}
                      </span>
                    </span>
                    <span className="font-mono font-semibold text-slate-900">
                      {tutor.isMutualFree ? t.common.free : `${formatAzn(tutor.hourlyRate)}/${t.tutors.hourAbbrev}`}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectTutor(tutor.id)}
                      className="flex-1 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {t.tutors.scheduleAndProfile}
                    </button>
                    <button
                      type="button"
                      aria-label={t.tutors.messageAria(tutor.name)}
                      onClick={() => onStartChat(tutor.id)}
                      className="p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
