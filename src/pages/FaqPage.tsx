import { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

type FaqCategoryKey = 'all' | 'general' | 'pricing' | 'safety';

export function FaqPage() {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<FaqCategoryKey>('all');
  const [openId, setOpenId] = useState<string>('f1');

  const categoryKeys: FaqCategoryKey[] = ['all', 'general', 'pricing', 'safety'];

  const filtered = t.faq.items.filter((item) => {
    if (category !== 'all' && item.categoryKey !== category) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      return item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div>
        <p className="text-xs font-semibold text-[#0B63F6] mb-1.5">{t.faq.eyebrow}</p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
          {t.faq.title}
        </h1>
        <p className="text-sm text-slate-600 mt-1.5">{t.faq.subtitle}</p>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            aria-label={t.faq.searchAria}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.faq.searchPlaceholder}
            className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:border-[#0B63F6] focus:outline-none"
          />
        </div>

        <div
          className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg w-fit"
          role="group"
          aria-label={t.faq.categoryAria}
        >
          {categoryKeys.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={category === cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                category === cat ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.faq.categories[cat]}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-200">
        {filtered.length === 0 ? (
          <p className="p-8 text-sm text-slate-500 text-center">{t.faq.empty}</p>
        ) : (
          filtered.map((item) => {
            const expanded = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpenId(expanded ? '' : item.id)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <div>
                    <p className="text-[11px] font-medium text-slate-500 mb-0.5">
                      {t.faq.categories[item.categoryKey]}
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-slate-900">{item.question}</p>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                      expanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {expanded && (
                  <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">{item.answer}</div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
