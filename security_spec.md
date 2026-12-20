# StudyBuddy Firestore Security Specification

## 1. Data Invariants
1. Default-deny catch-all at the top of `firestore.rules`.
2. **Identity Isolation (PII)**: `users/{uid}` and `waitlist/{entryId}` contain emails/contacts; only the owner or a verified admin may read `users/{uid}`, and only admins may list `users` or read/list `waitlist`.
3. **No Self-Assigned Privileges**: Users creating `users/{uid}` can only assign `role` in `['student', 'tutor']`, `plan: 'pilot'`, `status: 'active'`, `totalSpent: 0`, `totalEarned: 0`. `admins/{uid}` is read-only from client SDKs.
4. **Master Gate on Subcollections**: `/conversations/{convId}/messages/{messageId}` validates membership by fetching parent `/conversations/{convId}` via `get()`.
5. **Terminal State Locking**: Once a `booking` reaches `completed` or `cancelled`, non-admin users cannot revert status (they may only set `reviewed: true` once after `completed`).
6. **Strict Timestamp Integrity**: Every `create` requires `createdAt == request.time`, and every `update` requires `updatedAt == request.time`.
7. **ID Poisoning & Shadow Fields**: All IDs validated via `isValidId()`, all strings bounded by `.size()`, all arrays bounded by `.size() <= MAX`, and every `create` enforces `hasAll` + `hasOnly`, while every `update` enforces `affectedKeys().hasOnly(...)` inside the validation wrapper.
8. **Secure List Queries**: `bookings`, `payments`, and `conversations` enforce `resource.data` owner checks directly in `allow list` — no blanket `allow list: if isSignedIn();`.

## 2. "Dirty Dozen" Attack Payloads (All Must Return `PERMISSION_DENIED`)
1. **Self-Admin Registration**: `POST /users/{uid}` with `role: "admin"`.
2. **Role Escalation Update**: `PATCH /users/{uid}` modifying `role` to `"admin"` or `plan` to `"premium"`.
3. **Cross-User PII Read**: Non-admin user reading `/users/{otherUid}` or listing `/users`.
4. **Waitlist Scraping**: Non-admin user listing `/waitlist`.
5. **Ghost Field Shadow Update**: `PATCH /tutors/{id}` including `"isVerified": true` or `"shadow": 1`.
6. **Fake Payment Status**: Student creating `/payments/{id}` with `status: "paid"` or updating `status` from `"pending"` to `"paid"`.
7. **Orphan Review Creation**: Creating `/reviews/{id}` referencing a non-existent `tutorId`.
8. **Cross-Thread Message Injection**: User not in parent `/conversations/{convId}` posting to `/conversations/{convId}/messages/{msgId}`.
9. **Booking Terminal Revert**: Non-admin changing booking `status` from `"completed"` back to `"pending"`.
10. **ID Poisoning**: Creating document with 200-char ID or invalid characters (`../bad`).
11. **Timestamp Forgery**: Creating a booking or review with client-chosen `createdAt` instead of `request.time`.
12. **Unverified Email Spoof**: Request with `email == "nebizade2006@gmail.com"` and `email_verified == false` attempting admin write to `/settings/commission`.
