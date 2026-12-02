import {
  EvaluationRecord,
  EvaluationRubric,
  ForumPost,
  LessonPlan,
  StudentProfile,
  TechniqueVideoLink,
  WeeklyProgressEntry,
} from '../types';

export interface AppBackupData {
  plans: LessonPlan[];
  rubrics: EvaluationRubric[];
  evaluations: EvaluationRecord[];
  weeklyProgress: WeeklyProgressEntry[];
  students: StudentProfile[];
  forumPosts: ForumPost[];
  customVideos: Record<string, string>;
  techniqueLinks?: Record<string, TechniqueVideoLink[]>;
}

export interface FullBackupEnvelope {
  format: 'eduplan-5512-backup';
  version: number;
  exportedAt: string;
  data: AppBackupData;
}

export type ParsedComputerBackup =
  | {
      kind: 'single-lesson';
      fileName: string;
      plan: LessonPlan;
    }
  | {
      kind: 'full-backup';
      fileName: string;
      exportedAt?: string;
      payload: FullBackupEnvelope | AppBackupData;
      counts: {
        plans: number;
        rubrics: number;
        evaluations: number;
        weeklyProgress: number;
        students: number;
        forumPosts: number;
      };
    };

const LOCAL_SNAPSHOT_KEY = 'eduplan5512_safety_snapshot_v1';

function sanitizeFileSegment(text: string): string {
  return (text || 'Giao_an_5512')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 75);
}

function triggerJsonDownload(data: unknown, fileName: string): void {
  const jsonText = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonText], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function downloadSingleLessonJson(plan: LessonPlan): string {
  const ppctPrefix = plan.ppctPeriod ? `Tiet_${String(plan.ppctPeriod).padStart(2, '0')}_` : '';
  const fileName = `${ppctPrefix}${sanitizeFileSegment(plan.lessonTitle)}.eduplan.json`;
  triggerJsonDownload(plan, fileName);
  return fileName;
}

export function downloadFullBackupJson(backup: FullBackupEnvelope): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}_${pad(
    now.getHours()
  )}-${pad(now.getMinutes())}`;
  const fileName = `EduPlan5512_SaoLuu_${stamp}.json`;
  triggerJsonDownload(backup, fileName);
  return fileName;
}

export async function inspectBackupFile(file: File): Promise<ParsedComputerBackup> {
  const text = await file.text();
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error('Tệp không phải định dạng JSON hợp lệ.');
  }

  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Nội dung tệp sao lưu không hợp lệ.');
  }

  const obj = parsed as Record<string, unknown>;

  // Case 1: Single lesson plan (.eduplan.json)
  if (
    typeof obj.lessonTitle === 'string' &&
    Array.isArray(obj.activities) &&
    typeof obj.subjectName === 'string'
  ) {
    return {
      kind: 'single-lesson',
      fileName: file.name,
      plan: obj as unknown as LessonPlan,
    };
  }

  // Case 2: Full backup envelope or raw AppDatabase
  const dataObj = (
    obj.data && typeof obj.data === 'object' ? obj.data : obj
  ) as Partial<AppBackupData>;

  const hasAnyCollection =
    Array.isArray(dataObj.plans) ||
    Array.isArray(dataObj.rubrics) ||
    Array.isArray(dataObj.evaluations) ||
    Array.isArray(dataObj.weeklyProgress) ||
    Array.isArray(dataObj.students) ||
    Array.isArray(dataObj.forumPosts) ||
    (dataObj.techniqueLinks && typeof dataObj.techniqueLinks === 'object');

  if (!hasAnyCollection) {
    throw new Error(
      'Không tìm thấy dữ liệu giáo án hoặc sao lưu EduPlan 5512 hợp lệ trong tệp này.'
    );
  }

  return {
    kind: 'full-backup',
    fileName: file.name,
    exportedAt: typeof obj.exportedAt === 'string' ? obj.exportedAt : undefined,
    payload: parsed as FullBackupEnvelope | AppBackupData,
    counts: {
      plans: Array.isArray(dataObj.plans) ? dataObj.plans.length : 0,
      rubrics: Array.isArray(dataObj.rubrics) ? dataObj.rubrics.length : 0,
      evaluations: Array.isArray(dataObj.evaluations) ? dataObj.evaluations.length : 0,
      weeklyProgress: Array.isArray(dataObj.weeklyProgress) ? dataObj.weeklyProgress.length : 0,
      students: Array.isArray(dataObj.students) ? dataObj.students.length : 0,
      forumPosts: Array.isArray(dataObj.forumPosts) ? dataObj.forumPosts.length : 0,
    },
  };
}

export function saveLocalSafetySnapshot(data: AppBackupData): void {
  try {
    const snapshot: FullBackupEnvelope = {
      format: 'eduplan-5512-backup',
      version: 1,
      exportedAt: new Date().toISOString(),
      data,
    };
    localStorage.setItem(LOCAL_SNAPSHOT_KEY, JSON.stringify(snapshot));
  } catch {
    // Ignore quota errors cleanly
  }
}

export function loadLocalSafetySnapshot(): FullBackupEnvelope | null {
  try {
    const raw = localStorage.getItem(LOCAL_SNAPSHOT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as FullBackupEnvelope;
    if (!parsed?.data || !Array.isArray(parsed.data.plans)) return null;
    return parsed;
  } catch {
    return null;
  }
}
