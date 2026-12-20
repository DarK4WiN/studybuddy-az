import { useLanguage } from '../i18n/LanguageContext';
import type { RoutePath } from '../types';

interface InfoPageProps {
  page: 'about' | 'contact' | 'privacy' | 'terms';
  onNavigate: (path: RoutePath) => void;
}

export function InfoPages({ page, onNavigate }: InfoPageProps) {
  const { t } = useLanguage();

  if (page === 'about') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
        <div>
          <p className="text-xs font-semibold text-[#0B63F6] mb-1.5">{t.info.about.eyebrow}</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            {t.info.about.title}
          </h1>
        </div>
        <article className="bg-white border border-slate-200 rounded-2xl p-8 space-y-6 text-sm text-slate-600 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">{t.info.about.missionTitle}</h2>
            <p>{t.info.about.missionBody}</p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">{t.info.about.unisTitle}</h2>
            <p>{t.info.about.unisBody}</p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">{t.info.about.trustTitle}</h2>
            <p>{t.info.about.trustBody}</p>
          </section>
        </article>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/tutors')}
            className="px-5 py-2.5 rounded-lg bg-[#0B63F6] text-white text-sm font-semibold cursor-pointer"
          >
            {t.info.about.ctaFind}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="px-5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-sm font-semibold cursor-pointer"
          >
            {t.info.about.ctaContact}
          </button>
        </div>
      </div>
    );
  }

  if (page === 'contact') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
        <div>
          <p className="text-xs font-semibold text-[#0B63F6] mb-1.5">{t.info.contact.eyebrow}</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            {t.info.contact.title}
          </h1>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-8 grid sm:grid-cols-2 gap-6 text-sm">
          <div>
            <p className="text-xs text-slate-500">{t.info.contact.phoneLabel}</p>
            <p className="font-mono font-semibold text-slate-900 mt-1">+994 50 550 10 03</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">{t.info.contact.instagramLabel}</p>
            <p className="font-semibold text-slate-900 mt-1">@studybuddy</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">{t.info.contact.addressLabel}</p>
            <p className="font-semibold text-slate-900 mt-1">{t.info.contact.addressValue}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">{t.info.contact.hoursLabel}</p>
            <p className="font-semibold text-slate-900 mt-1">{t.info.contact.hoursValue}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        {page === 'privacy' ? t.info.privacy.title : t.info.terms.title}
      </h1>
      <div className="bg-white border border-slate-200 rounded-2xl p-8 space-y-4 text-sm text-slate-600 leading-relaxed">
        {page === 'privacy' ? (
          <>
            <p>{t.info.privacy.p1}</p>
            <p>{t.info.privacy.p2}</p>
          </>
        ) : (
          <>
            <p>{t.info.terms.p1}</p>
            <p>{t.info.terms.p2}</p>
          </>
        )}
      </div>
    </div>
  );
}
