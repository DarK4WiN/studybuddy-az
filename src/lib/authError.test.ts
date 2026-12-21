import assert from 'node:assert/strict';
import test from 'node:test';
import { extractFirebaseErrorCode, formatAuthError, isCrossOriginAuthDomain } from './authError.ts';

const msgs = {
  popupClosed: 'CLOSED',
  popupBlocked: 'BLOCKED',
  unauthorizedDomain: (h: string) => `UNAUTH:${h}`,
  operationNotAllowed: 'DISABLED',
  networkError: 'NET',
  googleSignInError: 'GENERIC',
};

test('extractFirebaseErrorCode reads auth code and Firestore JSON errors', () => {
  assert.equal(extractFirebaseErrorCode({ code: 'auth/popup-blocked' }), 'auth/popup-blocked');
  assert.equal(
    extractFirebaseErrorCode(new Error('Firebase: Error (auth/unauthorized-domain).')),
    'auth/unauthorized-domain'
  );
  assert.equal(
    extractFirebaseErrorCode(
      new Error(JSON.stringify({ error: '7 PERMISSION_DENIED: Missing or insufficient permissions.' }))
    ),
    '7 PERMISSION_DENIED: Missing or insufficient permissions.'
  );
  assert.equal(extractFirebaseErrorCode(new Error('boom')), null);
});

test('formatAuthError maps known Firebase Auth codes and appends unknown codes', () => {
  assert.equal(formatAuthError({ code: 'auth/popup-closed-by-user' }, msgs, 'example.com'), 'CLOSED');
  assert.equal(formatAuthError({ code: 'auth/cancelled-popup-request' }, msgs, 'example.com'), 'CLOSED');
  assert.equal(formatAuthError({ code: 'auth/popup-blocked' }, msgs, 'example.com'), 'BLOCKED');
  assert.equal(formatAuthError({ code: 'auth/unauthorized-domain' }, msgs, 'studybuddy-az.vercel.app'), 'UNAUTH:studybuddy-az.vercel.app');
  assert.equal(formatAuthError({ code: 'auth/operation-not-allowed' }, msgs, 'example.com'), 'DISABLED');
  assert.equal(formatAuthError({ code: 'auth/network-request-failed' }, msgs, 'example.com'), 'NET');
  assert.equal(formatAuthError({ code: 'auth/internal-error' }, msgs, 'example.com'), 'GENERIC (auth/internal-error)');
  assert.equal(formatAuthError(new Error('Missing initial state'), msgs, 'example.com'), 'GENERIC (Missing initial state)');
});

test('isCrossOriginAuthDomain treats missing window safely as cross-origin', () => {
  assert.equal(isCrossOriginAuthDomain('seventh-jet-v4flp.firebaseapp.com'), true);
});
