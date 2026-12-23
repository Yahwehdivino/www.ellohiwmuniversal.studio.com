# Security Specification — JOURNEY ELLOHIWM® Platform

## 1. Data Invariants
1. **Identity Integrity**: Every user-owned document (`projects`, `documents`, `users`, `notifications`) must tie `ownerId` / `uid` / `recipientId` strictly to `request.auth.uid` on creation (unless created by a verified admin).
2. **Role Escalation Prevention**: Users can never self-assign `role: "admin"` or `role: "editor"` on registration, nor mutate `role` or `status` on update.
3. **PII Isolation**: `users` (contains `email`) is readable only by the owner or a verified admin. `contact_inquiries` (contains visitor `email` and `message`) is write-only for public visitors and readable/updatable strictly by verified admins.
4. **Strict Key Allowlists & Size Bounds**: Every `create` verifies `hasAll` and `hasOnly`. Every `update` validates via `isValid[Entity](incoming())` AND uses `affectedKeys().hasOnly(...)`. Every string has an explicit `.size()` limit.
5. **Terminal State Locking**: Once a project reaches `status: "completed"`, non-admin users cannot mutate it.
6. **Temporal Integrity**: `createdAt` must equal `request.time` on create and remain immutable on update; `updatedAt` must equal `request.time` on create and update.
7. **Verified Email Requirement**: All authenticated write operations require `request.auth.token.email_verified == true`.
8. **Path ID Hardening**: All single-document operations (`get`, `create`, `update`, `delete`) enforce `isValidId(...)` matching `^[a-zA-Z0-9_\-]+$` with `size() <= 128`.

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Self-Assigned Admin Role**: Creating `/users/{uid}` with `{ role: "admin" }` as a regular user.
2. **Role Escalation Update**: Updating own `/users/{uid}` to set `{ role: "admin" }`.
3. **Shadow Ghost Field**: Creating `/projects/{id}` with an undocumented `{ isVerified: true }` field.
4. **Unverified Admin Email Spoof**: Accessing `/admins` or `/contact_inquiries` with admin email when `email_verified: false`.
5. **Cross-User PII Read**: Reading another user's `/users/{otherUid}` document as a non-admin.
6. **Public Contact Scraping**: Listing `/contact_inquiries` as an unauthenticated visitor or regular non-admin member.
7. **Identity Spoofing on Project Create**: Creating `/projects/{id}` with `ownerId: "victim-uid"` as another user.
8. **Terminal State Bypass**: Updating a `/projects/{id}` whose existing `status` is `"completed"` as a non-admin owner.
9. **Client Timestamp Forgery**: Creating `/projects/{id}` with a client-supplied past timestamp instead of `request.time`.
10. **Immutable Field Mutation**: Updating `/projects/{id}` to change `ownerId` or `createdAt`.
11. **Value Poisoning / Resource Exhaustion**: Updating `/projects/{id}` with a 5,000-character `name` or `progress: 500`.
12. **Path ID Poisoning**: Creating `/projects/invalid$id!with*symbols` or an ID > 128 characters.
