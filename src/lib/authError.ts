export interface AuthErrorMessages {
  popupClosed: string;
  popupBlocked: string;
  unauthorizedDomain: (hostname: string) => string;
  operationNotAllowed: string;
  networkError: string;
  googleSignInError: string;
}

export function extractFirebaseErrorCode(err: unknown): string | null {
  if (err && typeof err === 'object' && 'code' in err) {
    const code = (err as { code?: unknown }).code;
    if (typeof code === 'string' && code.trim()) {
      return code.trim();
    }
  }
  if (err instanceof Error && err.message) {
    const match = err.message.match(/\b(auth\/[a-z0-9-]+|permission-denied|unavailable|failed-precondition|not-found)\b/i);
    if (match) return match[1].toLowerCase();
    try {
      const parsed = JSON.parse(err.message) as { error?: unknown };
      if (typeof parsed.error === 'string' && parsed.error.trim()) {
        const inner = parsed.error.match(/\b(permission-denied|unavailable|failed-precondition|not-found|unauthenticated)\b/i);
        return inner ? inner[1].toLowerCase() : parsed.error.slice(0, 80);
      }
    } catch {
      // Not JSON
    }
  }
  return null;
}

export function formatAuthError(
  err: unknown,
  messages: AuthErrorMessages,
  hostname: string
): string {
  const code = extractFirebaseErrorCode(err);
  if (!code) {
    if (err instanceof Error && err.message) {
      const cleaned = err.message.replace(/\s+/g, ' ').trim().slice(0, 120);
      if (cleaned) {
        return `${messages.googleSignInError} (${cleaned})`;
      }
    }
    return messages.googleSignInError;
  }

  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
    return messages.popupClosed;
  }
  if (code === 'auth/popup-blocked') {
    return messages.popupBlocked;
  }
  if (code === 'auth/unauthorized-domain') {
    return messages.unauthorizedDomain(hostname);
  }
  if (code === 'auth/operation-not-allowed') {
    return messages.operationNotAllowed;
  }
  if (code === 'auth/network-request-failed') {
    return messages.networkError;
  }
  return `${messages.googleSignInError} (${code})`;
}

export function isEmbeddedIframe(): boolean {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

export const REDIRECT_PENDING_KEY = 'sb_auth_redirect_pending';

export function isCrossOriginAuthDomain(authDomain: string): boolean {
  try {
    return window.location.hostname.toLowerCase() !== authDomain.toLowerCase();
  } catch {
    return true;
  }
}
