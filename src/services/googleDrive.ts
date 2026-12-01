import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';
import { LessonPlan } from '../types';
import { buildLessonPlanDocxBlob } from '../utils/docxExport';

export const SCOPES = ['https://www.googleapis.com/auth/drive.file'];

export const DRIVE_REPO_FOLDER_NAME = 'Kho bài giảng EduPlan 5512';
const DRIVE_FILES_API = 'https://www.googleapis.com/drive/v3/files';
const DRIVE_UPLOAD_API = 'https://www.googleapis.com/upload/drive/v3/files';

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

const provider = new GoogleAuthProvider();
SCOPES.forEach((scope) => provider.addScope(scope));

let isSigningIn = false;
// Store access token strictly in memory (never localStorage/sessionStorage).
let cachedAccessToken: string | null = null;

export class DriveAuthExpiredError extends Error {
  constructor(message = 'Phiên kết nối Google Drive đã hết hạn. Vui lòng đăng nhập lại.') {
    super(message);
    this.name = 'DriveAuthExpiredError';
  }
}

export interface DriveFolderInfo {
  id: string;
  name: string;
  webViewLink?: string;
}

export interface DriveLessonFile {
  id: string;
  name: string;
  mimeType: string;
  modifiedTime?: string;
  size?: string;
  webViewLink?: string;
  appProperties?: {
    eduplanId?: string;
    lessonTitle?: string;
    subjectName?: string;
    gradeLevel?: string;
    teacherName?: string;
    ppctPeriod?: string;
    executionWeek?: string;
    fileKind?: 'json' | 'docx';
  };
}

export const initAuth = (
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: (user: User | null) => void
) => {
  return onAuthStateChanged(auth, (user: User | null) => {
    if (user) {
      if (cachedAccessToken) {
        onAuthSuccess?.(user, cachedAccessToken);
      } else if (!isSigningIn) {
        cachedAccessToken = null;
        onAuthFailure?.(user);
      }
    } else {
      cachedAccessToken = null;
      onAuthFailure?.(null);
    }
  });
};

export const googleSignIn = async (): Promise<{ user: User; accessToken: string }> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Không thể lấy quyền truy cập Google Drive từ phiên đăng nhập.');
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } finally {
    isSigningIn = false;
  }
};

export const getAccessToken = async (): Promise<string | null> => {
  return cachedAccessToken;
};

export const clearCachedToken = () => {
  cachedAccessToken = null;
};

export const logout = async () => {
  await auth.signOut();
  cachedAccessToken = null;
};

async function driveFetch(url: string, accessToken: string, init: RequestInit = {}): Promise<Response> {
  const headers = new Headers(init.headers || {});
  headers.set('Authorization', `Bearer ${accessToken}`);
  const res = await fetch(url, { ...init, headers });
  if (res.status === 401) {
    cachedAccessToken = null;
    throw new DriveAuthExpiredError();
  }
  return res;
}

async function parseDriveError(res: Response, fallback: string): Promise<string> {
  try {
    const data = await res.json();
    return data?.error?.message || fallback;
  } catch {
    return fallback;
  }
}

export async function ensureDriveRepoFolder(accessToken: string): Promise<DriveFolderInfo> {
  const escaped = DRIVE_REPO_FOLDER_NAME.replace(/'/g, "\\'");
  const q = `name = '${escaped}' and mimeType = 'application/vnd.google-apps.folder' and trashed = false`;
  const listUrl = `${DRIVE_FILES_API}?q=${encodeURIComponent(q)}&fields=${encodeURIComponent(
    'files(id,name,webViewLink)'
  )}&spaces=drive`;

  const listRes = await driveFetch(listUrl, accessToken);
  if (!listRes.ok) {
    throw new Error(await parseDriveError(listRes, 'Không thể truy cập thư mục Google Drive.'));
  }
  const listJson = await listRes.json();
  if (Array.isArray(listJson.files) && listJson.files.length > 0) {
    return listJson.files[0] as DriveFolderInfo;
  }

  const createRes = await driveFetch(
    `${DRIVE_FILES_API}?fields=${encodeURIComponent('id,name,webViewLink')}`,
    accessToken,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: DRIVE_REPO_FOLDER_NAME,
        mimeType: 'application/vnd.google-apps.folder',
      }),
    }
  );
  if (!createRes.ok) {
    throw new Error(await parseDriveError(createRes, 'Không thể tạo thư mục kho bài giảng trên Drive.'));
  }
  return (await createRes.json()) as DriveFolderInfo;
}

export async function listDriveLessons(
  accessToken: string,
  folderId: string
): Promise<DriveLessonFile[]> {
  const q = `'${folderId}' in parents and trashed = false`;
  const fields =
    'files(id,name,mimeType,modifiedTime,size,webViewLink,appProperties)';
  const url = `${DRIVE_FILES_API}?q=${encodeURIComponent(q)}&orderBy=${encodeURIComponent(
    'modifiedTime desc'
  )}&pageSize=100&fields=${encodeURIComponent(fields)}`;

  const res = await driveFetch(url, accessToken);
  if (!res.ok) {
    throw new Error(await parseDriveError(res, 'Không thể tải danh sách bài giảng từ Google Drive.'));
  }
  const data = await res.json();
  return Array.isArray(data.files) ? (data.files as DriveLessonFile[]) : [];
}

