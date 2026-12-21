import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Loader2, LogOut, ShieldCheck, X } from 'lucide-react';
import { signInWithPopup, signOut } from 'firebase/auth';
import { UNIVERSITIES } from '../data/seed';
import { useLanguage } from '../i18n/LanguageContext';
import {
  extractFirebaseErrorCode,
  formatAuthError,
  isCrossOriginAuthDomain,
  isEmbeddedIframe,
} from '../lib/authError';
import { auth, FIREBASE_AUTH_DOMAIN, googleProvider, startGoogleRedirectSignIn } from '../lib/firebase';
import {
  checkIsAdminInFirestore,
  createUserProfileInFirestore,
  fetchUserProfile,
} from '../lib/firestoreService';
import type { UserAccount } from '../types';

export interface PendingGoogleProfile {
  uid: string;
  email: string;
  displayName: string;
  emailVerified: boolean;
}

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  initialPendingGoogle?: PendingGoogleProfile | null;
  onAuthComplete: (user: UserAccount) => void;
}

export function AuthModal({ open, onClose, initialPendingGoogle = null, onAuthComplete }: AuthModalProps) {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copiedError, setCopiedError] = useState(false);
  const [isPopupBlocked, setIsPopupBlocked] = useState(false);
  const [pendingGoogle, setPendingGoogle] = useState<PendingGoogleProfile | null>(initialPendingGoogle);
  const hadInitialPendingRef = useRef(Boolean(initialPendingGoogle));

  const [fullName, setFullName] = useState('');
  const [university, setUniversity] = useState('');
  const [studentId, setStudentId] = useState('');
  const [role, setRole] = useState<'student' | 'tutor'>('student');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (initialPendingGoogle) {
      hadInitialPendingRef.current = true;
      setPendingGoogle(initialPendingGoogle);
      setFullName((prev) => prev || initialPendingGoogle.displayName || '');
    } else if (hadInitialPendingRef.current) {
      hadInitialPendingRef.current = false;
      setPendingGoogle(null);
    }
  }, [initialPendingGoogle]);

  useEffect(() => {
    if (!open) {
      setError('');
      setCopiedError(false);
      setIsPopupBlocked(false);
      setFieldErrors({});
    }
  }, [open]);

  if (!open) return null;

  const handleGoogleSignIn = async () => {
    setError('');
    setIsPopupBlocked(false);
    setLoading(true);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      const fbUser = cred.user;
      const email = fbUser.email || '';
      const isAdmin = await checkIsAdminInFirestore(fbUser.uid, fbUser.email, fbUser.emailVerified);
      let existing: UserAccount | null = null;
      try {
        existing = await fetchUserProfile(fbUser.uid);
      } catch (profileErr) {
        console.error('Profile fetch warning during sign-in:', profileErr);
      }

      if (existing) {
        if (existing.status === 'suspended' && !isAdmin) {
          await signOut(auth);
          setError(t.auth.errSuspended);
          return;
        }
        onAuthComplete({
          ...existing,
          role: isAdmin ? 'admin' : existing.role === 'admin' ? 'student' : existing.role,
        });
        setPendingGoogle(null);
        onClose();
        return;
      }

      if (isAdmin) {
        onAuthComplete({
          id: fbUser.uid,
          fullName: fbUser.displayName || 'Administrator',
          email,
          university: 'StudyBuddy (Bakı)',
          role: 'admin',
          plan: 'pilot',
          verified: fbUser.emailVerified,
          status: 'active',
          createdAt: new Date().toISOString().slice(0, 10),
          totalSpent: 0,
          totalEarned: 0,
        });
        setPendingGoogle(null);
        onClose();
        return;
      }

      setPendingGoogle({
        uid: fbUser.uid,
        email,
        displayName: fbUser.displayName || '',
        emailVerified: fbUser.emailVerified,
      });
      setFullName(fbUser.displayName || '');
    } catch (err) {
      const code = extractFirebaseErrorCode(err);
      if (code === 'auth/popup-blocked') {
        if (!isEmbeddedIframe() && !isCrossOriginAuthDomain(FIREBASE_AUTH_DOMAIN)) {
          try {
            await startGoogleRedirectSignIn();
            return;
          } catch (redirectErr) {
            console.error('Google redirect fallback error:', redirectErr);
          }
        }
        setIsPopupBlocked(true);
      }
      console.error('Google sign-in error:', err);
      setError(formatAuthError(err, t.errors, window.location.hostname));
    } finally {
      setLoading(false);
    }
  };

  const handleRedirectFallback = async () => {
    setError('');
    setLoading(true);
    try {
      await startGoogleRedirectSignIn();
    } catch (err) {
      console.error('Google redirect sign-in error:', err);
      setError(formatAuthError(err, t.errors, window.location.hostname));
      setLoading(false);
    }
  };

  const handleCompleteOnboarding = async (e: FormEvent) => {
    e.preventDefault();
    if (!pendingGoogle) return;

    const errs: Record<string, string> = {};
    const trimmedName = fullName.trim();
    const trimmedId = studentId.trim().toUpperCase();

    if (trimmedName.length < 3 || !trimmedName.includes(' ')) {
      errs.fullName = t.auth.errFullName;
    }
    if (!university) {
      errs.university = t.auth.errUniversity;
    }
    if (trimmedId && trimmedId.length < 4) {
      errs.studentId = t.auth.errStudentId;
    }

    setFieldErrors(errs);
    if (errs.fullName || errs.university || errs.studentId) return;

    setLoading(true);
    setError('');
    try {
      const emailLower = pendingGoogle.email.toLowerCase();
      const verifiedEmail =
        pendingGoogle.emailVerified &&
        (emailLower.endsWith('.edu.az') || emailLower.endsWith('@ufaz.az') || emailLower.endsWith('@khazar.org'));

      const profile = await createUserProfileInFirestore({
        uid: pendingGoogle.uid,
        fullName: trimmedName,
        email: pendingGoogle.email,
        studentId: trimmedId || undefined,
        university,
        role,
        verified: verifiedEmail || pendingGoogle.emailVerified,
      });

      const isAdmin = await checkIsAdminInFirestore(
        pendingGoogle.uid,
        pendingGoogle.email,
        pendingGoogle.emailVerified
      );

      onAuthComplete({
        ...profile,
        role: isAdmin ? 'admin' : profile.role === 'admin' ? 'student' : profile.role,
      });
      setPendingGoogle(null);
      onClose();
    } catch (err) {
      console.error('Save profile error:', err);
      const code = extractFirebaseErrorCode(err);
      setError(code ? `${t.auth.errSaveProfile} (${code})` : t.auth.errSaveProfile);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl overflow-hidden border border-slate-200 max-h-[92vh] overflow-y-auto">
        <div className="bg-[#0A0D12] px-6 py-5 flex items-start justify-between text-white">
          <div>
            <p className="text-xs text-slate-400">StudyBuddy</p>
            <h2 id="auth-modal-title" className="text-lg font-bold mt-0.5">
              {pendingGoogle ? t.auth.modalTitleOnboarding : t.auth.modalTitleSignIn}
            </h2>
          </div>
          <button
            type="button"
            aria-label={t.common.close}
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {!pendingGoogle ? (
            <div className="space-y-5">
              <p className="text-sm text-slate-600 leading-relaxed">
                {t.auth.introPrefix}
                <span className="font-mono text-xs">.edu.az</span>,{' '}
                <span className="font-mono text-xs">@ufaz.az</span>,{' '}
                <span className="font-mono text-xs">@khazar.org</span>
                {t.auth.introSuffix}
              </p>

              <button
                type="button"
                disabled={loading}
                onClick={handleGoogleSignIn}
                className="w-full py-3 px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 text-sm font-semibold flex items-center justify-center gap-3 transition-colors cursor-pointer disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin text-[#0B63F6]" />
                ) : (
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                )}
                {t.auth.googleBtn}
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

              <div className="flex items-start gap-2.5 pt-3 border-t border-slate-100 text-xs text-slate-500">
                <ShieldCheck className="w-4 h-4 text-[#0B63F6] shrink-0 mt-0.5" />
                <p>{t.auth.verificationNote}</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleCompleteOnboarding} className="space-y-4" noValidate>
              <div className="rounded-lg bg-slate-50 border border-slate-200 px-3 py-2 text-xs text-slate-600 flex items-center justify-between gap-2">
                <div className="min-w-0 truncate">
                  {t.auth.accountLabel}{' '}
                  <span className="font-mono font-semibold text-slate-900">{pendingGoogle.email}</span>
                </div>
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => {
                    void signOut(auth).catch(() => {});
                    setPendingGoogle(null);
                    setError('');
                    onClose();
                  }}
                  className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900 font-semibold shrink-0 cursor-pointer disabled:opacity-60"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  {t.bookingsDrawer.logout}
                </button>
              </div>

              <div>
                <label htmlFor="onb-name" className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.auth.fullNameLabel}
                </label>
                <input
                  id="onb-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={t.auth.fullNamePlaceholder}
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 focus:border-[#0B63F6] focus:outline-none"
                />
                {fieldErrors.fullName && <p className="text-xs text-rose-700 mt-1">{fieldErrors.fullName}</p>}
              </div>

              <div>
                <label htmlFor="onb-uni" className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.auth.universityLabel}
                </label>
                <select
                  id="onb-uni"
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:border-[#0B63F6] focus:outline-none"
                >
                  <option value="">{t.common.selectPlaceholder}</option>
                  {UNIVERSITIES.map((uni) => (
                    <option key={uni} value={uni}>
                      {uni}
                    </option>
                  ))}
                </select>
                {fieldErrors.university && <p className="text-xs text-rose-700 mt-1">{fieldErrors.university}</p>}
              </div>

              <div>
                <label htmlFor="onb-student-id" className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.auth.studentIdOptionalLabel}
                </label>
                <input
                  id="onb-student-id"
                  type="text"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  placeholder={t.auth.studentIdPlaceholder}
                  className="w-full px-3.5 py-2 text-sm font-mono uppercase rounded-lg border border-slate-300 focus:border-[#0B63F6] focus:outline-none"
                />
                {fieldErrors.studentId && <p className="text-xs text-rose-700 mt-1">{fieldErrors.studentId}</p>}
              </div>

              <div>
                <label htmlFor="onb-role" className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.auth.goalLabel}
                </label>
                <select
                  id="onb-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value as 'student' | 'tutor')}
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:border-[#0B63F6] focus:outline-none"
                >
                  <option value="student">{t.auth.goalStudent}</option>
                  <option value="tutor">{t.auth.goalTutor}</option>
                </select>
              </div>

              {error && (
                <p role="alert" className="text-xs text-rose-700 bg-rose-50 px-3 py-2 rounded-lg">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-lg bg-[#0B63F6] hover:bg-[#0952CC] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60 inline-flex items-center justify-center gap-2"
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                {t.auth.saveContinue}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
