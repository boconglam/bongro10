import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  FieldValue,
  getDoc,
  getDocFromServer,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import {
  EducationLevel,
  ForumComment,
  ForumPost,
  LayoutStyle,
  LessonActivity,
  LessonPlan,
  RoleInvite,
  SchoolClass,
  StudentProfile,
  TechniqueVideoLink,
  UserAccount,
  UserPermissions,
  UserRole,
} from '../types';
import {
  ALL_TRUE_PERMISSIONS,
  isSuperAdminEmail,
  normalizePermissions,
  STUDENT_PERMISSIONS,
} from './rbac';

const VALID_EDU_LEVELS: EducationLevel[] = ['thpt', 'thcs', 'tieu_hoc', 'tuy_chinh'];
const VALID_LAYOUTS: LayoutStyle[] = ['steps_table', 'gv_hs_table', 'linear'];
const VALID_ROLES: UserRole[] = ['super_admin', 'admin', 'member', 'student'];
const VALID_GRADES: ('10' | '11' | '12')[] = ['10', '11', '12'];
const VALID_GENDERS: ('Nam' | 'Nữ')[] = ['Nam', 'Nữ'];
const VALID_HANDS: ('Tay phải' | 'Tay trái')[] = ['Tay phải', 'Tay trái'];
const VALID_TIERS: StudentProfile['fitnessTier'][] = [
  'Tốt / Năng khiếu',
  'Trung bình',
  'Cần hỗ trợ thể lực',
  'Điều chỉnh vận động',
];
const VALID_FORUM_CATS: ForumPost['category'][] = [
  'Phương pháp giảng dạy',
  'Sửa lỗi kỹ thuật',
  'Trò chơi & Tổ chức lớp',
  'Chia sẻ giáo án',
  'Hỏi đáp học sinh',
];

// Deduplicate concurrent ensureUserWorkspace calls to prevent create/update race conditions
const workspaceInitInFlight = new Map<string, Promise<UserAccount>>();

export function sanitizeFirestoreId(rawId: string, fallbackPrefix = 'item'): string {
  const cleaned = (rawId || '')
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 128);
  if (cleaned.length >= 1) return cleaned;
  return `${fallbackPrefix}_${Date.now()}`;
}

export function buildInviteIdForEmail(email: string): string {
  const normalized = email.trim().toLowerCase();
  const safe = normalized.replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 110);
  return `inv_${safe || Date.now()}`;
}

function clampString(value: unknown, maxLength: number, fallback = ''): string {
  const str = typeof value === 'string' ? value : fallback;
  return str.length > maxLength ? str.slice(0, maxLength) : str;
}

function clampNumber(value: unknown, min: number, max: number, fallback: number): number {
  const num = typeof value === 'number' && Number.isFinite(value) ? value : Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, num));
}

function timestampToIso(value: unknown, fallbackIso: string): string {
  if (value instanceof Timestamp) {
    return value.toDate().toISOString();
  }
  if (
    value &&
    typeof value === 'object' &&
    typeof (value as { toDate?: () => Date }).toDate === 'function'
  ) {
    return (value as { toDate: () => Date }).toDate().toISOString();
  }
  if (typeof value === 'string' && value.trim()) {
    return value;
  }
  return fallbackIso;
}

function sanitizeActivity(act: Partial<LessonActivity> | undefined, index: number): LessonActivity {
  const rawId = typeof act?.id === 'string' ? act.id : `act_${index + 1}`;
  const title = clampString(act?.title, 300).trim() || `Hoạt động ${index + 1}`;
  return {
    id: sanitizeFirestoreId(rawId, `act_${index + 1}`),
    title,
    duration: clampNumber(act?.duration, 0, 300, 10),
    objective: clampString(act?.objective, 8000),
    content: clampString(act?.content, 8000),
    product: clampString(act?.product, 8000),
    step1: clampString(act?.step1, 12000),
    step2: clampString(act?.step2, 12000),
    step3: clampString(act?.step3, 12000),
    step4: clampString(act?.step4, 12000),
  };
}

interface SanitizedLessonFields {
  id: string;
  ownerId: string;
  shareId: string;
  visibility: 'private' | 'class';
  clientCreatedAt: string;
  clientUpdatedAt: string;
  educationLevel: EducationLevel;
  schoolName: string;
  departmentName: string;
  teacherName: string;
  subjectName: string;
  gradeLevel: string;
  lessonTitle: string;
  ppctPeriod: number;
  executionWeek: number;
  periodCount: number;
  layoutStyle: LayoutStyle;
  showDigitalAiComp: boolean;
  showReflection: boolean;
  showSignatures: boolean;
  objKnowledge: string;
  objGeneralComp: string;
  objSpecificComp: string;
  objDigitalAiComp: string;
  objQualities: string;
  equipTeacher: string;
  equipStudent: string;
  activities: LessonActivity[];
  reflectionNote: string;
  approverTitle: string;
  approverName: string;
  approvalDate: string;
}

function sanitizeLessonForCloud(
  plan: LessonPlan,
  ownerId: string,
  visibility: 'private' | 'class' = 'class'
): SanitizedLessonFields {
  const planId = sanitizeFirestoreId(plan.id, 'plan');
  const rawActivities = Array.isArray(plan.activities) ? plan.activities.slice(0, 12) : [];
  const activities =
    rawActivities.length > 0
      ? rawActivities.map((act, idx) => sanitizeActivity(act, idx))
      : [sanitizeActivity(undefined, 0)];

  const educationLevel: EducationLevel = VALID_EDU_LEVELS.includes(plan.educationLevel)
    ? plan.educationLevel
    : 'thpt';
  const layoutStyle: LayoutStyle = VALID_LAYOUTS.includes(plan.layoutStyle)
    ? plan.layoutStyle
    : 'steps_table';

  const nowIso = new Date().toISOString();

  return {
    id: planId,
    ownerId: sanitizeFirestoreId(ownerId, 'user'),
    shareId: clampString(plan.shareId, 128),
    visibility,
    clientCreatedAt: clampString(plan.createdAt || nowIso, 64, nowIso),
    clientUpdatedAt: clampString(plan.updatedAt || nowIso, 64, nowIso),
    educationLevel,
    schoolName: clampString(plan.schoolName, 200),
    departmentName: clampString(plan.departmentName, 200),
    teacherName: clampString(plan.teacherName, 120),
    subjectName: clampString(plan.subjectName, 200),
    gradeLevel: clampString(plan.gradeLevel, 32),
    lessonTitle: clampString(plan.lessonTitle, 300).trim() || 'Kế hoạch bài dạy GDTC',
    ppctPeriod: clampNumber(plan.ppctPeriod, 0, 500, 0),
    executionWeek: clampNumber(plan.executionWeek, 0, 100, 0),
    periodCount: clampNumber(plan.periodCount, 1, 20, 1),
    layoutStyle,
    showDigitalAiComp: Boolean(plan.showDigitalAiComp),
    showReflection: Boolean(plan.showReflection),
    showSignatures: Boolean(plan.showSignatures),
    objKnowledge: clampString(plan.objKnowledge, 10000),
    objGeneralComp: clampString(plan.objGeneralComp, 10000),
    objSpecificComp: clampString(plan.objSpecificComp, 10000),
    objDigitalAiComp: clampString(plan.objDigitalAiComp, 10000),
    objQualities: clampString(plan.objQualities, 10000),
    equipTeacher: clampString(plan.equipTeacher, 5000),
    equipStudent: clampString(plan.equipStudent, 5000),
    activities,
    reflectionNote: clampString(plan.reflectionNote, 8000),
    approverTitle: clampString(plan.approverTitle, 120),
    approverName: clampString(plan.approverName, 120),
    approvalDate: clampString(plan.approvalDate, 120),
  };
}

