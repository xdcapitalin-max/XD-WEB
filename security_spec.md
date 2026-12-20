# XD Capital — Firestore Security Specification

## 1. Data Invariants
- `/inquiries/{inquiryId}` contains PII (`fullName`, `email`, `phone`, `country`, `message`).
- Public anonymous users may ONLY `create` a valid inquiry document with `status == 'new'` and `createdAt == request.time`.
- Public users may NEVER `get`, `list`, `update`, or `delete` inquiry documents.
- Only verified firm administrators (`request.auth != null && request.auth.token.email_verified == true && request.auth.token.email == 'dmenterprises.inc.rk@gmail.com'`) may read, update status, or delete inquiries.
- No shadow/ghost fields are allowed (`hasAll` + `hasOnly`).

## 2. Adversarial "Dirty Dozen" Payloads (All Must Fail with PERMISSION_DENIED)
1. Public `list` query on `/inquiries` without admin auth -> DENIED.
2. Public `get` read on `/inquiries/abc123` -> DENIED.
3. Public `create` with spoofed `status: "reviewing"` -> DENIED.
4. Public `create` with shadow field `isVerified: true` -> DENIED.
5. Public `create` with client-forged `createdAt: "2020-01-01T00:00:00Z"` -> DENIED.
6. Public `create` with invalid email `"not-an-email"` -> DENIED.
7. Public `create` with invalid `interest: "Crypto Pump"` -> DENIED.
8. Public `create` with oversized `message` (> 3000 chars) -> DENIED.
9. Public `create` with poisoned document ID (> 128 chars or spaces) -> DENIED.
10. Unverified admin email spoof (`email_verified: false`) attempting `get` -> DENIED.
11. Public `delete` on `/inquiries/abc123` -> DENIED.
12. Admin `update` changing immutable `createdAt` or `email` -> DENIED.