function buildLessonDriveFileName(plan: LessonPlan): string {
  const ppctPrefix = plan.ppctPeriod ? `Tiet_${String(plan.ppctPeriod).padStart(2, '0')}_` : '';
  const cleanTitle = (plan.lessonTitle || 'Giao_an_5512')
    .replace(/[\\/:*?"<>|]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 70);
  return `${ppctPrefix}${cleanTitle}.eduplan.json`;
}

async function uploadMultipartToDrive(
  accessToken: string,
  metadata: Record<string, unknown>,
  contentBlob: Blob,
  contentType: string,
  existingFileId?: string
): Promise<DriveLessonFile> {
  const boundary = `eduplan_boundary_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const delimiter = `--${boundary}\r\n`;
  const closeDelimiter = `\r\n--${boundary}--`;

  const metadataPart =
    `${delimiter}Content-Type: application/json; charset=UTF-8\r\n\r\n` +
    `${JSON.stringify(metadata)}\r\n`;
  const mediaHeader = `${delimiter}Content-Type: ${contentType}\r\n\r\n`;

  const multipartBody = new Blob([metadataPart, mediaHeader, contentBlob, closeDelimiter], {
    type: `multipart/related; boundary=${boundary}`,
  });

  const fields = 'id,name,mimeType,modifiedTime,size,webViewLink,appProperties';
  const url = existingFileId
    ? `${DRIVE_UPLOAD_API}/${encodeURIComponent(existingFileId)}?uploadType=multipart&fields=${encodeURIComponent(fields)}`
    : `${DRIVE_UPLOAD_API}?uploadType=multipart&fields=${encodeURIComponent(fields)}`;

  const res = await driveFetch(url, accessToken, {
    method: existingFileId ? 'PATCH' : 'POST',
    headers: {
      'Content-Type': `multipart/related; boundary=${boundary}`,
    },
    body: multipartBody,
  });

  if (!res.ok) {
    throw new Error(await parseDriveError(res, 'Không thể lưu tệp bài giảng lên Google Drive.'));
  }
  return (await res.json()) as DriveLessonFile;
}

export async function saveLessonJsonToDrive(
  accessToken: string,
  folderId: string,
  plan: LessonPlan,
  existingFileId?: string
): Promise<DriveLessonFile> {
  const fileName = buildLessonDriveFileName(plan);
  const metadata: Record<string, unknown> = {
    name: fileName,
    mimeType: 'application/json',
    description: `Giáo án ${plan.subjectName} - ${plan.lessonTitle} (EduPlan 5512)`,
    appProperties: {
      eduplanId: plan.id,
      lessonTitle: (plan.lessonTitle || '').slice(0, 110),
      subjectName: (plan.subjectName || '').slice(0, 80),
      gradeLevel: (plan.gradeLevel || '').slice(0, 30),
      teacherName: (plan.teacherName || '').slice(0, 60),
      ppctPeriod: plan.ppctPeriod ? String(plan.ppctPeriod) : '',
      executionWeek: plan.executionWeek ? String(plan.executionWeek) : '',
      fileKind: 'json',
    },
  };

  if (!existingFileId) {
    metadata.parents = [folderId];
  }

  const jsonBlob = new Blob([JSON.stringify(plan, null, 2)], {
    type: 'application/json; charset=UTF-8',
  });

  return uploadMultipartToDrive(accessToken, metadata, jsonBlob, 'application/json', existingFileId);
}

export async function saveLessonDocxToDrive(
  accessToken: string,
  folderId: string,
  plan: LessonPlan,
  existingFileId?: string
): Promise<DriveLessonFile> {
  const { blob, fileName } = buildLessonPlanDocxBlob(plan);
  const metadata: Record<string, unknown> = {
    name: fileName,
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    description: `Bản Word (.docx) Giáo án ${plan.lessonTitle} (EduPlan 5512)`,
    appProperties: {
      eduplanId: plan.id,
      lessonTitle: (plan.lessonTitle || '').slice(0, 110),
      subjectName: (plan.subjectName || '').slice(0, 80),
      gradeLevel: (plan.gradeLevel || '').slice(0, 30),
      teacherName: (plan.teacherName || '').slice(0, 60),
      ppctPeriod: plan.ppctPeriod ? String(plan.ppctPeriod) : '',
      executionWeek: plan.executionWeek ? String(plan.executionWeek) : '',
      fileKind: 'docx',
    },
  };

  if (!existingFileId) {
    metadata.parents = [folderId];
  }

  return uploadMultipartToDrive(
    accessToken,
    metadata,
    blob,
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    existingFileId
  );
}

export async function loadDriveLesson(accessToken: string, fileId: string): Promise<LessonPlan> {
  const url = `${DRIVE_FILES_API}/${encodeURIComponent(fileId)}?alt=media`;
  const res = await driveFetch(url, accessToken);
  if (!res.ok) {
    throw new Error(await parseDriveError(res, 'Không thể tải nội dung giáo án từ Google Drive.'));
  }
  const parsed = await res.json();
  if (!parsed || typeof parsed !== 'object' || !parsed.lessonTitle) {
    throw new Error('Định dạng tệp giáo án không hợp lệ.');
  }
  return parsed as LessonPlan;
}

export async function deleteDriveFile(accessToken: string, fileId: string): Promise<void> {
  const url = `${DRIVE_FILES_API}/${encodeURIComponent(fileId)}`;
  const res = await driveFetch(url, accessToken, { method: 'DELETE' });
  if (!res.ok && res.status !== 204) {
    throw new Error(await parseDriveError(res, 'Không thể xóa tệp trên Google Drive.'));
  }
}