function mapCloudDocToLessonPlan(data: Record<string, unknown>, docId: string): LessonPlan {
  const fallbackIso = new Date().toISOString();
  const clientCreatedAt =
    typeof data.clientCreatedAt === 'string' && data.clientCreatedAt ? data.clientCreatedAt : fallbackIso;
  const clientUpdatedAt =
    typeof data.clientUpdatedAt === 'string' && data.clientUpdatedAt ? data.clientUpdatedAt : clientCreatedAt;

  const createdAt = timestampToIso(data.createdAt, clientCreatedAt);
  const updatedAt = clientUpdatedAt || timestampToIso(data.updatedAt, fallbackIso);

  const ppctNum = Number(data.ppctPeriod);
  const weekNum = Number(data.executionWeek);
  const shareId = typeof data.shareId === 'string' && data.shareId.trim() ? data.shareId.trim() : undefined;

  return {
    id: typeof data.id === 'string' && data.id ? data.id : docId,
    shareId,
    createdAt,
    updatedAt,
    educationLevel: VALID_EDU_LEVELS.includes(data.educationLevel as EducationLevel)
      ? (data.educationLevel as EducationLevel)
      : 'thpt',
    schoolName: typeof data.schoolName === 'string' ? data.schoolName : '',
    departmentName: typeof data.departmentName === 'string' ? data.departmentName : '',
    teacherName: typeof data.teacherName === 'string' ? data.teacherName : '',
    subjectName: typeof data.subjectName === 'string' ? data.subjectName : '',
    gradeLevel: typeof data.gradeLevel === 'string' ? data.gradeLevel : '10',
    lessonTitle: typeof data.lessonTitle === 'string' ? data.lessonTitle : 'Kế hoạch bài dạy',
    ppctPeriod: Number.isFinite(ppctNum) && ppctNum > 0 ? ppctNum : undefined,
    executionWeek: Number.isFinite(weekNum) && weekNum > 0 ? weekNum : undefined,
    periodCount: clampNumber(data.periodCount, 1, 20, 1),
    layoutStyle: VALID_LAYOUTS.includes(data.layoutStyle as LayoutStyle)
      ? (data.layoutStyle as LayoutStyle)
      : 'steps_table',
    showDigitalAiComp: Boolean(data.showDigitalAiComp),
    showReflection: Boolean(data.showReflection),
    showSignatures: Boolean(data.showSignatures),
    objKnowledge: typeof data.objKnowledge === 'string' ? data.objKnowledge : '',
    objGeneralComp: typeof data.objGeneralComp === 'string' ? data.objGeneralComp : '',
    objSpecificComp: typeof data.objSpecificComp === 'string' ? data.objSpecificComp : '',
    objDigitalAiComp: typeof data.objDigitalAiComp === 'string' ? data.objDigitalAiComp : '',
    objQualities: typeof data.objQualities === 'string' ? data.objQualities : '',
    equipTeacher: typeof data.equipTeacher === 'string' ? data.equipTeacher : '',
    equipStudent: typeof data.equipStudent === 'string' ? data.equipStudent : '',
    activities: Array.isArray(data.activities)
      ? data.activities.map((a, idx) => sanitizeActivity(a as Partial<LessonActivity>, idx))
      : [sanitizeActivity(undefined, 0)],
    reflectionNote: typeof data.reflectionNote === 'string' ? data.reflectionNote : '',
    approverTitle: typeof data.approverTitle === 'string' ? data.approverTitle : '',
    approverName: typeof data.approverName === 'string' ? data.approverName : '',
    approvalDate: typeof data.approvalDate === 'string' ? data.approvalDate : '',
  };
}

function mapDocToUserAccount(data: Record<string, unknown>, uid: string): UserAccount {
  const email = typeof data.email === 'string' ? data.email : '';
  const rawRole =
    typeof data.role === 'string' && VALID_ROLES.includes(data.role as UserRole)
      ? (data.role as UserRole)
      : 'student';
  const role: UserRole = isSuperAdminEmail(email)
    ? 'super_admin'
    : rawRole === 'super_admin'
      ? 'student'
      : rawRole;
  const fallbackIso = new Date().toISOString();

  return {
    uid: typeof data.uid === 'string' && data.uid ? data.uid : uid,
    email,
    displayName: typeof data.displayName === 'string' && data.displayName.trim()
      ? data.displayName
      : email || 'Người dùng',
    photoURL: typeof data.photoURL === 'string' ? data.photoURL : '',
    role,
    permissions: normalizePermissions(data.permissions, role),
    claimedInviteId: typeof data.claimedInviteId === 'string' ? data.claimedInviteId : '',
    createdAt: timestampToIso(data.createdAt, fallbackIso),
    updatedAt: timestampToIso(data.updatedAt, fallbackIso),
  };
}

// ============================================================================
// Authentication & User Workspace / RBAC
// ============================================================================

const ALLOWED_USER_WORKSPACE_KEYS = new Set([
  'uid',
  'email',
  'displayName',
  'photoURL',
  'role',
  'permissions',
  'claimedInviteId',
  'createdAt',
  'updatedAt',
]);

let signInInFlight: Promise<{ user: User; account: UserAccount }> | null = null;

export function resolveFirebaseUserEmail(user: User | null | undefined): string {
  if (!user) return '';
  if (user.email && user.email.trim()) {
    return user.email.trim().toLowerCase();
  }
  const googleProvider = user.providerData?.find(
    (p) => p?.providerId === 'google.com' && typeof p.email === 'string' && p.email.trim()
  );
  if (googleProvider?.email) {
    return googleProvider.email.trim().toLowerCase();
  }
  const anyProvider = user.providerData?.find(
    (p) => typeof p?.email === 'string' && p.email.trim()
  );
  if (anyProvider?.email) {
    return anyProvider.email.trim().toLowerCase();
  }
  return '';
}

export async function resolveVerifiedUserEmailAsync(user: User): Promise<string> {
  const syncEmail = resolveFirebaseUserEmail(user);
  if (syncEmail) return syncEmail;
  try {
    const tokenResult = await user.getIdTokenResult();
    const claims = tokenResult.claims as Record<string, unknown>;
    if (typeof claims.email === 'string' && claims.email.trim()) {
      return claims.email.trim().toLowerCase();
    }
    const firebaseClaim = claims.firebase as
      | { identities?: { email?: unknown } }
      | undefined;
    const identityEmails = firebaseClaim?.identities?.email;
    if (Array.isArray(identityEmails) && typeof identityEmails[0] === 'string' && identityEmails[0].trim()) {
      return identityEmails[0].trim().toLowerCase();
    }
  } catch {
    // Ignore token claim read failure
  }
  return '';
}

export function isFirebaseUserVerified(
  user: User | null | undefined,
  resolvedEmail?: string
): boolean {
  if (!user) return false;
  if (user.emailVerified) return true;
  const hasGoogleProvider = Boolean(
    user.providerData?.some((p) => p?.providerId === 'google.com')
  );
  const email = (resolvedEmail || resolveFirebaseUserEmail(user)).trim();
  return hasGoogleProvider && Boolean(email);
}

export function buildFallbackUserAccount(user: User, resolvedEmail?: string): UserAccount {
  const email = clampString((resolvedEmail || resolveFirebaseUserEmail(user)).trim().toLowerCase(), 200);
  const displayName = clampString(user.displayName || email || 'Người dùng EduPlan', 120);
  const photoURL = clampString(user.photoURL || '', 500);
  const isBootstrappedSA = isSuperAdminEmail(email);
  const role: UserRole = isBootstrappedSA ? 'super_admin' : 'student';
  const nowIso = new Date().toISOString();
  return {
    uid: user.uid,
    email,
    displayName,
    photoURL,
    role,
    permissions: isBootstrappedSA ? { ...ALL_TRUE_PERMISSIONS } : { ...STUDENT_PERMISSIONS },
    claimedInviteId: '',
    createdAt: nowIso,
    updatedAt: nowIso,
  };
}

export function subscribeCloudAuth(onUser: (user: User | null) => void): () => void {
  return onAuthStateChanged(auth, onUser);
}

export async function signInForCloudSync(): Promise<{ user: User; account: UserAccount }> {
  if (signInInFlight) return signInInFlight;

  const task = (async (): Promise<{ user: User; account: UserAccount }> => {
    const provider = new GoogleAuthProvider();
    provider.addScope('email');
    provider.addScope('profile');
    provider.setCustomParameters({ prompt: 'select_account' });
    const result = await signInWithPopup(auth, provider);
    // Ensure fresh verified JWT is propagated to Firestore before first workspace read/write
    try {
      await result.user.getIdToken(true);
    } catch {
      // Non-fatal; continue with current token
    }
    const resolvedEmail = await resolveVerifiedUserEmailAsync(result.user);
    if (!isFirebaseUserVerified(result.user, resolvedEmail)) {
      throw new Error('Tài khoản Google chưa xác minh email, không thể đăng nhập.');
    }
    const account = await ensureUserWorkspace(result.user);
    return { user: result.user, account };
  })();

  signInInFlight = task;
  try {
    return await task;
  } finally {
    signInInFlight = null;
  }
}

