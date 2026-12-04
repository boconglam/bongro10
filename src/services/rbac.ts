import { UserAccount, UserPermissions, UserRole } from '../types';

export const SUPER_ADMIN_EMAIL = 'boconglam@gmail.com';

export const ROLE_LABELS: Record<UserRole, string> = {
  super_admin: 'Super Admin',
  admin: 'Admin',
  member: 'Thành viên',
  student: 'Học sinh',
};

export const ROLE_DESCRIPTIONS: Record<UserRole, string> = {
  super_admin: 'Tài khoản mặc định (boconglam@gmail.com) — Toàn quyền hệ thống, cố định không chỉnh sửa.',
  admin: 'Quản trị lớp học, học sinh, giáo án và video theo phân quyền của Super Admin.',
  member: 'Giáo viên / thành viên sử dụng các chức năng theo phân quyền của Super Admin.',
  student: 'Chỉ xem giáo án, bài học, bài tập Đánh giá & Tiến độ và đăng hỏi đáp trên Diễn đàn.',
};

export const PERMISSION_ITEMS: {
  key: keyof UserPermissions;
  label: string;
  description: string;
}[] = [
  {
    key: 'canManageClasses',
    label: 'Quản lý lớp học',
    description: 'Tạo, sửa, xóa danh sách lớp học THPT.',
  },
  {
    key: 'canManageStudents',
    label: 'Quản lý học sinh',
    description: 'Thêm, nhập hàng loạt, sửa và xóa danh sách học sinh.',
  },
  {
    key: 'canEditLessonPlans',
    label: 'Soạn & sửa giáo án',
    description: 'Chỉnh sửa giáo án CV 5512, dùng AI soạn giáo án và lưu bài.',
  },
  {
    key: 'canSyncLessonPlans',
    label: 'Đồng bộ giáo án Cloud',
    description: 'Đồng bộ kế hoạch bài dạy lên đám mây và chia sẻ cho lớp.',
  },
  {
    key: 'canManageVideos',
    label: 'Thêm link video clip',
    description: 'Đính kèm, sửa và xóa liên kết video kỹ thuật Bóng rổ.',
  },
  {
    key: 'canManageAssessments',
    label: 'Quản lý Đánh giá & Tiến độ',
    description: 'Chấm Rubric, tạo biểu mẫu mới và cập nhật tiến độ 35 tuần.',
  },
  {
    key: 'canManageLearningPaths',
    label: 'Lập lộ trình AI học sinh',
    description: 'Chỉnh sửa hồ sơ năng lực và tạo lộ trình cá nhân hóa AI.',
  },
  {
    key: 'canPostForum',
    label: 'Đăng bài & trả lời Diễn đàn',
    description: 'Đặt câu hỏi, bình luận trả lời và thảo luận trên diễn đàn.',
  },
];

export const ALL_TRUE_PERMISSIONS: UserPermissions = {
  canManageClasses: true,
  canManageStudents: true,
  canEditLessonPlans: true,
  canSyncLessonPlans: true,
  canManageVideos: true,
  canManageAssessments: true,
  canManageLearningPaths: true,
  canPostForum: true,
};

export const STUDENT_PERMISSIONS: UserPermissions = {
  canManageClasses: false,
  canManageStudents: false,
  canEditLessonPlans: false,
  canSyncLessonPlans: false,
  canManageVideos: false,
  canManageAssessments: false,
  canManageLearningPaths: false,
  canPostForum: true,
};

export const ADMIN_DEFAULT_PERMISSIONS: UserPermissions = {
  canManageClasses: true,
  canManageStudents: true,
  canEditLessonPlans: true,
  canSyncLessonPlans: true,
  canManageVideos: true,
  canManageAssessments: true,
  canManageLearningPaths: true,
  canPostForum: true,
};

export const MEMBER_DEFAULT_PERMISSIONS: UserPermissions = {
  canManageClasses: true,
  canManageStudents: true,
  canEditLessonPlans: true,
  canSyncLessonPlans: true,
  canManageVideos: true,
  canManageAssessments: true,
  canManageLearningPaths: false,
  canPostForum: true,
};

export function getDefaultPermissionsForRole(role: UserRole): UserPermissions {
  if (role === 'super_admin') return { ...ALL_TRUE_PERMISSIONS };
  if (role === 'admin') return { ...ADMIN_DEFAULT_PERMISSIONS };
  if (role === 'member') return { ...MEMBER_DEFAULT_PERMISSIONS };
  return { ...STUDENT_PERMISSIONS };
}

export function isSuperAdminEmail(email?: string | null): boolean {
  return (email || '').trim().toLowerCase() === SUPER_ADMIN_EMAIL;
}

export function normalizePermissions(raw: unknown, role: UserRole): UserPermissions {
  if (role === 'super_admin') return { ...ALL_TRUE_PERMISSIONS };
  if (role === 'student') {
    const obj = (raw && typeof raw === 'object' ? raw : {}) as Partial<UserPermissions>;
    return {
      ...STUDENT_PERMISSIONS,
      canPostForum: typeof obj.canPostForum === 'boolean' ? obj.canPostForum : true,
    };
  }
  const fallback = getDefaultPermissionsForRole(role);
  const obj = (raw && typeof raw === 'object' ? raw : {}) as Partial<UserPermissions>;
  return {
    canManageClasses:
      typeof obj.canManageClasses === 'boolean' ? obj.canManageClasses : fallback.canManageClasses,
    canManageStudents:
      typeof obj.canManageStudents === 'boolean' ? obj.canManageStudents : fallback.canManageStudents,
    canEditLessonPlans:
      typeof obj.canEditLessonPlans === 'boolean' ? obj.canEditLessonPlans : fallback.canEditLessonPlans,
    canSyncLessonPlans:
      typeof obj.canSyncLessonPlans === 'boolean' ? obj.canSyncLessonPlans : fallback.canSyncLessonPlans,
    canManageVideos:
      typeof obj.canManageVideos === 'boolean' ? obj.canManageVideos : fallback.canManageVideos,
    canManageAssessments:
      typeof obj.canManageAssessments === 'boolean'
        ? obj.canManageAssessments
        : fallback.canManageAssessments,
    canManageLearningPaths:
      typeof obj.canManageLearningPaths === 'boolean'
        ? obj.canManageLearningPaths
        : fallback.canManageLearningPaths,
    canPostForum:
      typeof obj.canPostForum === 'boolean' ? obj.canPostForum : fallback.canPostForum,
  };
}

export function resolveEffectivePermissions(account: UserAccount | null): UserPermissions {
  if (!account) {
    // Unauthenticated guest: view-only lesson plans, videos, assessments; prompt login to edit/sync/post
    return { ...STUDENT_PERMISSIONS };
  }
  if (isSuperAdminEmail(account.email)) {
    return { ...ALL_TRUE_PERMISSIONS };
  }
  const safeRole: UserRole = account.role === 'super_admin' ? 'student' : account.role;
  return normalizePermissions(account.permissions, safeRole);
}
