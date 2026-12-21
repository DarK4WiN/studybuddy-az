import { useState } from 'react';
import { ArrowLeft, Check, Copy, ExternalLink, Loader2, LogOut, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { isCrossOriginAuthDomain, isEmbeddedIframe } from '../lib/authError';
import { FIREBASE_AUTH_DOMAIN } from '../lib/firebase';
import type { UserAccount } from '../types';

interface AdminLoginGateProps {
  currentUser: UserAccount | null;
  onGoogleAdminSignIn: () => Promise<{ ok: boolean; error?: string; code?: string }>;
  onGoogleAdminRedirectSignIn: () => Promise<{ ok: boolean; error?: string }>;
  onLogoutCurrent: () => void;
  onGoHome: () => void;
}

export function AdminLoginGate({
  currentUser,
  onGoogleAdminSignIn,
  onGoogleAdminRedirectSignIn,
  onLogoutCurrent,
  onGoHome,
}: AdminLoginGateProps) {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copiedError, setCopiedError] = useState(false);
  const [isPopupBlocked, setIsPopupBlocked] = useState(false);

  const handleSignIn = async () => {
    setError('');
    setCopiedError(false);
    setIsPopupBlocked(false);
    setLoading(true);
    try {
      const result = await onGoogleAdminSignIn();
      if (!result.ok) {
        setIsPopupBlocked(result.code === 'auth/popup-blocked');
        setError(result.error || t.adminGate.noPermission);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleRedirectFallback = async () => {
    setError('');
    setLoading(true);
    try {
      const result = await onGoogleAdminRedirectSignIn();
      if (!result.ok) {
        setError(result.error || t.adminGate.noPermission);
        setLoading(false);
      }
    } catch {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-10rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-5">
        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {t.adminGate.backHome}
        </button>

        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="bg-[#0A0D12] px-6 py-6 text-white space-y-1.5">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-3">
              <ShieldCheck className="w-5 h-5 text-[#0B63F6]" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">{t.adminGate.title}</h1>
            <p className="text-xs text-slate-400">{t.adminGate.subtitle}</p>
          </div>

          <div className="p-6 space-y-5">
            {currentUser && currentUser.role !== 'admin' && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900 space-y-2">
                <p>
                  {t.adminGate.wrongAccountPrefix}{' '}
                  <span className="font-semibold">{currentUser.fullName}</span> ({currentUser.email}){' '}
                  {t.adminGate.wrongAccountSuffix}
                </p>
                <button
                  type="button"
                  onClick={onLogoutCurrent}
                  className="inline-flex items-center gap-1.5 font-semibold underline hover:text-amber-950 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  {t.adminGate.logoutCurrent}
                </button>
              </div>
            )}

            <button
              type="button"
              disabled={loading}
              onClick={handleSignIn}
              className="w-full py-3 px-4 rounded-xl bg-[#0B63F6] hover:bg-[#0952CC] text-white text-sm font-semibold inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer disabled:opacity-60"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              {t.adminGate.signInBtn}
            </button>

            {error && (
              <div role="alert" className="text-xs text-rose-700 bg-rose-50 border border-rose-200 px-3 py-2.5 rounded-lg space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <p className="break-words">{error}</p>
                  <button
                    type="button"
                    aria-label={copiedError ? 'Copied' : 'Copy error'}
                    onClick={() => {
                      void navigator.clipboard?.writeText(error).then(() => {
                        setCopiedError(true);
                        window.setTimeout(() => setCopiedError(false), 2000);
                      });
                    }}
                    className="p-1 rounded hover:bg-rose-100 text-rose-700 shrink-0 cursor-pointer"
                  >
                    {copiedError ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
                {isPopupBlocked && !isEmbeddedIframe() && !isCrossOriginAuthDomain(FIREBASE_AUTH_DOMAIN) && (
                  <button
                    type="button"
                    disabled={loading}
                    onClick={handleRedirectFallback}
                    className="w-full py-2 px-3 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {t.errors.redirectSignInBtn}
                  </button>
                )}
                {isPopupBlocked && isEmbeddedIframe() && (
                  <a
                    href={window.location.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold underline hover:text-rose-900"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    {t.errors.openNewTab}
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
