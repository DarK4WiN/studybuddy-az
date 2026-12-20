import { useLanguage } from '../i18n/LanguageContext';
import type { Language, RoutePath } from '../types';

interface FooterProps {
  onNavigate: (path: RoutePath) => void;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
}

export function Footer({ onNavigate, language, onChangeLanguage }: FooterProps) {
  const { t } = useLanguage();

  const links: Array<{ path: RoutePath; label: string }> = [
    { path: '/tutors', label: t.footer.findBuddy },
    { path: '/groups', label: t.footer.groups },
    { path: '/become-a-buddy', label: t.footer.becomeBuddy },
    { path: '/faq', label: t.footer.faq },
    { path: '/about', label: t.footer.about },
    { path: '/contact', label: t.footer.contact },
    { path: '/privacy', label: t.footer.privacy },
    { path: '/terms', label: t.footer.terms },
  ];

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p
            className="text-base font-bold tracking-tight text-slate-900"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            StudyBuddy
          </p>
          <p className="text-xs text-slate-500 mt-1">{t.footer.tagline}</p>
        </div>

        <nav aria-label={t.footer.navAria} className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600">
          {links.map((item) => (
            <button
              key={item.path}
              type="button"
              onClick={() => onNavigate(item.path)}
              className="hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div
          className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0"
          role="group"
          aria-label={t.footer.langAria}
        >
          {(['az', 'en', 'ru'] as Language[]).map((lang) => (
            <button
              key={lang}
              type="button"
              aria-pressed={language === lang}
              onClick={() => onChangeLanguage(lang)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md uppercase transition-colors cursor-pointer ${
                language === lang ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}