export async function signOutCloud(): Promise<void> {
  workspaceInitInFlight.clear();
  signInInFlight = null;
  await auth.signOut();
}

async function findPendingRoleInvite(email: string): Promise<RoleInvite | null> {
  const emailNormalized = email.trim().toLowerCase();
  if (!emailNormalized) return null;
  try {
    const q = query(collection(db, 'roleInvites'), where('email', '==', emailNormalized));
    const snap = await getDocs(q);
    if (snap.empty) return null;
    const d = snap.docs[0];
    const data = d.data() as Record<string, unknown>;
    const role = (
      data.role === 'admin' || data.role === 'member' || data.role === 'student'
        ? data.role
        : 'student'
    ) as Exclude<UserRole, 'super_admin'>;
    return {
      id: d.id,
      email: emailNormalized,
      role,
      permissions: normalizePermissions(data.permissions, role),
      assignedBy: typeof data.assignedBy === 'string' ? data.assignedBy : '',
      createdAt: timestampToIso(data.createdAt, new Date().toISOString()),
      updatedAt: timestampToIso(data.updatedAt, new Date().toISOString()),
    };
  } catch {
    // Non-fatal if no invite exists or offline
    return null;
  }
}

function isLegacyWorkspaceDoc(data: Record<string, unknown>): boolean {
  if (
    !('uid' in data) ||
    typeof data.uid !== 'string' ||
    data.uid.trim().length < 1 ||
    !('role' in data) ||
    !('email' in data) ||
    typeof data.email !== 'string' ||
    data.email.trim().length < 3 ||
    !('displayName' in data) ||
    typeof data.displayName !== 'string' ||
    !('permissions' in data) ||
    !('claimedInviteId' in data) ||
    !('photoURL' in data) ||
    typeof data.photoURL !== 'string' ||
    !('createdAt' in data) ||
    !(data.createdAt instanceof Timestamp)
  ) {
    return true;
  }
  return Object.keys(data).some((k) => !ALLOWED_USER_WORKSPACE_KEYS.has(k));
}

function isPermissionDeniedError(error: unknown): boolean {
  const msg = error instanceof Error ? error.message.toLowerCase() : String(error).toLowerCase();
  const code =
    error && typeof error === 'object' && 'code' in error && typeof (error as { code?: unknown }).code === 'string'
      ? (error as { code: string }).code.toLowerCase()
      : '';
  return (
    code === 'permission-denied' ||
    msg.includes('permission-denied') ||
    msg.includes('missing or insufficient permissions')
  );
}

async function getUserWorkspaceDoc(userRef: ReturnType<typeof doc>) {
  try {
    return await getDocFromServer(userRef);
  } catch (err) {
    if (isPermissionDeniedError(err)) {
      throw err;
    }
    return await getDoc(userRef);
  }
}

