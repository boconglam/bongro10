import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { doc, getDocFromServer, getFirestore } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

export const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  const serialized = JSON.stringify(errInfo);
  console.error('Firestore Error: ', serialized);
  throw new Error(serialized);
}

export function getFirebaseUpgradeLink(): string {
  return `https://console.firebase.google.com/project/${firebaseConfig.projectId}/firestore/databases/${firebaseConfig.firestoreDatabaseId}/data?openUpgradeDialog=true`;
}

export function formatCloudErrorMessage(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  let extracted = raw;
  try {
    const parsed = JSON.parse(raw) as Partial<FirestoreErrorInfo>;
    if (parsed?.error) extracted = parsed.error;
  } catch {
    // Keep raw message
  }

  if (extracted.includes("Quota exceeded for quota metric 'Free daily read units per project")) {
    return `Đã vượt hạn mức đọc miễn phí hằng ngày của Firestore. Vui lòng thử lại vào ngày mai hoặc nâng cấp gói tại: ${getFirebaseUpgradeLink()}`;
  }
  if (extracted.includes('Quota exceeded')) {
    return 'Đã chạm giới hạn sử dụng Firestore trong ngày (Spark Plan). Hạn mức sẽ tự đặt lại vào ngày mai.';
  }
  if (
    extracted.toLowerCase().includes('missing or insufficient permissions') ||
    extracted.toLowerCase().includes('permission-denied')
  ) {
    return 'Không đủ quyền truy cập dữ liệu đám mây. Vui lòng đăng nhập lại bằng tài khoản Google đã xác minh email.';
  }
  if (extracted.toLowerCase().includes('the client is offline')) {
    return 'Đang ngoại tuyến — giáo án được lưu tạm cục bộ và sẽ đồng bộ khi có mạng.';
  }
  return extracted || 'Không thể đồng bộ kế hoạch bài dạy lên đám mây.';
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();
