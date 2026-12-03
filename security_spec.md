# Security Specification — EduPlan 5512 Cloud Sync

## 1. Data Invariants
1. **Strict Owner Isolation & Verified Email**: Every cloud workspace (`/users/{userId}`) and every cloud-synchronized lesson plan (`/users/{userId}/lessonPlans/{planId}`) belongs strictly to the authenticated user whose `request.auth.uid == userId` and `request.auth.token.email_verified == true`.
2. **Master Gate Parent Integrity**: A lesson plan under `/users/{userId}/lessonPlans/{planId}` cannot be read via `get`, created, updated, or deleted unless the parent workspace `/users/{userId}` exists and its `uid` field matches `request.auth.uid`.
3. **Immutable Identity & Creation Metadata**: `uid`, `id`, `ownerId`, `clientCreatedAt`, and `createdAt` cannot be modified after document creation.
4. **Server-Enforced Temporal Integrity**: `createdAt` (on create) and `updatedAt` (on create and update) MUST equal `request.time` (server timestamp). Client-forged timestamps are rejected.
5. **Path Variable & Payload Boundary Hardening**: All path IDs (`userId`, `planId`) and activity IDs must match `^[a-zA-Z0-9_\-]+$` (`1..128` chars). Every string has a strict `.size()` upper bound, `activities` is bounded to `1..12` elements with structural validation, and `hasAll`/`hasOnly` forbid shadow fields.
6. **PII Isolation**: User email (`email`) and profile name (`displayName`) are stored exclusively inside `/users/{userId}` with owner-only `get` and `list: if false`.
7. **Secure List Queries**: `allow list` on `/users/{userId}/lessonPlans` strictly enforces `isOwner(userId) && resource.data.ownerId == request.auth.uid` without `get()`/`exists()` lookups inside the list rule.

## 2. The "Dirty Dozen" Adversarial Payloads

| # | Attack Vector | Target Path & Op | Payload / Context Summary | Expected Result |
|---|---------------|------------------|---------------------------|-----------------|
| 1 | Unauthenticated Read/Write | `/users/u1/lessonPlans/p1` (`get`/`create`) | `auth == null` | `PERMISSION_DENIED` |
| 2 | Unverified Email Spoof | `/users/u1/lessonPlans/p1` (`create`) | `auth.uid == 'u1'`, `email_verified == false` | `PERMISSION_DENIED` |
| 3 | Cross-User PII Theft | `/users/victim_uid` (`get`) | `auth.uid == 'attacker_uid'`, `email_verified == true` | `PERMISSION_DENIED` |
| 4 | Root Users Collection Scraping | `/users` (`list`) | `auth.uid == 'u1'`, `email_verified == true` | `PERMISSION_DENIED` |
| 5 | Identity Spoofing (`ownerId`) | `/users/u1/lessonPlans/p1` (`create`) | `auth.uid == 'u1'`, `ownerId: 'u2'` | `PERMISSION_DENIED` |
| 6 | Shadow / Ghost Field Injection | `/users/u1/lessonPlans/p1` (`create`/`update`) | Valid fields + `isAdmin: true` or `extraGhost: 'x'` | `PERMISSION_DENIED` |
| 7 | Path Variable ID Poisoning | `/users/u1/lessonPlans/bad$id..1500chars` (`create`) | Invalid chars or >128 char doc ID | `PERMISSION_DENIED` |
| 8 | Client-Forged Timestamp | `/users/u1/lessonPlans/p1` (`create`/`update`) | `updatedAt` set to fixed client `Timestamp` != `request.time` | `PERMISSION_DENIED` |
| 9 | Immortal Field Mutation | `/users/u1/lessonPlans/p1` (`update`) | Attempts to alter `ownerId`, `id`, or `createdAt` | `PERMISSION_DENIED` |
| 10 | Orphaned Subcollection Write | `/users/u1/lessonPlans/p1` (`create`) | Parent `/users/u1` does not exist | `PERMISSION_DENIED` |
| 11 | Array / String Exhaustion (DoW) | `/users/u1/lessonPlans/p1` (`create`) | `activities.size() == 13` or `lessonTitle.size() > 300` or `activities[0]` invalid | `PERMISSION_DENIED` |
| 12 | Unscoped List Query Scraping | `/users/u2/lessonPlans` (`list`) | `auth.uid == 'u1'` listing another teacher's lesson plans | `PERMISSION_DENIED` |
