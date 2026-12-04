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

export function getFirebaseErrorCode(err: unknown): string {
  if (err && typeof err === 'object' && 'code' in err && typeof (err as { code?: unknown }).code === 'string') {
    return (err as { code: string }).code;
  }
  const raw = err instanceof Error ? err.message : String(err);
  const match = raw.match(/\((auth\/[a-z0-9-]+)\)/i);
  return match ? match[1].toLowerCase() : '';
}

export function isAuthPopupCancelledError(err: unknown): boolean {
  const code = getFirebaseErrorCode(err);
  return code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request';
}

export function formatCloudErrorMessage(err: unknown): string {
  const authCode = getFirebaseErrorCode(err);
  if (authCode) {
    switch (authCode) {
      case 'auth/popup-blocked':
        return 'Trình duyệt đang chặn cửa sổ đăng nhập Google (Popup). Vui lòng cho phép Popup trên thanh địa chỉ rồi bấm Đăng nhập lại.';
      case 'auth/popup-closed-by-user':
        return 'Bạn đã đóng cửa sổ đăng nhập Google trước khi hoàn tất.';
      case 'auth/cancelled-popup-request':
        return 'Đang có một cửa sổ đăng nhập khác đang mở. Vui lòng hoàn tất hoặc đóng cửa sổ đó rồi thử lại.';
      case 'auth/unauthorized-domain':
        return 'Tên miền hiện tại chưa được cấp phép đăng nhập trong Firebase Authentication (Authorized domains).';
      case 'auth/operation-not-allowed':
        return 'Phương thức đăng nhập bằng Google chưa được kích hoạt trong Firebase Authentication.';
      case 'auth/network-request-failed':
        return 'Không thể kết nối máy chủ Google để đăng nhập. Vui lòng kiểm tra kết nối mạng và thử lại.';
      case 'auth/account-exists-with-different-credential':
        return 'Email này đã được đăng ký bằng phương thức đăng nhập khác.';
      case 'auth/user-disabled':
        return 'Tài khoản Google này đã bị vô hiệu hóa trên hệ thống.';
      case 'auth/too-many-requests':
        return 'Bạn đã thử đăng nhập quá nhiều lần. Vui lòng chờ ít phút rồi thử lại.';
      case 'auth/web-storage-unsupported':
      case 'auth/internal-error':
        return 'Trình duyệt đang chặn cookie hoặc bộ nhớ phiên (chế độ ẩn danh / khung nhúng). Vui lòng mở ứng dụng ở tab mới hoặc bật cookie bên thứ ba.';
      default:
        if (authCode.startsWith('auth/')) {
          return `Lỗi đăng nhập Google (${authCode}). Vui lòng thử lại.`;
        }
    }
  }

  const raw = err instanceof Error ? err.message : String(err);
  let extracted = raw;
  let parsedInfo: Partial<FirestoreErrorInfo> | null = null;
  try {
    parsedInfo = JSON.parse(raw) as Partial<FirestoreErrorInfo>;
    if (parsedInfo?.error) extracted = parsedInfo.error;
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
    const opTag =
      parsedInfo?.operationType && parsedInfo?.path
        ? ` [${parsedInfo.operationType}: ${parsedInfo.path}]`
        : '';
    const uidTag = parsedInfo?.authInfo?.userId
      ? ` (UID: ${parsedInfo.authInfo.userId.slice(0, 8)}…)`
      : '';
    return `Không đủ quyền truy cập dữ liệu đám mây${opTag}${uidTag}. Vui lòng tải lại trang hoặc đăng xuất rồi đăng nhập lại bằng Google.`;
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
