# Security Specification — EduPlan 5512 Multi-Role RBAC & Cloud Sync

## 1. Data Invariants
1. **Super Admin Authority**: `boconglam@gmail.com` (strictly requiring `request.auth.token.email_verified == true`) is the bootstrapped Super Admin with full authority across all collections and user role/permission management. No user may demote `boconglam@gmail.com`.
2. **Prevent Self-Assigned Roles**: Regular users signing in for the first time MUST create `/users/{uid}` with `role == 'student'` and student-only permissions (`canPostForum == true`, all management flags `false`), OR match an exact pre-assigned invite in `/roleInvites/{claimedInviteId}` written by Super Admin for their verified email. Regular users CANNOT modify `role` or `permissions` on `/users/{uid}`.
3. **Null-Safe `get` Checks**: Single-document `allow get` checks handle `resource == null` cleanly so checking existence prior to creation never throws a null-pointer permission error.
4. **Legacy Workspace Migration**: Existing `/users/{uid}` documents created before RBAC (missing `role` and `permissions`) may be safely migrated once by the owner (`boconglam@gmail.com` → `super_admin`, others → `student` or verified `/roleInvites` match) without allowing arbitrary privilege escalation.
5. **Granular Permission Enforcement**:
   - `/classes/{classId}` writes require `isSuperAdmin()` or `hasPermission('canManageClasses')`.
   - `/students/{studentId}` writes require `isSuperAdmin()` or `hasPermission('canManageStudents')` or `hasPermission('canManageLearningPaths')`.
   - `/users/{userId}/lessonPlans/{planId}` and `/sharedLessons/{planId}` writes require `isSuperAdmin()` or `hasPermission('canSyncLessonPlans')` or `hasPermission('canEditLessonPlans')`.
   - `/techniqueLinks/{techId}` writes require `isSuperAdmin()` or `hasPermission('canManageVideos')`.
   - `/forumPosts/{postId}` allows all verified users (including students) to post Q&A topics, reply via comments, and like posts.
6. **Student Restrictions**: Students (`role == 'student'`) have read-only access to `/sharedLessons`, `/techniqueLinks`, `/classes`, and `/forumPosts`, plus write access only to their own profile metadata (`displayName`/`photoURL`) and forum questions/replies/likes. They are strictly denied from modifying classes, students, lesson plans, video links, or user roles.
7. **Server Timestamps & Strict Schema Validation**: Every entity uses an `isValid[Entity]` helper called on both `create` and `update`, enforces `hasAll`/`hasOnly`, strict `.size()` bounds on all strings and lists, `isValidId()` regex validation on document IDs, immutable `createdAt`/`id`/`ownerId`, and `request.time` timestamp validation.

## 2. The "Dirty Dozen" Adversarial Payloads

| # | Attack Vector | Target Path & Op | Payload / Context Summary | Expected Result |
|---|---------------|------------------|---------------------------|-----------------|
| 1 | Unauthenticated Read/Write | `/sharedLessons/p1`, `/classes/c1` | `auth == null` | `PERMISSION_DENIED` |
| 2 | Unverified Email Spoof | `/users/u1` (`create`) | `email: 'boconglam@gmail.com'`, `email_verified: false` | `PERMISSION_DENIED` |
| 3 | Self-Assigned Super Admin / Admin | `/users/u2` (`create`) | Non-super-admin creates profile with `role: 'admin'` | `PERMISSION_DENIED` |
| 4 | Privilege Escalation on Update | `/users/u2` (`update`) | Student tries to set `role: 'admin'` or `permissions.canManageClasses: true` | `PERMISSION_DENIED` |
| 5 | Cross-User PII Theft | `/users/u1` (`get`) / `/users` (`list`) | Non-Super-Admin reads another user's email or lists `/users` | `PERMISSION_DENIED` |
| 6 | Student Mutating Classes | `/classes/cls_1` (`create`) | `role: 'student'` creates a class | `PERMISSION_DENIED` |
| 7 | Student Mutating Students Roster | `/students/stu_1` (`create`/`delete`) | `role: 'student'` attempts bulk or single student edit | `PERMISSION_DENIED` |
| 8 | Student Mutating Video Links | `/techniqueLinks/tech_move` (`create`/`update`) | `role: 'student'` injects a video link | `PERMISSION_DENIED` |
| 9 | Student Mutating Lesson Plans | `/sharedLessons/plan_1` (`update`) | `role: 'student'` edits lesson plan content | `PERMISSION_DENIED` |
| 10 | Shadow / Ghost Field Injection | `/classes/cls_1` (`create`) | Authorized admin sends extra field `isBypass: true` | `PERMISSION_DENIED` |
| 11 | Client-Forged Timestamp / ID Poisoning | `/forumPosts/bad$id` (`create`) | Invalid doc ID or `createdAt != request.time` | `PERMISSION_DENIED` |
| 12 | Unscoped List Query / Forged Invite | `/roleInvites/inv_1` (`create`) | Non-Super-Admin creates a fake role invite for themselves | `PERMISSION_DENIED` |