async function runEnsureUserWorkspaceOnce(user: User): Promise<UserAccount> {
  const resolvedEmail = await resolveVerifiedUserEmailAsync(user);
  if (!isFirebaseUserVerified(user, resolvedEmail)) {
    throw new Error('Tài khoản chưa xác minh email.');
  }

  const path = `users/${user.uid}`;
  const userRef = doc(db, 'users', user.uid);
  const email = clampString(resolvedEmail.trim().toLowerCase(), 200);
  const displayName = clampString(user.displayName || email || 'Người dùng EduPlan', 120);
  const photoURL = clampString(user.photoURL || '', 500);
  const isBootstrappedSA = isSuperAdminEmail(email);

  let snap;
  try {
    snap = await getUserWorkspaceDoc(userRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }

  const pendingInvite = !isBootstrappedSA ? await findPendingRoleInvite(email) : null;

  if (!snap.exists()) {
    const role: UserRole = isBootstrappedSA
      ? 'super_admin'
      : pendingInvite
        ? pendingInvite.role
        : 'student';
    const permissions: UserPermissions = isBootstrappedSA
      ? { ...ALL_TRUE_PERMISSIONS }
      : pendingInvite
        ? pendingInvite.permissions
        : { ...STUDENT_PERMISSIONS };
    const claimedInviteId = !isBootstrappedSA && pendingInvite ? pendingInvite.id : '';

    try {
      await setDoc(userRef, {
        uid: user.uid,
        email,
        displayName,
        photoURL,
        role,
        permissions,
        claimedInviteId,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      const nowIso = new Date().toISOString();
      return {
        uid: user.uid,
        email,
        displayName,
        photoURL,
        role,
        permissions,
        claimedInviteId,
        createdAt: nowIso,
        updatedAt: nowIso,
      };
    } catch (error) {
      // Handle race condition where another tab/session created the workspace doc between get and set
      if (isPermissionDeniedError(error)) {
        try {
          const freshSnap = await getDocFromServer(userRef);
          if (freshSnap.exists()) {
            snap = freshSnap;
          } else {
            handleFirestoreError(error, OperationType.CREATE, path);
          }
        } catch {
          handleFirestoreError(error, OperationType.CREATE, path);
        }
      } else {
        handleFirestoreError(error, OperationType.CREATE, path);
      }
    }
  }

  const existingData = snap.data() as Record<string, unknown>;

  if (isLegacyWorkspaceDoc(existingData)) {
    const role: UserRole = isBootstrappedSA
      ? 'super_admin'
      : pendingInvite
        ? pendingInvite.role
        : 'student';
    const permissions: UserPermissions = isBootstrappedSA
      ? { ...ALL_TRUE_PERMISSIONS }
      : pendingInvite
        ? pendingInvite.permissions
        : { ...STUDENT_PERMISSIONS };
    const claimedInviteId = !isBootstrappedSA && pendingInvite ? pendingInvite.id : '';
    const preservedCreatedAt =
      existingData.createdAt instanceof Timestamp ? existingData.createdAt : serverTimestamp();

    try {
      // Full overwrite strips any stale pre-RBAC keys while preserving valid createdAt timestamp
      await setDoc(userRef, {
        uid: user.uid,
        email,
        displayName,
        photoURL,
        role,
        permissions,
        claimedInviteId,
        createdAt: preservedCreatedAt,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }

    return mapDocToUserAccount(
      {
        uid: user.uid,
        email,
        displayName,
        photoURL,
        role,
        permissions,
        claimedInviteId,
        createdAt: existingData.createdAt,
        updatedAt: new Date().toISOString(),
      },
      user.uid
    );
  }

  const currentAccount = mapDocToUserAccount(existingData, user.uid);

  // Ensure bootstrapped Super Admin always retains super_admin role + full permissions
  if (
    isBootstrappedSA &&
    (existingData.role !== 'super_admin' ||
      JSON.stringify(currentAccount.permissions) !== JSON.stringify(ALL_TRUE_PERMISSIONS))
  ) {
    try {
      await updateDoc(userRef, {
        displayName,
        photoURL,
        role: 'super_admin',
        permissions: { ...ALL_TRUE_PERMISSIONS },
        claimedInviteId: '',
        updatedAt: serverTimestamp(),
      });
      return {
        ...currentAccount,
        displayName,
        photoURL,
        role: 'super_admin',
        permissions: { ...ALL_TRUE_PERMISSIONS },
        claimedInviteId: '',
      };
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  }

  // If Super Admin created/updated a roleInvite for this user, claim it safely
  if (
    !isBootstrappedSA &&
    pendingInvite &&
    (currentAccount.claimedInviteId !== pendingInvite.id ||
      currentAccount.role !== pendingInvite.role ||
      JSON.stringify(currentAccount.permissions) !== JSON.stringify(pendingInvite.permissions))
  ) {
    try {
      await updateDoc(userRef, {
        displayName,
        photoURL,
        role: pendingInvite.role,
        permissions: pendingInvite.permissions,
        claimedInviteId: pendingInvite.id,
        updatedAt: serverTimestamp(),
      });
      return {
        ...currentAccount,
        displayName,
        photoURL,
        role: pendingInvite.role,
        permissions: pendingInvite.permissions,
        claimedInviteId: pendingInvite.id,
      };
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  }

  // Only update profile displayName/photoURL if actually changed
  if (currentAccount.displayName !== displayName || currentAccount.photoURL !== photoURL) {
    try {
      await updateDoc(userRef, {
        displayName,
        photoURL,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  }

  return {
    ...currentAccount,
    displayName,
    photoURL,
  };
}

export async function ensureUserWorkspace(user: User): Promise<UserAccount> {
  const existingFlight = workspaceInitInFlight.get(user.uid);
  if (existingFlight) return existingFlight;

  const task = (async (): Promise<UserAccount> => {
    try {
      return await runEnsureUserWorkspaceOnce(user);
    } catch (firstErr) {
      if (isPermissionDeniedError(firstErr)) {
        // Retry once after refreshing ID token in case Firestore hadn't received the fresh Auth JWT yet
        try {
          await user.getIdToken(true);
          return await runEnsureUserWorkspaceOnce(user);
        } catch (retryErr) {
          throw retryErr;
        }
      }
      throw firstErr;
    }
  })();

  workspaceInitInFlight.set(user.uid, task);
  try {
    return await task;
  } finally {
    workspaceInitInFlight.delete(user.uid);
  }
}

export function subscribeCurrentUserAccount(
  user: User,
  onAccount: (account: UserAccount) => void,
  onError: (error: unknown) => void
): () => void {
  let active = true;
  let unsubSnap: (() => void) | null = null;
  const path = `users/${user.uid}`;

  ensureUserWorkspace(user)
    .then((initialAccount) => {
      if (!active) return;
      onAccount(initialAccount);
      unsubSnap = onSnapshot(
        doc(db, 'users', user.uid),
        (snap) => {
          if (snap.exists()) {
            onAccount(mapDocToUserAccount(snap.data() as Record<string, unknown>, snap.id));
          }
        },
        (error) => {
          try {
            handleFirestoreError(error, OperationType.GET, path);
          } catch (wrapped) {
            onError(wrapped);
          }
        }
      );
    })
    .catch((err) => {
      if (active) onError(err);
    });

  return () => {
    active = false;
    if (unsubSnap) unsubSnap();
  };
}

// ============================================================================
// Super Admin: Users & Role Invites Management
// ============================================================================

export function subscribeAllUsers(
  onUsers: (users: UserAccount[]) => void,
  onError: (error: unknown) => void
): () => void {
  const path = 'users';
  return onSnapshot(
    collection(db, 'users'),
    (snap) => {
      const list = snap.docs
        .map((d) => mapDocToUserAccount(d.data() as Record<string, unknown>, d.id))
        .sort((a, b) => {
          const order: Record<UserRole, number> = {
            super_admin: 0,
            admin: 1,
            member: 2,
            student: 3,
          };
          if (order[a.role] !== order[b.role]) return order[a.role] - order[b.role];
          return a.displayName.localeCompare(b.displayName, 'vi');
        });
      onUsers(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped);
      }
    }
  );
}

export async function updateUserRoleAndPermissions(
  targetUid: string,
  role: UserRole,
  permissions: UserPermissions,
  targetEmail?: string,
  displayName?: string
): Promise<void> {
  if (role === 'super_admin') {
    throw new Error('Không thể gán vai trò Super Admin cho tài khoản khác. Tài khoản mặc định boconglam@gmail.com là Super Admin duy nhất.');
  }
  if (targetEmail && isSuperAdminEmail(targetEmail)) {
    throw new Error('Tài khoản boconglam@gmail.com là Super Admin mặc định, không thể chỉnh sửa.');
  }
  const safeUid = sanitizeFirestoreId(targetUid, 'user');
  const path = `users/${safeUid}`;
  const targetRef = doc(db, 'users', safeUid);

  if (!targetEmail) {
    try {
      const snap = await getDoc(targetRef);
      const existingData = snap.exists() ? (snap.data() as Record<string, unknown>) : null;
      const existingEmail = existingData ? String(existingData.email || '') : '';
      if (isSuperAdminEmail(existingEmail) || existingData?.role === 'super_admin') {
        throw new Error('Tài khoản boconglam@gmail.com là Super Admin mặc định, không thể chỉnh sửa.');
      }
    } catch (error) {
      if (error instanceof Error && error.message.includes('Super Admin mặc định')) {
        throw error;
      }
      handleFirestoreError(error, OperationType.GET, path);
    }
  }

  const cleanPerms = normalizePermissions(permissions, role);
  const updatePayload: Record<string, unknown> = {
    role,
    permissions: cleanPerms,
    claimedInviteId: '',
    updatedAt: serverTimestamp(),
  };
  if (typeof displayName === 'string' && displayName.trim()) {
    updatePayload.displayName = clampString(displayName.trim(), 120);
  }

  try {
    await updateDoc(targetRef, updatePayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function bulkUpdateUsersRoleAndPermissions(
  targets: { uid: string; email?: string; role?: UserRole }[],
  role: Exclude<UserRole, 'super_admin'>,
  permissions: UserPermissions
): Promise<{ updatedCount: number; skippedCount: number }> {
  const safeTargets = targets.filter(
    (t) =>
      Boolean(t.uid) &&
      !isSuperAdminEmail(t.email) &&
      t.role !== 'super_admin' &&
      t.uid !== auth.currentUser?.uid
  );
  const skippedCount = targets.length - safeTargets.length;
  if (safeTargets.length === 0) {
    return { updatedCount: 0, skippedCount };
  }

  const cleanPerms = normalizePermissions(permissions, role);
  const CHUNK_SIZE = 350;
  let updatedCount = 0;

  for (let i = 0; i < safeTargets.length; i += CHUNK_SIZE) {
    const chunk = safeTargets.slice(i, i + CHUNK_SIZE);
    const batch = writeBatch(db);
    for (const item of chunk) {
      const safeUid = sanitizeFirestoreId(item.uid, 'user');
      batch.update(doc(db, 'users', safeUid), {
        role,
        permissions: cleanPerms,
        claimedInviteId: '',
        updatedAt: serverTimestamp(),
      });
    }
    try {
      await batch.commit();
      updatedCount += chunk.length;
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, 'users');
    }
  }

  return { updatedCount, skippedCount };
}

export async function deleteUserAccount(
  targetUid: string,
  targetEmail?: string
): Promise<void> {
  if (targetEmail && isSuperAdminEmail(targetEmail)) {
    throw new Error('Tài khoản boconglam@gmail.com là Super Admin mặc định, không thể xóa.');
  }
  const safeUid = sanitizeFirestoreId(targetUid, 'user');
  if (auth.currentUser?.uid === safeUid) {
    throw new Error('Không thể tự xóa tài khoản Super Admin đang đăng nhập.');
  }

  const path = `users/${safeUid}`;
  const targetRef = doc(db, 'users', safeUid);

  try {
    const snap = await getDoc(targetRef);
    if (snap.exists()) {
      const data = snap.data() as Record<string, unknown>;
      const existingEmail = typeof data.email === 'string' ? data.email : '';
      if (isSuperAdminEmail(existingEmail) || data.role === 'super_admin') {
        throw new Error('Tài khoản boconglam@gmail.com là Super Admin mặc định, không thể xóa.');
      }
    }
  } catch (error) {
    if (error instanceof Error && error.message.includes('Super Admin mặc định')) {
      throw error;
    }
    handleFirestoreError(error, OperationType.GET, path);
  }

  try {
    await deleteDoc(targetRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function bulkDeleteUserAccounts(
  targets: { uid: string; email?: string; role?: UserRole }[]
): Promise<{ deletedCount: number; skippedCount: number }> {
  const safeTargets = targets.filter(
    (t) =>
      Boolean(t.uid) &&
      !isSuperAdminEmail(t.email) &&
      t.role !== 'super_admin' &&
      t.uid !== auth.currentUser?.uid
  );
  const skippedCount = targets.length - safeTargets.length;
  if (safeTargets.length === 0) {
    return { deletedCount: 0, skippedCount };
  }

  const CHUNK_SIZE = 350;
  let deletedCount = 0;

  for (let i = 0; i < safeTargets.length; i += CHUNK_SIZE) {
    const chunk = safeTargets.slice(i, i + CHUNK_SIZE);
    const batch = writeBatch(db);
    for (const item of chunk) {
      const safeUid = sanitizeFirestoreId(item.uid, 'user');
      batch.delete(doc(db, 'users', safeUid));
    }
    try {
      await batch.commit();
      deletedCount += chunk.length;
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, 'users');
    }
  }

  return { deletedCount, skippedCount };
}

export function subscribeRoleInvites(
  onInvites: (invites: RoleInvite[]) => void,
  onError: (error: unknown) => void
): () => void {
  const path = 'roleInvites';
  return onSnapshot(
    collection(db, 'roleInvites'),
    (snap) => {
      const list: RoleInvite[] = snap.docs.map((d) => {
        const data = d.data() as Record<string, unknown>;
        const role = (
          data.role === 'admin' || data.role === 'member' || data.role === 'student'
            ? data.role
            : 'member'
        ) as Exclude<UserRole, 'super_admin'>;
        return {
          id: d.id,
          email: typeof data.email === 'string' ? data.email : '',
          role,
          permissions: normalizePermissions(data.permissions, role),
          assignedBy: typeof data.assignedBy === 'string' ? data.assignedBy : '',
          createdAt: timestampToIso(data.createdAt, new Date().toISOString()),
          updatedAt: timestampToIso(data.updatedAt, new Date().toISOString()),
        };
      });
      onInvites(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped);
      }
    }
  );
}

export async function upsertRoleInvite(
  adminUid: string,
  email: string,
  role: Exclude<UserRole, 'super_admin'>,
  permissions: UserPermissions
): Promise<void> {
  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedEmail || !normalizedEmail.includes('@')) {
    throw new Error('Email không hợp lệ.');
  }
  if (isSuperAdminEmail(normalizedEmail)) {
    throw new Error('Tài khoản boconglam@gmail.com là Super Admin mặc định, không thể chỉnh sửa.');
  }
  const inviteId = buildInviteIdForEmail(normalizedEmail);
  const path = `roleInvites/${inviteId}`;
  const ref = doc(db, 'roleInvites', inviteId);
  const cleanPerms = normalizePermissions(permissions, role);

  let exists = false;
  try {
    const snap = await getDoc(ref);
    exists = snap.exists();
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }

  try {
    if (exists) {
      await updateDoc(ref, {
        role,
        permissions: cleanPerms,
        assignedBy: sanitizeFirestoreId(adminUid, 'admin'),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        id: inviteId,
        email: normalizedEmail,
        role,
        permissions: cleanPerms,
        assignedBy: sanitizeFirestoreId(adminUid, 'admin'),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, exists ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteRoleInvite(inviteId: string): Promise<void> {
  const safeId = sanitizeFirestoreId(inviteId, 'inv');
  const path = `roleInvites/${safeId}`;
  try {
    await deleteDoc(doc(db, 'roleInvites', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ============================================================================
// Cloud Lesson Plans (Owner Private + Shared Class Library)
// ============================================================================

export function subscribeCloudLessonPlans(
  user: User,
  onPlans: (plans: LessonPlan[]) => void,
  onError: (error: unknown) => void
): () => void {
  let active = true;
  let unsubscribeSnapshot: (() => void) | null = null;
  const colPath = `users/${user.uid}/lessonPlans`;

  ensureUserWorkspace(user)
    .then(() => {
      if (!active) return;
      const q = query(
        collection(db, 'users', user.uid, 'lessonPlans'),
        where('ownerId', '==', user.uid)
      );
      unsubscribeSnapshot = onSnapshot(
        q,
        (snapshot) => {
          const list = snapshot.docs.map((docSnap) =>
            mapCloudDocToLessonPlan(docSnap.data() as Record<string, unknown>, docSnap.id)
          );
          list.sort((a, b) => Date.parse(b.updatedAt || '') - Date.parse(a.updatedAt || ''));
          onPlans(list);
        },
        (error) => {
          try {
            handleFirestoreError(error, OperationType.LIST, colPath);
          } catch (wrappedError) {
            onError(wrappedError);
          }
        }
      );
    })
    .catch((err) => {
      if (active) onError(err);
    });

  return () => {
    active = false;
    if (unsubscribeSnapshot) unsubscribeSnapshot();
  };
}

export function subscribeSharedLessonPlans(
  onPlans: (plans: LessonPlan[]) => void,
  onError: (error: unknown) => void
): () => void {
  const colPath = 'sharedLessons';
  const q = query(collection(db, 'sharedLessons'), where('visibility', '==', 'class'));
  return onSnapshot(
    q,
    (snapshot) => {
      const list = snapshot.docs.map((docSnap) =>
        mapCloudDocToLessonPlan(docSnap.data() as Record<string, unknown>, docSnap.id)
      );
      list.sort((a, b) => Date.parse(b.updatedAt || '') - Date.parse(a.updatedAt || ''));
      onPlans(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, colPath);
      } catch (wrappedError) {
        onError(wrappedError);
      }
    }
  );
}

function buildLessonUpdateFields(
  sanitized: SanitizedLessonFields
): Record<string, FieldValue | string | number | boolean | LessonActivity[]> {
  return {
    shareId: sanitized.shareId,
    visibility: sanitized.visibility,
    clientUpdatedAt: sanitized.clientUpdatedAt,
    updatedAt: serverTimestamp(),
    educationLevel: sanitized.educationLevel,
    schoolName: sanitized.schoolName,
    departmentName: sanitized.departmentName,
    teacherName: sanitized.teacherName,
    subjectName: sanitized.subjectName,
    gradeLevel: sanitized.gradeLevel,
    lessonTitle: sanitized.lessonTitle,
    ppctPeriod: sanitized.ppctPeriod,
    executionWeek: sanitized.executionWeek,
    periodCount: sanitized.periodCount,
    layoutStyle: sanitized.layoutStyle,
    showDigitalAiComp: sanitized.showDigitalAiComp,
    showReflection: sanitized.showReflection,
    showSignatures: sanitized.showSignatures,
    objKnowledge: sanitized.objKnowledge,
    objGeneralComp: sanitized.objGeneralComp,
    objSpecificComp: sanitized.objSpecificComp,
    objDigitalAiComp: sanitized.objDigitalAiComp,
    objQualities: sanitized.objQualities,
    equipTeacher: sanitized.equipTeacher,
    equipStudent: sanitized.equipStudent,
    activities: sanitized.activities,
    reflectionNote: sanitized.reflectionNote,
    approverTitle: sanitized.approverTitle,
    approverName: sanitized.approverName,
    approvalDate: sanitized.approvalDate,
  };
}

const ALLOWED_LESSON_KEYS = new Set([
  'id',
  'ownerId',
  'shareId',
  'visibility',
  'clientCreatedAt',
  'clientUpdatedAt',
  'createdAt',
  'updatedAt',
  'educationLevel',
  'schoolName',
  'departmentName',
  'teacherName',
  'subjectName',
  'gradeLevel',
  'lessonTitle',
  'ppctPeriod',
  'executionWeek',
  'periodCount',
  'layoutStyle',
  'showDigitalAiComp',
  'showReflection',
  'showSignatures',
  'objKnowledge',
  'objGeneralComp',
  'objSpecificComp',
  'objDigitalAiComp',
  'objQualities',
  'equipTeacher',
  'equipStudent',
  'activities',
  'reflectionNote',
  'approverTitle',
  'approverName',
  'approvalDate',
]);

function buildChangedLessonUpdateFields(
  sanitized: SanitizedLessonFields,
  existingData: Record<string, unknown>
): Record<string, FieldValue | string | number | boolean | LessonActivity[]> {
  const full = buildLessonUpdateFields(sanitized);
  const patch: Record<string, FieldValue | string | number | boolean | LessonActivity[]> = {
    clientUpdatedAt: sanitized.clientUpdatedAt,
    updatedAt: serverTimestamp(),
  };

  for (const [key, nextVal] of Object.entries(full)) {
    if (key === 'updatedAt' || key === 'clientUpdatedAt') continue;
    if (!(key in existingData)) {
      patch[key] = nextVal;
      continue;
    }
    const prevVal = existingData[key];
    if (key === 'activities') {
      if (JSON.stringify(prevVal) !== JSON.stringify(nextVal)) {
        patch[key] = nextVal;
      }
    } else if (prevVal !== nextVal) {
      patch[key] = nextVal;
    }
  }

  return patch;
}

function isLegacyCloudLessonDoc(
  data: Record<string, unknown>,
  expectedId: string,
  expectedOwnerId: string | null,
  hasPendingWrites = false
): boolean {
  if (
    typeof data.id !== 'string' ||
    data.id !== expectedId ||
    typeof data.ownerId !== 'string' ||
    (expectedOwnerId !== null && data.ownerId !== expectedOwnerId) ||
    typeof data.visibility !== 'string' ||
    typeof data.shareId !== 'string' ||
    typeof data.clientCreatedAt !== 'string' ||
    data.clientCreatedAt.length > 64
  ) {
    return true;
  }
  if (!(data.createdAt instanceof Timestamp) && !(hasPendingWrites && data.createdAt == null)) {
    return true;
  }
  return Object.keys(data).some((k) => !ALLOWED_LESSON_KEYS.has(k));
}

async function runUpsertCloudLessonPlanOnce(
  user: User,
  plan: LessonPlan,
  publishToShared = true
): Promise<LessonPlan> {
  const resolvedEmail = await resolveVerifiedUserEmailAsync(user);
  if (!isFirebaseUserVerified(user, resolvedEmail)) {
    throw new Error('Vui lòng xác minh email tài khoản Google trước khi đồng bộ.');
  }
  await ensureUserWorkspace(user);

  const sanitized = sanitizeLessonForCloud(plan, user.uid, 'class');
  const docPath = `users/${user.uid}/lessonPlans/${sanitized.id}`;
  const docRef = doc(db, 'users', user.uid, 'lessonPlans', sanitized.id);

  let existingSnap;
  try {
    existingSnap = await getUserWorkspaceDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, docPath);
  }

  const existsInCloud = existingSnap.exists();
  const existingData = existsInCloud ? (existingSnap.data() as Record<string, unknown>) : null;
  const isLegacyPrivate = existingData
    ? isLegacyCloudLessonDoc(
        existingData,
        sanitized.id,
        user.uid,
        existingSnap.metadata.hasPendingWrites
      )
    : false;

  try {
    if (existsInCloud && existingData && !isLegacyPrivate) {
      await updateDoc(docRef, buildChangedLessonUpdateFields(sanitized, existingData));
    } else {
      const preservedCreatedAt =
        existingData?.createdAt instanceof Timestamp ? existingData.createdAt : serverTimestamp();
      await setDoc(docRef, {
        ...sanitized,
        createdAt: preservedCreatedAt,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(
      error,
      existsInCloud ? OperationType.UPDATE : OperationType.CREATE,
      docPath
    );
  }

  if (publishToShared) {
    const sharedPath = `sharedLessons/${sanitized.id}`;
    const sharedRef = doc(db, 'sharedLessons', sanitized.id);
    try {
      const sharedSnap = await getUserWorkspaceDoc(sharedRef);
      const sharedExists = sharedSnap.exists();
      const sharedData = sharedExists ? (sharedSnap.data() as Record<string, unknown>) : null;
      const isLegacyShared = sharedData
        ? isLegacyCloudLessonDoc(
            sharedData,
            sanitized.id,
            null,
            sharedSnap.metadata.hasPendingWrites
          )
        : false;

      if (sharedExists && sharedData && !isLegacyShared) {
        await updateDoc(sharedRef, buildChangedLessonUpdateFields(sanitized, sharedData));
      } else {
        const preservedSharedCreatedAt =
          sharedData?.createdAt instanceof Timestamp ? sharedData.createdAt : serverTimestamp();
        await setDoc(sharedRef, {
          ...sanitized,
          createdAt: preservedSharedCreatedAt,
          updatedAt: serverTimestamp(),
        });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, sharedPath);
    }
  }

  return {
    ...plan,
    id: sanitized.id,
    updatedAt: sanitized.clientUpdatedAt,
  };
}

export async function upsertCloudLessonPlan(
  user: User,
  plan: LessonPlan,
  _knownCloudIds?: Set<string>,
  publishToShared = true
): Promise<LessonPlan> {
  try {
    return await runUpsertCloudLessonPlanOnce(user, plan, publishToShared);
  } catch (firstErr) {
    if (isPermissionDeniedError(firstErr)) {
      try {
        await user.getIdToken(true);
        return await runUpsertCloudLessonPlanOnce(user, plan, publishToShared);
      } catch (retryErr) {
        throw retryErr;
      }
    }
    throw firstErr;
  }
}

export async function deleteCloudLessonPlan(user: User, planId: string): Promise<void> {
  const safeId = sanitizeFirestoreId(planId);
  const docPath = `users/${user.uid}/lessonPlans/${safeId}`;
  try {
    await deleteDoc(doc(db, 'users', user.uid, 'lessonPlans', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }

  const sharedPath = `sharedLessons/${safeId}`;
  try {
    await deleteDoc(doc(db, 'sharedLessons', safeId));
  } catch {
    // Shared copy may not exist
  }
}

export async function syncLocalPlansToCloud(
  user: User,
  localPlans: LessonPlan[],
  cloudPlans: LessonPlan[]
): Promise<{ uploadedCount: number }> {
  const cloudById = new Map(cloudPlans.map((p) => [sanitizeFirestoreId(p.id), p]));
  const knownCloudIds = new Set(cloudById.keys());
  let uploadedCount = 0;

  for (const localPlan of localPlans) {
    const safeId = sanitizeFirestoreId(localPlan.id);
    const cloudMatch = cloudById.get(safeId);
    const localTime = Date.parse(localPlan.updatedAt || '') || 0;
    const cloudTime = cloudMatch ? Date.parse(cloudMatch.updatedAt || '') || 0 : -1;

    if (!cloudMatch || localTime > cloudTime + 1500) {
      await upsertCloudLessonPlan(user, localPlan, knownCloudIds, true);
      knownCloudIds.add(safeId);
      uploadedCount++;
    }
  }

  return { uploadedCount };
}

// ============================================================================
// Classes Cloud Sync
// ============================================================================

export function subscribeCloudClasses(
  onClasses: (classes: SchoolClass[]) => void,
  onError: (error: unknown) => void
): () => void {
  const path = 'classes';
  const q = query(collection(db, 'classes'), where('visibility', '==', 'school'));
  return onSnapshot(
    q,
    (snap) => {
      const list: SchoolClass[] = snap.docs
        .map((d) => {
          const data = d.data() as Record<string, unknown>;
          const grade = VALID_GRADES.includes(data.grade as '10' | '11' | '12')
            ? (data.grade as '10' | '11' | '12')
            : '10';
          return {
            id: d.id,
            name: typeof data.name === 'string' ? data.name : d.id,
            grade,
            schoolYear: typeof data.schoolYear === 'string' ? data.schoolYear : '2025-2026',
            teacherName: typeof data.teacherName === 'string' ? data.teacherName : '',
            note: typeof data.note === 'string' ? data.note : '',
            createdBy: typeof data.createdBy === 'string' ? data.createdBy : '',
            createdAt: timestampToIso(data.createdAt, new Date().toISOString()),
            updatedAt: timestampToIso(data.updatedAt, new Date().toISOString()),
          };
        })
        .sort((a, b) => a.name.localeCompare(b.name, 'vi'));
      onClasses(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped);
      }
    }
  );
}

export async function upsertCloudClass(
  user: User,
  cls: Pick<SchoolClass, 'id' | 'name' | 'grade' | 'schoolYear' | 'teacherName' | 'note'>
): Promise<SchoolClass> {
  const safeId = sanitizeFirestoreId(cls.id, 'cls');
  const path = `classes/${safeId}`;
  const ref = doc(db, 'classes', safeId);
  const name = clampString(cls.name.trim(), 40);
  if (!name) throw new Error('Tên lớp không được để trống.');
  const grade = VALID_GRADES.includes(cls.grade) ? cls.grade : '10';
  const schoolYear = clampString(cls.schoolYear || '2025-2026', 32);
  const teacherName = clampString(cls.teacherName || user.displayName || '', 120);
  const note = clampString(cls.note || '', 500);

  let exists = false;
  try {
    const snap = await getDoc(ref);
    exists = snap.exists();
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }

  try {
    if (exists) {
      await updateDoc(ref, {
        name,
        grade,
        schoolYear,
        teacherName,
        note,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        id: safeId,
        name,
        grade,
        schoolYear,
        teacherName,
        note,
        visibility: 'school',
        createdBy: sanitizeFirestoreId(user.uid, 'user'),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, exists ? OperationType.UPDATE : OperationType.CREATE, path);
  }

  const nowIso = new Date().toISOString();
  return {
    id: safeId,
    name,
    grade,
    schoolYear,
    teacherName,
    note,
    createdBy: user.uid,
    createdAt: nowIso,
    updatedAt: nowIso,
  };
}

export async function deleteCloudClass(classId: string): Promise<void> {
  const safeId = sanitizeFirestoreId(classId, 'cls');
  const path = `classes/${safeId}`;
  try {
    await deleteDoc(doc(db, 'classes', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ============================================================================
// Students Cloud Sync (Individual + Bulk Operations)
// ============================================================================

function sanitizeStudentFields(stu: StudentProfile) {
  const safeId = sanitizeFirestoreId(stu.id, 'stu');
  return {
    id: safeId,
    fullName: clampString(stu.fullName.trim(), 120) || 'Học sinh',
    className: clampString(stu.className.trim(), 40) || '10A1',
    gender: VALID_GENDERS.includes(stu.gender) ? stu.gender : ('Nam' as const),
    heightCm: clampNumber(stu.heightCm, 100, 230, 165),
    dominantHand: VALID_HANDS.includes(stu.dominantHand)
      ? stu.dominantHand
      : ('Tay phải' as const),
    fitnessTier: VALID_TIERS.includes(stu.fitnessTier)
      ? stu.fitnessTier
      : ('Trung bình' as const),
    skills: {
      footwork: clampNumber(stu.skills?.footwork, 1, 5, 3),
      dribbling: clampNumber(stu.skills?.dribbling, 1, 5, 3),
      chestPass: clampNumber(stu.skills?.chestPass, 1, 5, 3),
      setShot: clampNumber(stu.skills?.setShot, 1, 5, 3),
      layup: clampNumber(stu.skills?.layup, 1, 5, 3),
    },
    shotAccuracyPct: clampNumber(stu.shotAccuracyPct, 0, 100, 45),
    commonErrors: clampString(stu.commonErrors, 1000),
    teacherGoal: clampString(stu.teacherGoal, 1000),
    customNotes: clampString(stu.customNotes, 1000),
  };
}

export function subscribeCloudStudents(
  onStudents: (students: StudentProfile[]) => void,
  onError: (error: unknown) => void
): () => void {
  const path = 'students';
  const q = query(collection(db, 'students'), where('visibility', '==', 'school'));
  return onSnapshot(
    q,
    (snap) => {
      const list: StudentProfile[] = snap.docs
        .map((d) => {
          const data = d.data() as Record<string, unknown>;
          const skillsObj = (data.skills && typeof data.skills === 'object'
            ? data.skills
            : {}) as Record<string, unknown>;
          return {
            id: d.id,
            fullName: typeof data.fullName === 'string' ? data.fullName : 'Học sinh',
            className: typeof data.className === 'string' ? data.className : '10A1',
            gender: VALID_GENDERS.includes(data.gender as 'Nam' | 'Nữ')
              ? (data.gender as 'Nam' | 'Nữ')
              : 'Nam',
            heightCm: clampNumber(data.heightCm, 100, 230, 165),
            dominantHand: VALID_HANDS.includes(data.dominantHand as 'Tay phải' | 'Tay trái')
              ? (data.dominantHand as 'Tay phải' | 'Tay trái')
              : 'Tay phải',
            fitnessTier: VALID_TIERS.includes(data.fitnessTier as StudentProfile['fitnessTier'])
              ? (data.fitnessTier as StudentProfile['fitnessTier'])
              : 'Trung bình',
            skills: {
              footwork: clampNumber(skillsObj.footwork, 1, 5, 3),
              dribbling: clampNumber(skillsObj.dribbling, 1, 5, 3),
              chestPass: clampNumber(skillsObj.chestPass, 1, 5, 3),
              setShot: clampNumber(skillsObj.setShot, 1, 5, 3),
              layup: clampNumber(skillsObj.layup, 1, 5, 3),
            },
            shotAccuracyPct: clampNumber(data.shotAccuracyPct, 0, 100, 45),
            commonErrors: typeof data.commonErrors === 'string' ? data.commonErrors : '',
            teacherGoal: typeof data.teacherGoal === 'string' ? data.teacherGoal : '',
            customNotes: typeof data.customNotes === 'string' ? data.customNotes : '',
          };
        })
        .sort((a, b) => {
          const clsCmp = a.className.localeCompare(b.className, 'vi');
          if (clsCmp !== 0) return clsCmp;
          return a.fullName.localeCompare(b.fullName, 'vi');
        });
      onStudents(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped);
      }
    }
  );
}

export async function upsertCloudStudent(user: User, stu: StudentProfile): Promise<StudentProfile> {
  const s = sanitizeStudentFields(stu);
  const path = `students/${s.id}`;
  const ref = doc(db, 'students', s.id);

  let exists = false;
  try {
    const snap = await getDoc(ref);
    exists = snap.exists();
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }

  try {
    if (exists) {
      await updateDoc(ref, {
        fullName: s.fullName,
        className: s.className,
        gender: s.gender,
        heightCm: s.heightCm,
        dominantHand: s.dominantHand,
        fitnessTier: s.fitnessTier,
        skills: s.skills,
        shotAccuracyPct: s.shotAccuracyPct,
        commonErrors: s.commonErrors,
        teacherGoal: s.teacherGoal,
        customNotes: s.customNotes,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        ...s,
        visibility: 'school',
        createdBy: sanitizeFirestoreId(user.uid, 'user'),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, exists ? OperationType.UPDATE : OperationType.CREATE, path);
  }

  return { ...stu, ...s };
}

export async function bulkUpsertCloudStudents(
  user: User,
  studentsList: StudentProfile[],
  existingIds: Set<string>
): Promise<StudentProfile[]> {
  const sanitized = studentsList.map((stu) => sanitizeStudentFields(stu));
  const chunkSize = 400;
  for (let i = 0; i < sanitized.length; i += chunkSize) {
    const chunk = sanitized.slice(i, i + chunkSize);
    const batch = writeBatch(db);
    for (const s of chunk) {
      const ref = doc(db, 'students', s.id);
      if (existingIds.has(s.id)) {
        batch.update(ref, {
          fullName: s.fullName,
          className: s.className,
          gender: s.gender,
          heightCm: s.heightCm,
          dominantHand: s.dominantHand,
          fitnessTier: s.fitnessTier,
          skills: s.skills,
          shotAccuracyPct: s.shotAccuracyPct,
          commonErrors: s.commonErrors,
          teacherGoal: s.teacherGoal,
          customNotes: s.customNotes,
          updatedAt: serverTimestamp(),
        });
      } else {
        batch.set(ref, {
          ...s,
          visibility: 'school',
          createdBy: sanitizeFirestoreId(user.uid, 'user'),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    }
    try {
      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'students');
    }
  }
  return sanitized;
}

export async function deleteCloudStudent(studentId: string): Promise<void> {
  const safeId = sanitizeFirestoreId(studentId, 'stu');
  const path = `students/${safeId}`;
  try {
    await deleteDoc(doc(db, 'students', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function bulkDeleteCloudStudents(studentIds: string[]): Promise<void> {
  const chunkSize = 400;
  for (let i = 0; i < studentIds.length; i += chunkSize) {
    const chunk = studentIds.slice(i, i + chunkSize);
    const batch = writeBatch(db);
    for (const rawId of chunk) {
      const safeId = sanitizeFirestoreId(rawId, 'stu');
      batch.delete(doc(db, 'students', safeId));
    }
    try {
      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, 'students');
    }
  }
}

// ============================================================================
// Technique Video Links Cloud Sync
// ============================================================================

export function subscribeCloudTechniqueLinks(
  onMap: (linksMap: Record<string, TechniqueVideoLink[]>) => void,
  onError: (error: unknown) => void
): () => void {
  const path = 'techniqueLinks';
  const q = query(collection(db, 'techniqueLinks'), where('visibility', '==', 'public'));
  return onSnapshot(
    q,
    (snap) => {
      const map: Record<string, TechniqueVideoLink[]> = {};
      snap.docs.forEach((d) => {
        const data = d.data() as Record<string, unknown>;
        const rawLinks = Array.isArray(data.links) ? data.links : [];
        const cleaned: TechniqueVideoLink[] = rawLinks
          .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
          .map((item, idx) => ({
            id: sanitizeFirestoreId(String(item.id || `vid_${idx}`), 'vid'),
            title: clampString(item.title, 200) || `Video ${idx + 1}`,
            url: clampString(item.url, 1000),
            addedAt: clampString(item.addedAt, 64),
          }))
          .filter((item) => item.url.length >= 4);
        if (cleaned.length > 0) {
          map[d.id] = cleaned;
        }
      });
      onMap(map);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped);
      }
    }
  );
}

export async function saveCloudTechniqueLinks(
  user: User,
  techId: string,
  links: TechniqueVideoLink[]
): Promise<void> {
  const safeTechId = sanitizeFirestoreId(techId, 'tech');
  const path = `techniqueLinks/${safeTechId}`;
  const ref = doc(db, 'techniqueLinks', safeTechId);

  const sanitizedLinks = links
    .slice(0, 30)
    .map((l, idx) => ({
      id: sanitizeFirestoreId(l.id || `vid_${Date.now()}_${idx}`, 'vid'),
      title: clampString((l.title || '').trim() || `Bài tập ${idx + 1}`, 200),
      url: clampString((l.url || '').trim(), 1000),
      addedAt: clampString(l.addedAt || new Date().toISOString(), 64),
    }))
    .filter((l) => l.url.length >= 4);

  let exists = false;
  try {
    const snap = await getDoc(ref);
    exists = snap.exists();
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }

  try {
    if (exists) {
      await updateDoc(ref, {
        links: sanitizedLinks,
        updatedBy: sanitizeFirestoreId(user.uid, 'user'),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        techId: safeTechId,
        links: sanitizedLinks,
        visibility: 'public',
        updatedBy: sanitizeFirestoreId(user.uid, 'user'),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, exists ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

// ============================================================================
// Forum Posts Cloud Sync (Teachers & Students Q&A)
// ============================================================================

export function subscribeCloudForumPosts(
  onPosts: (posts: ForumPost[]) => void,
  onError: (error: unknown) => void
): () => void {
  const path = 'forumPosts';
  const q = query(collection(db, 'forumPosts'), where('visibility', '==', 'community'));
  return onSnapshot(
    q,
    (snap) => {
      const list: ForumPost[] = snap.docs
        .map((d) => {
          const data = d.data() as Record<string, unknown>;
          const fallbackIso = new Date().toISOString();
          const rawComments = Array.isArray(data.comments) ? data.comments : [];
          const comments: ForumComment[] = rawComments
            .filter((c): c is Record<string, unknown> => Boolean(c && typeof c === 'object'))
            .map((c, idx) => ({
              id: sanitizeFirestoreId(String(c.id || `cmt_${idx}`), 'cmt'),
              authorName: clampString(c.authorName, 120) || 'Thành viên',
              authorSchool: clampString(c.authorSchool, 160),
              content: clampString(c.content, 2000),
              createdAt: clampString(c.createdAt, 64, fallbackIso),
            }));
          const category = VALID_FORUM_CATS.includes(data.category as ForumPost['category'])
            ? (data.category as ForumPost['category'])
            : 'Hỏi đáp học sinh';
          const authorRole = VALID_ROLES.includes(data.authorRole as UserRole)
            ? (data.authorRole as UserRole)
            : 'student';
          return {
            id: d.id,
            title: clampString(data.title, 240),
            category,
            authorId: typeof data.authorId === 'string' ? data.authorId : undefined,
            authorName: clampString(data.authorName, 120),
            authorRole,
            authorSchool: clampString(data.authorSchool, 160),
            content: clampString(data.content, 6000),
            attachedPlanId:
              typeof data.attachedPlanId === 'string' && data.attachedPlanId
                ? data.attachedPlanId
                : undefined,
            attachedPlanTitle:
              typeof data.attachedPlanTitle === 'string' && data.attachedPlanTitle
                ? data.attachedPlanTitle
                : undefined,
            attachedShareId:
              typeof data.attachedShareId === 'string' && data.attachedShareId
                ? data.attachedShareId
                : undefined,
            likes: clampNumber(data.likes, 0, 100000, 0),
            createdAt:
              typeof data.clientCreatedAt === 'string' && data.clientCreatedAt
                ? data.clientCreatedAt
                : timestampToIso(data.createdAt, fallbackIso),
            comments,
          };
        })
        .sort((a, b) => (Date.parse(b.createdAt) || 0) - (Date.parse(a.createdAt) || 0));
      onPosts(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped);
      }
    }
  );
}

export async function createCloudForumPost(
  user: User,
  account: UserAccount | null,
  post: {
    title: string;
    category: ForumPost['category'];
    authorName: string;
    authorSchool: string;
    content: string;
    attachedPlanId?: string;
    attachedPlanTitle?: string;
    attachedShareId?: string;
  }
): Promise<ForumPost> {
  const postId = sanitizeFirestoreId(`post_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`, 'post');
  const path = `forumPosts/${postId}`;
  const nowIso = new Date().toISOString();
  const category = VALID_FORUM_CATS.includes(post.category) ? post.category : 'Hỏi đáp học sinh';
  const authorRole: UserRole = account?.role || 'student';

  const payload = {
    id: postId,
    title: clampString(post.title.trim(), 240),
    category,
    authorId: sanitizeFirestoreId(user.uid, 'user'),
    authorName: clampString(post.authorName.trim() || user.displayName || 'Thành viên', 120),
    authorRole,
    authorSchool: clampString(post.authorSchool.trim(), 160),
    content: clampString(post.content.trim(), 6000),
    attachedPlanId: clampString(post.attachedPlanId || '', 128),
    attachedPlanTitle: clampString(post.attachedPlanTitle || '', 300),
    attachedShareId: clampString(post.attachedShareId || '', 128),
    likes: 0,
    comments: [] as ForumComment[],
    visibility: 'community',
    clientCreatedAt: nowIso,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'forumPosts', postId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }

  return {
    id: postId,
    title: payload.title,
    category,
    authorId: payload.authorId,
    authorName: payload.authorName,
    authorRole,
    authorSchool: payload.authorSchool,
    content: payload.content,
    attachedPlanId: payload.attachedPlanId || undefined,
    attachedPlanTitle: payload.attachedPlanTitle || undefined,
    attachedShareId: payload.attachedShareId || undefined,
    likes: 0,
    createdAt: nowIso,
    comments: [],
  };
}

export async function likeCloudForumPost(postId: string, currentLikes: number): Promise<void> {
  const safeId = sanitizeFirestoreId(postId, 'post');
  const path = `forumPosts/${safeId}`;
  try {
    await updateDoc(doc(db, 'forumPosts', safeId), {
      likes: clampNumber(currentLikes + 1, 0, 100000, 1),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function addCloudForumComment(
  postId: string,
  existingComments: ForumComment[],
  payload: { authorName: string; authorSchool: string; content: string }
): Promise<void> {
  const safeId = sanitizeFirestoreId(postId, 'post');
  const path = `forumPosts/${safeId}`;
  const newComment: ForumComment = {
    id: sanitizeFirestoreId(`cmt_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`, 'cmt'),
    authorName: clampString(payload.authorName.trim() || 'Thành viên', 120),
    authorSchool: clampString(payload.authorSchool.trim(), 160),
    content: clampString(payload.content.trim(), 2000),
    createdAt: new Date().toISOString(),
  };

  const nextComments = [...existingComments.slice(0, 99), newComment];
  try {
    await updateDoc(doc(db, 'forumPosts', safeId), {
      comments: nextComments,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
