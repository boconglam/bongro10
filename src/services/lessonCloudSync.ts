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
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import { EducationLevel, LayoutStyle, LessonActivity, LessonPlan } from '../types';

const VALID_EDU_LEVELS: EducationLevel[] = ['thpt', 'thcs', 'tieu_hoc', 'tuy_chinh'];
const VALID_LAYOUTS: LayoutStyle[] = ['steps_table', 'gv_hs_table', 'linear'];

export function sanitizeFirestoreId(rawId: string, fallbackPrefix = 'plan'): string {
  const cleaned = (rawId || '')
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .slice(0, 128);
  if (cleaned.length >= 1) return cleaned;
  return `${fallbackPrefix}_${Date.now()}`;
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

function sanitizeLessonForCloud(plan: LessonPlan, ownerId: string): SanitizedLessonFields {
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

export function subscribeCloudAuth(onUser: (user: User | null) => void): () => void {
  return onAuthStateChanged(auth, onUser);
}

export async function signInForCloudSync(): Promise<User> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const result = await signInWithPopup(auth, provider);
  if (!result.user.emailVerified) {
    throw new Error('Tài khoản Google chưa xác minh email, không thể bật đồng bộ đám mây.');
  }
  await ensureUserWorkspace(result.user);
  return result.user;
}

export async function signOutCloud(): Promise<void> {
  await auth.signOut();
}

export async function ensureUserWorkspace(user: User): Promise<void> {
  if (!user.emailVerified) {
    throw new Error('Tài khoản chưa xác minh email.');
  }
  const path = `users/${user.uid}`;
  const userRef = doc(db, 'users', user.uid);
  const email = clampString(user.email || '', 200);
  const displayName = clampString(user.displayName || 'Giáo viên GDTC', 120);

  try {
    const snap = await getDoc(userRef);
    if (!snap.exists()) {
      await setDoc(userRef, {
        uid: user.uid,
        email,
        displayName,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      const existingData = snap.data();
      if (existingData.email !== email || existingData.displayName !== displayName) {
        await updateDoc(userRef, {
          email,
          displayName,
          updatedAt: serverTimestamp(),
        });
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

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
    if (unsubscribeSnapshot) {
      unsubscribeSnapshot();
    }
  };
}

function buildUpdateFields(
  sanitized: SanitizedLessonFields
): Record<string, FieldValue | string | number | boolean | LessonActivity[]> {
  return {
    shareId: sanitized.shareId,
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

export async function upsertCloudLessonPlan(
  user: User,
  plan: LessonPlan,
  knownCloudIds?: Set<string>
): Promise<LessonPlan> {
  if (!user.emailVerified) {
    throw new Error('Vui lòng xác minh email tài khoản Google trước khi đồng bộ.');
  }
  await ensureUserWorkspace(user);

  const sanitized = sanitizeLessonForCloud(plan, user.uid);
  const docPath = `users/${user.uid}/lessonPlans/${sanitized.id}`;
  const docRef = doc(db, 'users', user.uid, 'lessonPlans', sanitized.id);

  let existsInCloud = knownCloudIds?.has(sanitized.id) ?? false;
  if (!existsInCloud) {
    try {
      const existingSnap = await getDoc(docRef);
      existsInCloud = existingSnap.exists();
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, docPath);
    }
  }

  try {
    if (existsInCloud) {
      await updateDoc(docRef, buildUpdateFields(sanitized));
    } else {
      await setDoc(docRef, {
        ...sanitized,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return {
      ...plan,
      id: sanitized.id,
      updatedAt: sanitized.clientUpdatedAt,
    };
  } catch (error) {
    handleFirestoreError(
      error,
      existsInCloud ? OperationType.UPDATE : OperationType.CREATE,
      docPath
    );
  }
}

export async function deleteCloudLessonPlan(user: User, planId: string): Promise<void> {
  const safeId = sanitizeFirestoreId(planId);
  const docPath = `users/${user.uid}/lessonPlans/${safeId}`;
  const docRef = doc(db, 'users', user.uid, 'lessonPlans', safeId);

  try {
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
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
      await upsertCloudLessonPlan(user, localPlan, knownCloudIds);
      knownCloudIds.add(safeId);
      uploadedCount++;
    }
  }

  return { uploadedCount };
}
