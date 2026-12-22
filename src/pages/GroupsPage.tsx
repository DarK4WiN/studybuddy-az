import { useState, type FormEvent } from 'react';
import { Clock, MapPin, Plus, User, X } from 'lucide-react';
import { SUBJECT_CATEGORIES, UNIVERSITIES } from '../data/seed';
import { useLanguage } from '../i18n/LanguageContext';
import { translateCategory } from '../i18n/translations';
import type { StudyGroup, SubjectCategory, UserAccount } from '../types';
import { formatAzn } from '../utils/studybuddy';

interface GroupsPageProps {
  groups: StudyGroup[];
  currentUser: UserAccount | null;
  onToggleJoin: (groupId: string) => void;
  onCreateGroup: (group: Omit<StudyGroup, 'id' | 'joinedMembers' | 'status'>) => void;
  onRequireAuth: () => void;
}

const UNI_IDS = [
  'all',
  'ADA',
  'BDU',
  'UNEC',
  'ADNSU',
  'Xəzər',
  'BANM',
  'UFAZ',
  'BMU',
  'ATU',
  'AzTU',
  'AzMİU',
  'Qarabağ',
  'SDU',
  'GDU',
  'NDU',
];

export function GroupsPage({
  groups,
  currentUser,
  onToggleJoin,
  onCreateGroup,
  onRequireAuth,
}: GroupsPageProps) {
  const { t, language } = useLanguage();
  const [uniFilter, setUniFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [university, setUniversity] = useState(UNIVERSITIES[0]);
  const [category, setCategory] = useState<SubjectCategory>(SUBJECT_CATEGORIES[0]);
  const [subject, setSubject] = useState('');
  const [meetingTime, setMeetingTime] = useState(t.groups.timeDefault);
  const [location, setLocation] = useState(t.groups.locationDefault);
  const [capacity, setCapacity] = useState(6);
  const [pricePerPerson, setPricePerPerson] = useState(0);
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const filtered = groups.filter((g) =>
    uniFilter === 'all' ? true : g.university.toLowerCase().includes(uniFilter.toLowerCase())
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      setModalOpen(false);
      onRequireAuth();
      return;
    }
    if (title.trim().length < 4 || !subject.trim()) {
      setError(t.groups.errRequired);
      return;
    }
    setError('');
    onCreateGroup({
      title: title.trim(),
      university,
      subject: subject.trim(),
      category,
      organizerName: currentUser.fullName,
      meetingTime: meetingTime.trim() || t.groups.timeDefault,
      location: location.trim() || t.common.online,
      capacity: Math.max(2, Math.min(20, capacity)),
      pricePerPerson: Math.max(0, pricePerPerson),
      description: description.trim() || t.groups.descDefault,
    });
    setModalOpen(false);
    setTitle('');
    setSubject('');
    setDescription('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-semibold text-[#0B63F6] mb-1.5">{t.groups.eyebrow}</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            {t.groups.title}
          </h1>
          <p className="text-sm text-slate-600 mt-1.5">{t.groups.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => (currentUser ? setModalOpen(true) : onRequireAuth())}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B63F6] hover:bg-[#0952CC] text-white text-sm font-semibold transition-colors shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          {t.groups.createBtn}
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <div
          className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg"
          role="group"
          aria-label={t.groups.uniFilterAria}
        >
          {UNI_IDS.map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={uniFilter === id}
              onClick={() => setUniFilter(id)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                uniFilter === id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {id === 'all' ? t.groups.all : id}
            </button>
          ))}
        </div>
        <p className="text-xs text-slate-600 tabular-nums font-medium">
          {t.groups.activeCount(filtered.length)}
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-3">
          <p className="text-base font-bold text-slate-900">{t.groups.emptyTitle}</p>
          <p className="text-sm text-slate-600">{t.groups.emptyDesc}</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((group) => {
            const isJoined = currentUser ? group.joinedMembers.includes(currentUser.fullName) : false;
            const isFull = group.joinedMembers.length >= group.capacity;
            return (
              <article
                key={group.id}
                className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between"
              >
                <div className="space-y-3.5">
                  <div className="flex items-start justify-between gap-2 text-xs">
                    <span className="text-slate-500 font-medium">
                      {group.university} · {group.subject}
                    </span>
                    <span className="font-mono font-semibold text-emerald-700 tabular-nums shrink-0">
                      {group.joinedMembers.length}/{group.capacity}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-slate-900 leading-snug">{group.title}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{group.description}</p>

                  <div className="space-y-1.5 text-xs text-slate-600 pt-1">
                    <p className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      {group.meetingTime}
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      {group.location}
                    </p>
                    <p className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      {t.groups.organizer(group.organizerName)}
                    </p>
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                  <span className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                    {group.pricePerPerson === 0
                      ? t.common.free
                      : `${formatAzn(group.pricePerPerson)} / ${t.common.person}`}
                  </span>
                  <button
                    type="button"
                    disabled={!isJoined && isFull}
                    onClick={() => (currentUser ? onToggleJoin(group.id) : onRequireAuth())}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer disabled:bg-slate-200 disabled:text-slate-500 ${
                      isJoined
                        ? 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                        : 'bg-slate-900 text-white hover:bg-slate-800'
                    }`}
                  >
                    {isJoined ? t.groups.leaveGroup : isFull ? t.groups.full : t.groups.joinGroup}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label={t.groups.modalAria}
        >
          <div className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">{t.groups.modalTitle}</h2>
              <button
                type="button"
                aria-label={t.common.close}
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label htmlFor="grp-title" className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.groups.titleLabel}
                </label>
                <input
                  id="grp-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={t.groups.titlePlaceholder}
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="grp-uni" className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.groups.uniLabel}
                  </label>
                  <select
                    id="grp-uni"
                    value={university}
                    onChange={(e) => setUniversity(e.target.value as typeof university)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
                  >
                    {UNIVERSITIES.map((u) => (
                      <option key={u} value={u}>
                        {u}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="grp-sub" className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.groups.subjectLabel}
                  </label>
                  <input
                    id="grp-sub"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={t.groups.subjectPlaceholder}
                    className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="grp-time" className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.groups.timeLabel}
                  </label>
                  <input
                    id="grp-time"
                    type="text"
                    value={meetingTime}
                    onChange={(e) => setMeetingTime(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label htmlFor="grp-loc" className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.groups.locationLabel}
                  </label>
                  <input
                    id="grp-loc"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label htmlFor="grp-cat" className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.groups.categoryLabel}
                  </label>
                  <select
                    id="grp-cat"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as SubjectCategory)}
                    className="w-full px-2 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                  >
                    {SUBJECT_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {translateCategory(c, language)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="grp-cap" className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.groups.capacityLabel}
                  </label>
                  <input
                    id="grp-cap"
                    type="number"
                    min={2}
                    max={20}
                    value={capacity}
                    onChange={(e) => setCapacity(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label htmlFor="grp-price" className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.groups.priceLabel}
                  </label>
                  <input
                    id="grp-price"
                    type="number"
                    min={0}
                    max={30}
                    value={pricePerPerson}
                    onChange={(e) => setPricePerPerson(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-300"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="grp-desc" className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.groups.descLabel}
                </label>
                <textarea
                  id="grp-desc"
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={t.groups.descPlaceholder}
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300"
                />
              </div>

              {error && <p className="text-xs text-rose-700">{error}</p>}

              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-[#0B63F6] hover:bg-[#0952CC] text-white text-sm font-semibold cursor-pointer"
              >
                {t.groups.publishBtn}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
