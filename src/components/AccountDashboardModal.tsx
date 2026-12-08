import React, { useMemo, useState } from 'react';
import { User } from 'firebase/auth';
import {
  BookOpen,
  Check,
  CheckSquare,
  Cloud,
  Edit3,
  ExternalLink,
  FileSpreadsheet,
  Film,
  GraduationCap,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  Search,
  Shield,
  Square,
  Trash2,
  Upload,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { ALL_TECHNIQUE_GUIDES } from '../data/basketball10Curriculum';
import {
  isFirebaseUserVerified,
  resolveFirebaseUserEmail,
} from '../services/lessonCloudSync';
import {
  getDefaultPermissionsForRole,
  isSuperAdminEmail,
  PERMISSION_ITEMS,
  ROLE_DESCRIPTIONS,
  ROLE_LABELS,
  SUPER_ADMIN_EMAIL,
} from '../services/rbac';
import {
  LessonPlan,
  RoleInvite,
  SchoolClass,
  StudentProfile,
  TechniqueVideoLink,
  UserAccount,
  UserPermissions,
  UserRole,
} from '../types';
import { CloudSyncStatus } from './TopBar';

type DashboardTab = 'account' | 'classes' | 'students' | 'videos' | 'rbac';

interface AccountDashboardModalProps {
  open: boolean;
  onClose: () => void;
  cloudUser: User | null;
  resolvedEmail?: string;
  userAccount: UserAccount | null;
  permissions: UserPermissions;
  cloudSyncStatus: CloudSyncStatus;
  cloudLastSyncedAt: string | null;
  cloudSyncError: string | null;
  cloudPlans: LessonPlan[];
  savedPlans: LessonPlan[];
  classes: SchoolClass[];
  students: StudentProfile[];
  techniqueLinks: Record<string, TechniqueVideoLink[]>;
  allUsers: UserAccount[];
  roleInvites: RoleInvite[];
  onSignOut: () => Promise<void>;
  onForceCloudSync: () => Promise<void>;
  onOpenPlan: (plan: LessonPlan) => void;
  onDeletePlan: (planId: string) => Promise<void>;
  onSaveClass: (
    cls: Pick<SchoolClass, 'id' | 'name' | 'grade' | 'schoolYear' | 'teacherName' | 'note'>
  ) => Promise<void>;
  onDeleteClass: (classId: string) => Promise<void>;
  onSaveStudent: (student: StudentProfile) => Promise<StudentProfile>;
  onBulkSaveStudents: (students: StudentProfile[]) => Promise<void>;
  onDeleteStudent: (studentId: string) => Promise<void>;
  onBulkDeleteStudents: (studentIds: string[]) => Promise<void>;
  onSaveTechniqueLinks: (techId: string, links: TechniqueVideoLink[]) => Promise<void>;
  onUpdateUserRole: (
    targetUid: string,
    role: UserRole,
    perms: UserPermissions,
    displayName?: string
  ) => Promise<void>;
  onBulkUpdateUsersRole: (
    targetUids: string[],
    role: Exclude<UserRole, 'super_admin'>,
    perms: UserPermissions
  ) => Promise<{ updatedCount: number; skippedCount: number }>;
  onDeleteUserAccount: (targetUid: string) => Promise<void>;
  onBulkDeleteUserAccounts: (
    targetUids: string[]
  ) => Promise<{ deletedCount: number; skippedCount: number }>;
  onUpsertRoleInvite: (
    email: string,
    role: Exclude<UserRole, 'super_admin'>,
    perms: UserPermissions
  ) => Promise<void>;
  onDeleteRoleInvite: (inviteId: string) => Promise<void>;
  onNotify: (msg: string, isError?: boolean) => void;
}

const FITNESS_TIERS: StudentProfile['fitnessTier'][] = [
  'Tốt / Năng khiếu',
  'Trung bình',
  'Cần hỗ trợ thể lực',
  'Điều chỉnh vận động',
];

function createBlankStudent(defaultClassName: string): StudentProfile {
  return {
    id: `stu_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    fullName: '',
    className: defaultClassName || '10A1',
    gender: 'Nam',
    heightCm: 165,
    dominantHand: 'Tay phải',
    fitnessTier: 'Trung bình',
    skills: { footwork: 3, dribbling: 3, chestPass: 3, setShot: 3, layup: 3 },
    shotAccuracyPct: 45,
    commonErrors: '',
    teacherGoal: '',
    customNotes: '',
  };
}

function parseBulkStudentLines(rawText: string, defaultClassName: string): StudentProfile[] {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const results: StudentProfile[] = [];
  const baseTs = Date.now();

  lines.forEach((line, idx) => {
    // Skip header row if CSV starts with "Họ tên" / "Ho ten" / "Full name"
    const lower = line.toLowerCase();
    if (
      idx === 0 &&
      (lower.startsWith('họ tên') ||
        lower.startsWith('ho ten') ||
        lower.startsWith('họ và tên') ||
        lower.startsWith('stt'))
    ) {
      return;
    }

    const delimiter = line.includes('\t') ? '\t' : line.includes(';') ? ';' : ',';
    const rawCols = line.split(delimiter).map((c) => c.trim().replace(/^"|"$/g, ''));

    // Strip leading numeric STT column like "1, Nguyễn Văn A, Nam"
    const cols =
      rawCols.length >= 2 && /^\d+$/.test(rawCols[0]) ? rawCols.slice(1) : rawCols;

    const fullName = (cols[0] || '').trim();
    if (!fullName) return;

    const col1 = (cols[1] || '').toLowerCase();
    const gender: 'Nam' | 'Nữ' =
      col1.includes('nữ') || col1 === 'nu' || col1 === 'f' || col1 === 'female' ? 'Nữ' : 'Nam';

    const heightParsed = Number(cols[2]);
    const heightCm =
      Number.isFinite(heightParsed) && heightParsed >= 110 && heightParsed <= 220
        ? Math.round(heightParsed)
        : gender === 'Nữ'
          ? 159
          : 168;

    const col3 = (cols[3] || '').toLowerCase();
    const dominantHand: 'Tay phải' | 'Tay trái' =
      col3.includes('trái') || col3.includes('trai') || col3 === 'left' ? 'Tay trái' : 'Tay phải';

    const customNotes = (cols[4] || '').trim();

    results.push({
      id: `stu_${baseTs}_${idx}_${Math.random().toString(36).slice(2, 5)}`,
      fullName,
      className: defaultClassName || '10A1',
      gender,
      heightCm,
      dominantHand,
      fitnessTier: 'Trung bình',
      skills: { footwork: 3, dribbling: 3, chestPass: 3, setShot: 3, layup: 3 },
      shotAccuracyPct: 45,
      commonErrors: '',
      teacherGoal: '',
      customNotes,
    });
  });

  return results;
}

export const AccountDashboardModal: React.FC<AccountDashboardModalProps> = ({
  open,
  onClose,
  cloudUser,
  resolvedEmail = '',
  userAccount,
  permissions,
  cloudSyncStatus,
  cloudLastSyncedAt,
  cloudSyncError,
  cloudPlans,
  savedPlans,
  classes,
  students,
  techniqueLinks,
  allUsers,
  roleInvites,
  onSignOut,
  onForceCloudSync,
  onOpenPlan,
  onDeletePlan,
  onSaveClass,
  onDeleteClass,
  onSaveStudent,
  onBulkSaveStudents,
  onDeleteStudent,
  onBulkDeleteStudents,
  onSaveTechniqueLinks,
  onUpdateUserRole,
  onBulkUpdateUsersRole,
  onDeleteUserAccount,
  onBulkDeleteUserAccounts,
  onUpsertRoleInvite,
  onDeleteRoleInvite,
  onNotify,
}) => {
  const [activeTab, setActiveTab] = useState<DashboardTab>('account');

  // --- Class Management State ---
  const [editingClassId, setEditingClassId] = useState<string | null>(null);
  const [classNameInput, setClassNameInput] = useState('');
  const [classGradeInput, setClassGradeInput] = useState<'10' | '11' | '12'>('10');
  const [classYearInput, setClassYearInput] = useState('2025-2026');
  const [classTeacherInput, setClassTeacherInput] = useState('');
  const [classNoteInput, setClassNoteInput] = useState('');
  const [savingClass, setSavingClass] = useState(false);
  const [confirmDeleteClassId, setConfirmDeleteClassId] = useState<string | null>(null);

  // --- Student Management State ---
  const [studentClassFilter, setStudentClassFilter] = useState<string>('ALL');
  const [studentSearch, setStudentSearch] = useState('');
  const [studentPanelMode, setStudentPanelMode] = useState<'none' | 'single' | 'bulk'>('none');
  const [studentForm, setStudentForm] = useState<StudentProfile>(() =>
    createBlankStudent(classes[0]?.name || '10A1')
  );
  const [isEditingStudent, setIsEditingStudent] = useState(false);
  const [savingStudent, setSavingStudent] = useState(false);
  const [bulkTargetClass, setBulkTargetClass] = useState<string>(classes[0]?.name || '10A1');
  const [bulkRawText, setBulkRawText] = useState('');
  const [selectedStudentIds, setSelectedStudentIds] = useState<Set<string>>(new Set());
  const [bulkEditClass, setBulkEditClass] = useState<string>('');
  const [bulkEditTier, setBulkEditTier] = useState<string>('');
  const [bulkEditHand, setBulkEditHand] = useState<string>('');
  const [confirmBulkDelete, setConfirmBulkDelete] = useState(false);

  // --- Video Link Management State ---
  const [selectedTechId, setSelectedTechId] = useState<string>(ALL_TECHNIQUE_GUIDES[0]?.id || '');
  const [videoTitleInput, setVideoTitleInput] = useState('');
  const [videoUrlInput, setVideoUrlInput] = useState('');
  const [editingVideoId, setEditingVideoId] = useState<string | null>(null);
  const [savingVideo, setSavingVideo] = useState(false);

  // --- Super Admin RBAC State ---
  const [userSearch, setUserSearch] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState<'ALL' | UserRole>('ALL');
  const [draftRoles, setDraftRoles] = useState<
    Record<string, { role: UserRole; permissions: UserPermissions; displayName: string }>
  >({});
  const [editingUserNameUid, setEditingUserNameUid] = useState<string | null>(null);
  const [savingUserUid, setSavingUserUid] = useState<string | null>(null);
  const [deletingUserUid, setDeletingUserUid] = useState<string | null>(null);
  const [confirmDeleteUserUid, setConfirmDeleteUserUid] = useState<string | null>(null);
  const [selectedUserUids, setSelectedUserUids] = useState<Set<string>>(new Set());
  const [bulkUserRole, setBulkUserRole] = useState<Exclude<UserRole, 'super_admin'>>('member');
  const [bulkUserPerms, setBulkUserPerms] = useState<UserPermissions>(() =>
    getDefaultPermissionsForRole('member')
  );
  const [applyingBulkUsers, setApplyingBulkUsers] = useState(false);
  const [confirmBulkDeleteUsers, setConfirmBulkDeleteUsers] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<Exclude<UserRole, 'super_admin'>>('member');
  const [invitePerms, setInvitePerms] = useState<UserPermissions>(() =>
    getDefaultPermissionsForRole('member')
  );
  const [savingInvite, setSavingInvite] = useState(false);

  const effectiveEmail =
    userAccount?.email || resolvedEmail || resolveFirebaseUserEmail(cloudUser);
  const isSuperAdmin = Boolean(
    isFirebaseUserVerified(cloudUser, effectiveEmail) && isSuperAdminEmail(effectiveEmail)
  );

  const availableTabs = useMemo(() => {
    const tabs: { id: DashboardTab; label: string; icon: React.ReactNode }[] = [
      { id: 'account', label: 'Tài khoản & Đồng bộ', icon: <Cloud className="w-4 h-4" /> },
    ];
    if (permissions.canManageClasses) {
      tabs.push({ id: 'classes', label: 'Quản lý lớp học', icon: <GraduationCap className="w-4 h-4" /> });
    }
    if (permissions.canManageStudents) {
      tabs.push({ id: 'students', label: 'Danh sách học sinh', icon: <Users className="w-4 h-4" /> });
    }
    if (permissions.canManageVideos) {
      tabs.push({ id: 'videos', label: 'Link video clip', icon: <Film className="w-4 h-4" /> });
    }
    if (isSuperAdmin) {
      tabs.push({ id: 'rbac', label: 'Phân quyền hệ thống', icon: <Shield className="w-4 h-4" /> });
    }
    return tabs;
  }, [
    isSuperAdmin,
    permissions.canManageClasses,
    permissions.canManageStudents,
    permissions.canManageVideos,
  ]);

  const effectiveTab: DashboardTab = availableTabs.some((t) => t.id === activeTab)
    ? activeTab
    : 'account';

  const classNamesList = useMemo(() => {
    const set = new Set<string>();
    classes.forEach((c) => {
      if (c.name) set.add(c.name);
    });
    students.forEach((s) => {
      if (s.className) set.add(s.className);
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'vi'));
  }, [classes, students]);

  const filteredStudents = useMemo(() => {
    const q = studentSearch.trim().toLowerCase();
    return students.filter((s) => {
      if (studentClassFilter !== 'ALL' && s.className !== studentClassFilter) return false;
      if (!q) return true;
      return (
        s.fullName.toLowerCase().includes(q) ||
        s.className.toLowerCase().includes(q) ||
        s.fitnessTier.toLowerCase().includes(q) ||
        (s.customNotes || '').toLowerCase().includes(q)
      );
    });
  }, [studentClassFilter, studentSearch, students]);

  const parsedBulkPreview = useMemo(
    () => parseBulkStudentLines(bulkRawText, bulkTargetClass || classes[0]?.name || '10A1'),
    [bulkRawText, bulkTargetClass, classes]
  );

  const selectedTechnique = useMemo(
    () => ALL_TECHNIQUE_GUIDES.find((t) => t.id === selectedTechId) || ALL_TECHNIQUE_GUIDES[0],
    [selectedTechId]
  );

  const activeTechLinks = useMemo(
    () => (selectedTechnique ? techniqueLinks[selectedTechnique.id] || [] : []),
    [selectedTechnique, techniqueLinks]
  );

  const filteredUsers = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    return allUsers.filter((u) => {
      if (userRoleFilter !== 'ALL' && u.role !== userRoleFilter) return false;
      if (!q) return true;
      return (
        u.displayName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        ROLE_LABELS[u.role].toLowerCase().includes(q)
      );
    });
  }, [allUsers, userRoleFilter, userSearch]);

  const selectableFilteredUsers = useMemo(
    () =>
      filteredUsers.filter(
        (u) => !isSuperAdminEmail(u.email) && u.role !== 'super_admin' && u.uid !== cloudUser?.uid
      ),
    [cloudUser?.uid, filteredUsers]
  );

  const selectedManageableUids = useMemo(() => {
    const validUidSet = new Set(
      allUsers
        .filter(
          (u) =>
            !isSuperAdminEmail(u.email) && u.role !== 'super_admin' && u.uid !== cloudUser?.uid
        )
        .map((u) => u.uid)
    );
    return Array.from(selectedUserUids).filter((uid) => validUidSet.has(uid));
  }, [allUsers, cloudUser?.uid, selectedUserUids]);

  if (!open || !cloudUser) return null;

  const accountEmail = effectiveEmail;
  const accountName =
    userAccount?.displayName || cloudUser.displayName || accountEmail || 'Tài khoản';
  const accountRole: UserRole = isSuperAdmin
    ? 'super_admin'
    : userAccount?.role && userAccount.role !== 'super_admin'
      ? userAccount.role
      : 'student';

  // --- Class Handlers ---
  const resetClassForm = () => {
    setEditingClassId(null);
    setClassNameInput('');
    setClassGradeInput('10');
    setClassYearInput('2025-2026');
    setClassTeacherInput(accountName);
    setClassNoteInput('');
  };

  const handleSubmitClass = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = classNameInput.trim();
    if (!trimmed) {
      onNotify('Vui lòng nhập tên lớp học (VD: 10A1).', true);
      return;
    }
    setSavingClass(true);
    try {
      const id =
        editingClassId ||
        `cls_${trimmed.toLowerCase().replace(/[^a-z0-9]+/g, '_')}_${Date.now().toString(36)}`;
      await onSaveClass({
        id,
        name: trimmed,
        grade: classGradeInput,
        schoolYear: classYearInput.trim() || '2025-2026',
        teacherName: classTeacherInput.trim() || accountName,
        note: classNoteInput.trim(),
      });
      onNotify(editingClassId ? `Đã cập nhật lớp ${trimmed}.` : `Đã tạo lớp ${trimmed}.`);
      resetClassForm();
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Lỗi lưu thông tin lớp học.', true);
    } finally {
      setSavingClass(false);
    }
  };

  // --- Student Handlers ---
  const openAddSingleStudent = () => {
    const defaultClass =
      studentClassFilter !== 'ALL' ? studentClassFilter : classes[0]?.name || '10A1';
    setStudentForm(createBlankStudent(defaultClass));
    setIsEditingStudent(false);
    setStudentPanelMode('single');
  };

  const openEditSingleStudent = (stu: StudentProfile) => {
    setStudentForm({ ...stu });
    setIsEditingStudent(true);
    setStudentPanelMode('single');
  };

  const handleSubmitSingleStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentForm.fullName.trim()) {
      onNotify('Vui lòng nhập họ tên học sinh.', true);
      return;
    }
    setSavingStudent(true);
    try {
      await onSaveStudent({
        ...studentForm,
        fullName: studentForm.fullName.trim(),
        className: studentForm.className.trim() || classes[0]?.name || '10A1',
      });
      onNotify(
        isEditingStudent
          ? `Đã cập nhật học sinh ${studentForm.fullName}.`
          : `Đã thêm học sinh ${studentForm.fullName}.`
      );
      setStudentPanelMode('none');
      setIsEditingStudent(false);
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Lỗi lưu thông tin học sinh.', true);
    } finally {
      setSavingStudent(false);
    }
  };

  const handleBulkImportSubmit = async () => {
    if (parsedBulkPreview.length === 0) {
      onNotify('Chưa có dòng học sinh hợp lệ để nhập.', true);
      return;
    }
    setSavingStudent(true);
    try {
      await onBulkSaveStudents(parsedBulkPreview);
      onNotify(`Đã nhập hàng loạt ${parsedBulkPreview.length} học sinh vào lớp ${bulkTargetClass}.`);
      setBulkRawText('');
      setStudentPanelMode('none');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Lỗi nhập danh sách học sinh.', true);
    } finally {
      setSavingStudent(false);
    }
  };

  const handleCsvFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      setBulkRawText(content);
    };
    reader.readAsText(file, 'utf-8');
    e.target.value = '';
  };

  const toggleSelectStudent = (id: string) => {
    setSelectedStudentIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    setConfirmBulkDelete(false);
  };

  const allFilteredSelected =
    filteredStudents.length > 0 && filteredStudents.every((s) => selectedStudentIds.has(s.id));

  const toggleSelectAllFiltered = () => {
    setSelectedStudentIds((prev) => {
      const next = new Set(prev);
      if (allFilteredSelected) {
        filteredStudents.forEach((s) => next.delete(s.id));
      } else {
        filteredStudents.forEach((s) => next.add(s.id));
      }
      return next;
    });
    setConfirmBulkDelete(false);
  };

  const handleApplyBulkEdit = async () => {
    if (selectedStudentIds.size === 0) return;
    if (!bulkEditClass && !bulkEditTier && !bulkEditHand) {
      onNotify('Chọn ít nhất 1 trường (Lớp / Thể lực / Tay thuận) để sửa hàng loạt.', true);
      return;
    }
    const targets = students
      .filter((s) => selectedStudentIds.has(s.id))
      .map((s) => ({
        ...s,
        className: bulkEditClass || s.className,
        fitnessTier: (bulkEditTier as StudentProfile['fitnessTier']) || s.fitnessTier,
        dominantHand: (bulkEditHand as 'Tay phải' | 'Tay trái') || s.dominantHand,
      }));
    setSavingStudent(true);
    try {
      await onBulkSaveStudents(targets);
      onNotify(`Đã cập nhật hàng loạt ${targets.length} học sinh.`);
      setBulkEditClass('');
      setBulkEditTier('');
      setBulkEditHand('');
      setSelectedStudentIds(new Set());
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Lỗi cập nhật hàng loạt.', true);
    } finally {
      setSavingStudent(false);
    }
  };

  const handleConfirmBulkDelete = async () => {
    const ids = Array.from(selectedStudentIds);
    if (ids.length === 0) return;
    setSavingStudent(true);
    try {
      await onBulkDeleteStudents(ids);
      onNotify(`Đã xóa ${ids.length} học sinh khỏi danh sách.`);
      setSelectedStudentIds(new Set());
      setConfirmBulkDelete(false);
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Lỗi xóa hàng loạt.', true);
    } finally {
      setSavingStudent(false);
    }
  };

  // --- Video Link Handlers ---
  const handleSubmitVideoLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTechnique) return;
    const rawUrl = videoUrlInput.trim();
    if (!rawUrl || (!rawUrl.startsWith('http://') && !rawUrl.startsWith('https://'))) {
      onNotify('Vui lòng nhập liên kết video hợp lệ bắt đầu bằng http:// hoặc https://', true);
      return;
    }
    const title = videoTitleInput.trim() || `Bài tập ${activeTechLinks.length + 1}`;
    setSavingVideo(true);
    try {
      let nextLinks: TechniqueVideoLink[];
      if (editingVideoId) {
        nextLinks = activeTechLinks.map((l) =>
          l.id === editingVideoId ? { ...l, title, url: rawUrl } : l
        );
      } else {
        nextLinks = [
          ...activeTechLinks,
          {
            id: `vid_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
            title,
            url: rawUrl,
            addedAt: new Date().toISOString(),
          },
        ];
      }
      await onSaveTechniqueLinks(selectedTechnique.id, nextLinks);
      onNotify(editingVideoId ? 'Đã cập nhật link video.' : 'Đã thêm link video clip kỹ thuật.');
      setVideoTitleInput('');
      setVideoUrlInput('');
      setEditingVideoId(null);
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Lỗi lưu link video.', true);
    } finally {
      setSavingVideo(false);
    }
  };

  const handleDeleteVideoLink = async (linkId: string) => {
    if (!selectedTechnique) return;
    const nextLinks = activeTechLinks.filter((l) => l.id !== linkId);
    try {
      await onSaveTechniqueLinks(selectedTechnique.id, nextLinks);
      onNotify('Đã xóa liên kết video.');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Lỗi xóa liên kết video.', true);
    }
  };

  // --- Super Admin RBAC Handlers ---
  const isProtectedSuperAdmin = (u: UserAccount) =>
    isSuperAdminEmail(u.email) || u.role === 'super_admin' || u.uid === cloudUser.uid;

  const getDraftForUser = (u: UserAccount) =>
    draftRoles[u.uid] || {
      role: u.role,
      permissions: { ...u.permissions },
      displayName: u.displayName,
    };

  const setDraftRoleForUser = (u: UserAccount, nextRole: UserRole) => {
    if (isProtectedSuperAdmin(u) || nextRole === 'super_admin') return;
    const current = getDraftForUser(u);
    setDraftRoles((prev) => ({
      ...prev,
      [u.uid]: {
        ...current,
        role: nextRole,
        permissions: getDefaultPermissionsForRole(nextRole),
      },
    }));
  };

  const setDraftNameForUser = (u: UserAccount, nextName: string) => {
    if (isProtectedSuperAdmin(u)) return;
    const current = getDraftForUser(u);
    setDraftRoles((prev) => ({
      ...prev,
      [u.uid]: {
        ...current,
        displayName: nextName,
      },
    }));
  };

  const toggleDraftPermForUser = (u: UserAccount, key: keyof UserPermissions) => {
    if (isProtectedSuperAdmin(u)) return;
    const current = getDraftForUser(u);
    if (current.role === 'super_admin') return;
    if (current.role === 'student' && key !== 'canPostForum') return;
    setDraftRoles((prev) => ({
      ...prev,
      [u.uid]: {
        ...current,
        permissions: {
          ...current.permissions,
          [key]: !current.permissions[key],
        },
      },
    }));
  };

  const handleSaveUserRole = async (u: UserAccount) => {
    if (isProtectedSuperAdmin(u)) {
      onNotify(`Tài khoản ${SUPER_ADMIN_EMAIL} là Super Admin mặc định, không thể chỉnh sửa.`, true);
      return;
    }
    const draft = getDraftForUser(u);
    const trimmedName = draft.displayName.trim() || u.displayName;
    setSavingUserUid(u.uid);
    try {
      await onUpdateUserRole(u.uid, draft.role, draft.permissions, trimmedName);
      setEditingUserNameUid((prev) => (prev === u.uid ? null : prev));
      setDraftRoles((prev) => {
        const next = { ...prev };
        delete next[u.uid];
        return next;
      });
      onNotify(`Đã lưu thông tin & phân quyền (${ROLE_LABELS[draft.role]}) cho ${trimmedName}.`);
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Lỗi cập nhật tài khoản.', true);
    } finally {
      setSavingUserUid(null);
    }
  };

  const handleDeleteSingleUser = async (u: UserAccount) => {
    if (isProtectedSuperAdmin(u)) {
      onNotify(`Tài khoản ${SUPER_ADMIN_EMAIL} là Super Admin mặc định, không thể xóa.`, true);
      return;
    }
    setDeletingUserUid(u.uid);
    try {
      await onDeleteUserAccount(u.uid);
      setConfirmDeleteUserUid(null);
      setSelectedUserUids((prev) => {
        const next = new Set(prev);
        next.delete(u.uid);
        return next;
      });
      onNotify(`Đã xóa tài khoản ${u.displayName} (${u.email}).`);
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Lỗi xóa tài khoản người dùng.', true);
    } finally {
      setDeletingUserUid(null);
    }
  };

  const toggleSelectUser = (u: UserAccount) => {
    if (isProtectedSuperAdmin(u)) return;
    setSelectedUserUids((prev) => {
      const next = new Set(prev);
      if (next.has(u.uid)) next.delete(u.uid);
      else next.add(u.uid);
      return next;
    });
    setConfirmBulkDeleteUsers(false);
  };

  const allSelectableUsersSelected =
    selectableFilteredUsers.length > 0 &&
    selectableFilteredUsers.every((u) => selectedUserUids.has(u.uid));

  const toggleSelectAllUsers = () => {
    setSelectedUserUids((prev) => {
      const next = new Set(prev);
      if (allSelectableUsersSelected) {
        selectableFilteredUsers.forEach((u) => next.delete(u.uid));
      } else {
        selectableFilteredUsers.forEach((u) => next.add(u.uid));
      }
      return next;
    });
    setConfirmBulkDeleteUsers(false);
  };

  const handleApplyBulkUsersRole = async () => {
    if (selectedManageableUids.length === 0) return;
    setApplyingBulkUsers(true);
    try {
      const { updatedCount } = await onBulkUpdateUsersRole(
        selectedManageableUids,
        bulkUserRole,
        bulkUserPerms
      );
      setDraftRoles((prev) => {
        const next = { ...prev };
        selectedManageableUids.forEach((uid) => delete next[uid]);
        return next;
      });
      setSelectedUserUids(new Set());
      onNotify(
        `Đã phân quyền hàng loạt (${ROLE_LABELS[bulkUserRole]}) cho ${updatedCount} tài khoản.`
      );
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Lỗi phân quyền hàng loạt.', true);
    } finally {
      setApplyingBulkUsers(false);
    }
  };

  const handleConfirmBulkDeleteUsers = async () => {
    if (selectedManageableUids.length === 0) return;
    setApplyingBulkUsers(true);
    try {
      const { deletedCount } = await onBulkDeleteUserAccounts(selectedManageableUids);
      setSelectedUserUids(new Set());
      setConfirmBulkDeleteUsers(false);
      onNotify(`Đã xóa hàng loạt ${deletedCount} tài khoản người dùng.`);
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Lỗi xóa hàng loạt tài khoản.', true);
    } finally {
      setApplyingBulkUsers(false);
    }
  };

  const handleCreateInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = inviteEmail.trim().toLowerCase();
    if (!cleaned || !cleaned.includes('@')) {
      onNotify('Vui lòng nhập địa chỉ Gmail hợp lệ.', true);
      return;
    }
    if (isSuperAdminEmail(cleaned)) {
      onNotify(`Tài khoản ${SUPER_ADMIN_EMAIL} là Super Admin mặc định, không thể chỉnh sửa.`, true);
      return;
    }
    setSavingInvite(true);
    try {
      await onUpsertRoleInvite(cleaned, inviteRole, invitePerms);
      onNotify(`Đã cấp quyền trước (${ROLE_LABELS[inviteRole]}) cho ${cleaned}.`);
      setInviteEmail('');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Lỗi lưu phân quyền theo email.', true);
    } finally {
      setSavingInvite(false);
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-2 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Bảng điều khiển tài khoản"
    >
      <div className="w-full max-w-6xl h-[90vh] bg-white rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-4 bg-white shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            {cloudUser.photoURL ? (
              <img
                src={cloudUser.photoURL}
                alt={accountName}
                className="w-9 h-9 rounded-lg object-cover border border-slate-200 shrink-0"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-9 h-9 rounded-lg bg-orange-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                {accountName.slice(0, 1).toUpperCase()}
              </div>
            )}
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-slate-900 truncate">{accountName}</h2>
                <span
                  className={`text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border shrink-0 ${
                    accountRole === 'super_admin'
                      ? 'bg-orange-50 text-orange-700 border-orange-200'
                      : 'bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  {ROLE_LABELS[accountRole]}
                </span>
              </div>
              {accountEmail && (
                <p className="text-xs text-slate-500 truncate">{accountEmail}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={async () => {
                await onSignOut();
                onClose();
              }}
              className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Đăng xuất</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng bảng điều khiển"
              className="p-2 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body Layout: Sidebar + Main Content */}
        <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden">
          {/* Navigation Rail */}
          <aside className="md:w-60 border-b md:border-b-0 md:border-r border-slate-200 bg-slate-50/70 p-2.5 flex md:flex-col gap-1 overflow-x-auto md:overflow-y-auto shrink-0">
            {availableTabs.map((tab) => {
              const active = effectiveTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer text-left ${
                    active
                      ? 'bg-white text-orange-700 border border-slate-200 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 border border-transparent'
                  }`}
                >
                  <span className={active ? 'text-orange-600' : 'text-slate-400'}>{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </aside>

          {/* Main Tab Panel */}
          <div className="flex-1 overflow-y-auto p-5 lg:p-6 bg-white">
            {/* ==================== TAB 1: ACCOUNT & CLOUD SYNC ==================== */}
            {effectiveTab === 'account' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  <div className="lg:col-span-2 p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Vai trò & phạm vi quyền hạn
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="text-lg font-bold text-slate-900">
                        {ROLE_LABELS[accountRole]}
                      </div>
                      {isSuperAdmin && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-orange-700 bg-orange-50 border border-orange-200 px-2 py-0.5 rounded-md">
                          <Lock className="w-3 h-3" />
                          Mặc định · Không chỉnh sửa
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {ROLE_DESCRIPTIONS[accountRole]}
                    </p>
                    <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {PERMISSION_ITEMS.map((item) => {
                        const allowed = permissions[item.key];
                        return (
                          <div
                            key={item.key}
                            className={`text-xs px-2.5 py-1.5 rounded-md border flex items-center gap-2 ${
                              allowed
                                ? 'bg-white border-emerald-200 text-slate-800'
                                : 'bg-slate-50 border-slate-200 text-slate-400'
                            }`}
                          >
                            <span
                              className={`w-2 h-2 rounded-full shrink-0 ${
                                allowed ? 'bg-emerald-500' : 'bg-slate-300'
                              }`}
                            />
                            <span className="truncate">{item.label}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl border border-slate-200 bg-white flex flex-col justify-between gap-3">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Thống kê dữ liệu lớp
                      </div>
                      <div className="mt-3 grid grid-cols-2 gap-3 tabular-nums">
                        <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                          <div className="text-[11px] text-slate-500">Giáo án</div>
                          <div className="text-xl font-bold text-slate-900">{savedPlans.length}</div>
                        </div>
                        <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                          <div className="text-[11px] text-slate-500">Lớp học</div>
                          <div className="text-xl font-bold text-slate-900">{classes.length}</div>
                        </div>
                        <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                          <div className="text-[11px] text-slate-500">Học sinh</div>
                          <div className="text-xl font-bold text-slate-900">{students.length}</div>
                        </div>
                        <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                          <div className="text-[11px] text-slate-500">Video clip</div>
                          <div className="text-xl font-bold text-slate-900">
                            {Object.values(techniqueLinks).reduce((sum, arr) => sum + arr.length, 0)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cloud Lesson Plan Sync Section */}
                {permissions.canSyncLessonPlans || permissions.canEditLessonPlans ? (
                  <div className="rounded-xl border border-slate-200 overflow-hidden">
                    <div className="px-4 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-bold text-slate-900">
                          Đồng bộ Kế hoạch bài dạy lên Cloud
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {cloudLastSyncedAt
                            ? `Đồng bộ gần nhất: ${new Date(cloudLastSyncedAt).toLocaleString('vi-VN')} · ${cloudPlans.length} giáo án trên đám mây`
                            : 'Tự động lưu đám mây và chia sẻ bản xem cho học sinh.'}
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={cloudSyncStatus === 'syncing'}
                        onClick={() => void onForceCloudSync()}
                        className="px-3.5 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                      >
                        <RefreshCw
                          className={`w-3.5 h-3.5 ${cloudSyncStatus === 'syncing' ? 'animate-spin' : ''}`}
                        />
                        <span>
                          {cloudSyncStatus === 'syncing' ? 'Đang đồng bộ...' : 'Đồng bộ ngay'}
                        </span>
                      </button>
                    </div>

                    {cloudSyncError && (
                      <div className="px-4 py-2.5 bg-rose-50 border-b border-rose-200 text-xs text-rose-700 font-medium">
                        {cloudSyncError}
                      </div>
                    )}

                    <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
                      {savedPlans.length === 0 ? (
                        <div className="p-6 text-center text-xs text-slate-500">
                          Chưa có kế hoạch bài dạy nào được lưu.
                        </div>
                      ) : (
                        savedPlans.map((p) => {
                          const isInCloud = cloudPlans.some((cp) => cp.id === p.id);
                          return (
                            <div
                              key={p.id}
                              className="px-4 py-3 flex items-center justify-between gap-3 hover:bg-slate-50/70"
                            >
                              <div className="min-w-0">
                                <div className="text-xs font-bold text-slate-900 truncate">
                                  {p.ppctPeriod ? `Tiết ${p.ppctPeriod} · ` : ''}
                                  {p.lessonTitle}
                                </div>
                                <div className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-2">
                                  <span>{p.subjectName || 'Bóng rổ 10'}</span>
                                  <span>·</span>
                                  <span className={isInCloud ? 'text-emerald-700 font-medium' : 'text-amber-700'}>
                                    {isInCloud ? 'Đã đồng bộ Cloud' : 'Chờ đồng bộ'}
                                  </span>
                                </div>
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => {
                                    onOpenPlan(p);
                                    onClose();
                                  }}
                                  className="px-2.5 py-1.5 rounded-md border border-slate-200 hover:bg-slate-100 text-xs font-medium text-slate-700 flex items-center gap-1 cursor-pointer"
                                >
                                  <BookOpen className="w-3.5 h-3.5" />
                                  <span>Mở</span>
                                </button>
                                {permissions.canEditLessonPlans && (
                                  <button
                                    type="button"
                                    onClick={() => void onDeletePlan(p.id)}
                                    className="p-1.5 rounded-md border border-slate-200 hover:border-rose-300 hover:bg-rose-50 text-slate-500 hover:text-rose-600 cursor-pointer"
                                    title="Xóa giáo án"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-600 leading-relaxed">
                    Tài khoản <strong>Học sinh</strong> được cấp quyền xem giáo án, bài học kỹ thuật & video, theo dõi bài tập đánh giá Rubric / tiến độ 35 tuần, và đăng câu hỏi hoặc trả lời trên Diễn đàn. Nếu bạn là giáo viên cần quyền quản lý, vui lòng liên hệ Super Admin để được phân quyền.
                  </div>
                )}
              </div>
            )}

            {/* ==================== TAB 2: CLASS MANAGEMENT ==================== */}
            {effectiveTab === 'classes' && permissions.canManageClasses && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Tạo & quản lý danh sách lớp</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Quản lý các lớp THPT giảng dạy môn Giáo dục thể chất (Bóng rổ 10 / 11 / 12).
                  </p>
                </div>

                <form
                  onSubmit={handleSubmitClass}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
                >
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Tên lớp *
                    </label>
                    <input
                      type="text"
                      value={classNameInput}
                      onChange={(e) => setClassNameInput(e.target.value)}
                      placeholder="VD: 10A3"
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Khối
                    </label>
                    <select
                      value={classGradeInput}
                      onChange={(e) => setClassGradeInput(e.target.value as '10' | '11' | '12')}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    >
                      <option value="10">Khối 10</option>
                      <option value="11">Khối 11</option>
                      <option value="12">Khối 12</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Năm học
                    </label>
                    <input
                      type="text"
                      value={classYearInput}
                      onChange={(e) => setClassYearInput(e.target.value)}
                      placeholder="2025-2026"
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      GV phụ trách
                    </label>
                    <input
                      type="text"
                      value={classTeacherInput}
                      onChange={(e) => setClassTeacherInput(e.target.value)}
                      placeholder={accountName}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                  <div className="flex items-end gap-2">
                    <button
                      type="submit"
                      disabled={savingClass}
                      className="flex-1 px-3 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{editingClassId ? 'Lưu lớp' : 'Tạo lớp'}</span>
                    </button>
                    {editingClassId && (
                      <button
                        type="button"
                        onClick={resetClassForm}
                        className="px-2.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-medium text-slate-600 cursor-pointer"
                      >
                        Hủy
                      </button>
                    )}
                  </div>
                  <div className="sm:col-span-2 lg:col-span-5">
                    <input
                      type="text"
                      value={classNoteInput}
                      onChange={(e) => setClassNoteInput(e.target.value)}
                      placeholder="Ghi chú lớp (sân tập, ca học, đặc thù nhóm học sinh...)"
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                </form>

                <div className="border border-slate-200 rounded-xl overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                        <th className="py-2.5 px-3.5">Lớp</th>
                        <th className="py-2.5 px-3.5">Khối</th>
                        <th className="py-2.5 px-3.5">Năm học</th>
                        <th className="py-2.5 px-3.5">Sĩ số</th>
                        <th className="py-2.5 px-3.5">GV phụ trách</th>
                        <th className="py-2.5 px-3.5">Ghi chú</th>
                        <th className="py-2.5 px-3.5 text-right">Thao tác</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {classes.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="py-8 text-center text-slate-500">
                            Chưa có lớp học nào. Hãy tạo lớp đầu tiên ở biểu mẫu phía trên.
                          </td>
                        </tr>
                      ) : (
                        classes.map((cls) => {
                          const count = students.filter((s) => s.className === cls.name).length;
                          const isConfirming = confirmDeleteClassId === cls.id;
                          return (
                            <tr key={cls.id} className="hover:bg-slate-50/70">
                              <td className="py-2.5 px-3.5 font-bold text-slate-900">{cls.name}</td>
                              <td className="py-2.5 px-3.5 text-slate-700">Khối {cls.grade}</td>
                              <td className="py-2.5 px-3.5 text-slate-600 tabular-nums">
                                {cls.schoolYear}
                              </td>
                              <td className="py-2.5 px-3.5 font-semibold text-slate-900 tabular-nums">
                                {count} HS
                              </td>
                              <td className="py-2.5 px-3.5 text-slate-700">
                                {cls.teacherName || '—'}
                              </td>
                              <td className="py-2.5 px-3.5 text-slate-500 max-w-xs truncate">
                                {cls.note || '—'}
                              </td>
                              <td className="py-2.5 px-3.5 text-right">
                                <div className="inline-flex items-center gap-1.5">
                                  {permissions.canManageStudents && (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setStudentClassFilter(cls.name);
                                        setBulkTargetClass(cls.name);
                                        setActiveTab('students');
                                      }}
                                      className="px-2 py-1 rounded border border-slate-200 hover:bg-slate-100 text-[11px] font-medium text-slate-700 cursor-pointer"
                                    >
                                      Danh sách HS
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setEditingClassId(cls.id);
                                      setClassNameInput(cls.name);
                                      setClassGradeInput(cls.grade);
                                      setClassYearInput(cls.schoolYear);
                                      setClassTeacherInput(cls.teacherName || '');
                                      setClassNoteInput(cls.note || '');
                                    }}
                                    className="p-1.5 rounded border border-slate-200 hover:bg-slate-100 text-slate-600 cursor-pointer"
                                    title="Sửa lớp"
                                  >
                                    <Edit3 className="w-3.5 h-3.5" />
                                  </button>
                                  {isConfirming ? (
                                    <div className="inline-flex items-center gap-1">
                                      <button
                                        type="button"
                                        onClick={async () => {
                                          await onDeleteClass(cls.id);
                                          setConfirmDeleteClassId(null);
                                          onNotify(`Đã xóa lớp ${cls.name}.`);
                                        }}
                                        className="px-2 py-1 rounded bg-rose-600 text-white text-[11px] font-semibold cursor-pointer"
                                      >
                                        Xóa
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => setConfirmDeleteClassId(null)}
                                        className="px-2 py-1 rounded border border-slate-200 text-[11px] text-slate-600 cursor-pointer"
                                      >
                                        Hủy
                                      </button>
                                    </div>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteClassId(cls.id)}
                                      className="p-1.5 rounded border border-slate-200 hover:border-rose-300 hover:bg-rose-50 text-slate-500 hover:text-rose-600 cursor-pointer"
                                      title="Xóa lớp"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ==================== TAB 3: STUDENT MANAGEMENT (SINGLE + BULK) ==================== */}
            {effectiveTab === 'students' && permissions.canManageStudents && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      Danh sách học sinh ({filteredStudents.length}/{students.length})
                    </h3>
                    <p className="text-xs text-slate-500">
                      Hỗ trợ thêm, sửa, xóa riêng lẻ hoặc nhập & cập nhật hàng loạt theo lớp.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={openAddSingleStudent}
                      className="px-3 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <UserPlus className="w-3.5 h-3.5" />
                      <span>Thêm 1 học sinh</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBulkTargetClass(
                          studentClassFilter !== 'ALL'
                            ? studentClassFilter
                            : classes[0]?.name || '10A1'
                        );
                        setStudentPanelMode((prev) => (prev === 'bulk' ? 'none' : 'bulk'));
                      }}
                      className="px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Nhập hàng loạt</span>
                    </button>
                  </div>
                </div>

                {/* Single Add/Edit Drawer */}
                {studentPanelMode === 'single' && (
                  <form
                    onSubmit={handleSubmitSingleStudent}
                    className="p-4 rounded-xl border border-orange-200 bg-orange-50/40 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900">
                        {isEditingStudent ? 'Chỉnh sửa thông tin học sinh' : 'Thêm học sinh mới'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setStudentPanelMode('none')}
                        className="text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                      >
                        Đóng
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
                      <div className="lg:col-span-2">
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Họ và tên *
                        </label>
                        <input
                          type="text"
                          value={studentForm.fullName}
                          onChange={(e) =>
                            setStudentForm({ ...studentForm, fullName: e.target.value })
                          }
                          placeholder="Nguyễn Văn An"
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Lớp
                        </label>
                        <input
                          type="text"
                          list="eduplan-class-datalist"
                          value={studentForm.className}
                          onChange={(e) =>
                            setStudentForm({ ...studentForm, className: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs"
                        />
                        <datalist id="eduplan-class-datalist">
                          {classNamesList.map((cn) => (
                            <option key={cn} value={cn} />
                          ))}
                        </datalist>
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Giới tính
                        </label>
                        <select
                          value={studentForm.gender}
                          onChange={(e) =>
                            setStudentForm({
                              ...studentForm,
                              gender: e.target.value as 'Nam' | 'Nữ',
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs"
                        >
                          <option value="Nam">Nam</option>
                          <option value="Nữ">Nữ</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Chiều cao (cm)
                        </label>
                        <input
                          type="number"
                          min={110}
                          max={220}
                          value={studentForm.heightCm}
                          onChange={(e) =>
                            setStudentForm({
                              ...studentForm,
                              heightCm: Number(e.target.value) || 165,
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs tabular-nums"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Tay thuận
                        </label>
                        <select
                          value={studentForm.dominantHand}
                          onChange={(e) =>
                            setStudentForm({
                              ...studentForm,
                              dominantHand: e.target.value as 'Tay phải' | 'Tay trái',
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs"
                        >
                          <option value="Tay phải">Tay phải</option>
                          <option value="Tay trái">Tay trái</option>
                        </select>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Phân loại thể lực
                        </label>
                        <select
                          value={studentForm.fitnessTier}
                          onChange={(e) =>
                            setStudentForm({
                              ...studentForm,
                              fitnessTier: e.target.value as StudentProfile['fitnessTier'],
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs"
                        >
                          {FITNESS_TIERS.map((tier) => (
                            <option key={tier} value={tier}>
                              {tier}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Ghi chú giáo viên
                        </label>
                        <input
                          type="text"
                          value={studentForm.customNotes}
                          onChange={(e) =>
                            setStudentForm({ ...studentForm, customNotes: e.target.value })
                          }
                          placeholder="Ghi chú đặc điểm vận động, nhóm tập..."
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setStudentPanelMode('none')}
                        className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-600 cursor-pointer"
                      >
                        Hủy
                      </button>
                      <button
                        type="submit"
                        disabled={savingStudent}
                        className="px-4 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white text-xs font-semibold cursor-pointer"
                      >
                        {savingStudent ? 'Đang lưu...' : isEditingStudent ? 'Lưu thay đổi' : 'Thêm học sinh'}
                      </button>
                    </div>
                  </form>
                )}

                {/* Bulk Import Drawer */}
                {studentPanelMode === 'bulk' && (
                  <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/40 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-xs font-bold text-slate-900">
                          Nhập danh sách học sinh hàng loạt (Excel / Google Sheets / CSV)
                        </div>
                        <p className="text-[11px] text-slate-600">
                          Mỗi dòng 1 học sinh: <code>Họ và tên</code> hoặc{' '}
                          <code>Họ và tên, Nam/Nữ, Chiều cao, Tay phải/Tay trái, Ghi chú</code>
                        </p>
                      </div>
                      <label className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-1.5 cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Chọn file .CSV / .TXT</span>
                        <input
                          type="file"
                          accept=".csv,.txt"
                          onChange={handleCsvFileUpload}
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <label className="text-xs font-semibold text-slate-700">Nhập vào lớp:</label>
                      <input
                        type="text"
                        list="eduplan-bulk-class-list"
                        value={bulkTargetClass}
                        onChange={(e) => setBulkTargetClass(e.target.value)}
                        className="w-36 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold"
                      />
                      <datalist id="eduplan-bulk-class-list">
                        {classNamesList.map((cn) => (
                          <option key={cn} value={cn} />
                        ))}
                      </datalist>
                    </div>

                    <textarea
                      rows={5}
                      value={bulkRawText}
                      onChange={(e) => setBulkRawText(e.target.value)}
                      placeholder={
                        'Nguyễn Hoàng Nam, Nam, 172, Tay phải, Nhóm trưởng\nLê Thị Thu Trang, Nữ, 160, Tay trái\nPhạm Đức Anh'
                      }
                      className="w-full p-3 rounded-lg border border-slate-200 bg-white text-xs font-mono leading-relaxed focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs text-slate-600 tabular-nums">
                        Nhận diện hợp lệ:{' '}
                        <strong className="text-emerald-700">{parsedBulkPreview.length}</strong> học sinh
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setStudentPanelMode('none')}
                          className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-600 cursor-pointer"
                        >
                          Đóng
                        </button>
                        <button
                          type="button"
                          disabled={savingStudent || parsedBulkPreview.length === 0}
                          onClick={() => void handleBulkImportSubmit()}
                          className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-semibold cursor-pointer"
                        >
                          {savingStudent
                            ? 'Đang nhập...'
                            : `Nhập ${parsedBulkPreview.length} học sinh`}
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Filter & Search Bar */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <select
                    value={studentClassFilter}
                    onChange={(e) => setStudentClassFilter(e.target.value)}
                    className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-800"
                  >
                    <option value="ALL">Tất cả lớp ({students.length})</option>
                    {classNamesList.map((cn) => (
                      <option key={cn} value={cn}>
                        Lớp {cn} ({students.filter((s) => s.className === cn).length})
                      </option>
                    ))}
                  </select>
                  <div className="relative flex-1 min-w-[200px]">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={studentSearch}
                      onChange={(e) => setStudentSearch(e.target.value)}
                      placeholder="Tìm theo họ tên, lớp, ghi chú..."
                      className="w-full pl-8 pr-3 py-2 rounded-lg border border-slate-200 bg-white text-xs"
                    />
                  </div>
                </div>

                {/* Bulk Selection Action Bar */}
                {selectedStudentIds.size > 0 && (
                  <div className="p-3 rounded-xl border border-slate-300 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs font-bold text-slate-900 tabular-nums">
                      Đã chọn {selectedStudentIds.size} học sinh
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={bulkEditClass}
                        onChange={(e) => setBulkEditClass(e.target.value)}
                        className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs"
                      >
                        <option value="">Đổi lớp...</option>
                        {classNamesList.map((cn) => (
                          <option key={cn} value={cn}>
                            Chuyển sang {cn}
                          </option>
                        ))}
                      </select>
                      <select
                        value={bulkEditTier}
                        onChange={(e) => setBulkEditTier(e.target.value)}
                        className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs"
                      >
                        <option value="">Đổi thể lực...</option>
                        {FITNESS_TIERS.map((tier) => (
                          <option key={tier} value={tier}>
                            {tier}
                          </option>
                        ))}
                      </select>
                      <select
                        value={bulkEditHand}
                        onChange={(e) => setBulkEditHand(e.target.value)}
                        className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs"
                      >
                        <option value="">Đổi tay thuận...</option>
                        <option value="Tay phải">Tay phải</option>
                        <option value="Tay trái">Tay trái</option>
                      </select>
                      <button
                        type="button"
                        disabled={savingStudent}
                        onClick={() => void handleApplyBulkEdit()}
                        className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
                      >
                        Sửa hàng loạt
                      </button>
                      {confirmBulkDelete ? (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={savingStudent}
                            onClick={() => void handleConfirmBulkDelete()}
                            className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer"
                          >
                            Xác nhận xóa ({selectedStudentIds.size})
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmBulkDelete(false)}
                            className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-600 cursor-pointer"
                          >
                            Hủy
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmBulkDelete(true)}
                          className="px-3 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold cursor-pointer"
                        >
                          Xóa hàng loạt
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Students Table */}
                <div className="border border-slate-200 rounded-xl overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                        <th className="py-2.5 px-3 w-10">
                          <button
                            type="button"
                            onClick={toggleSelectAllFiltered}
                            aria-label="Chọn tất cả học sinh"
                            className="text-slate-600 hover:text-slate-900 cursor-pointer"
                          >
                            {allFilteredSelected ? (
                              <CheckSquare className="w-4 h-4 text-orange-600" />
                            ) : (
                              <Square className="w-4 h-4" />
                            )}
                          </button>
                        </th>
                        <th className="py-2.5 px-3">Họ và tên</th>
                        <th className="py-2.5 px-3">Lớp</th>
                        <th className="py-2.5 px-3">Giới</th>
                        <th className="py-2.5 px-3">Cao</th>
                        <th className="py-2.5 px-3">Tay thuận</th>
                        <th className="py-2.5 px-3">Thể lực</th>
                        <th className="py-2.5 px-3 text-right">Thao tác</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredStudents.length === 0 ? (
                        <tr>
                          <td colSpan={8} className="py-8 text-center text-slate-500">
                            Không có học sinh nào khớp bộ lọc hiện tại.
                          </td>
                        </tr>
                      ) : (
                        filteredStudents.map((stu) => {
                          const checked = selectedStudentIds.has(stu.id);
                          return (
                            <tr
                              key={stu.id}
                              className={checked ? 'bg-orange-50/50' : 'hover:bg-slate-50/70'}
                            >
                              <td className="py-2.5 px-3">
                                <button
                                  type="button"
                                  onClick={() => toggleSelectStudent(stu.id)}
                                  aria-label={`Chọn ${stu.fullName}`}
                                  className="text-slate-500 hover:text-slate-900 cursor-pointer"
                                >
                                  {checked ? (
                                    <CheckSquare className="w-4 h-4 text-orange-600" />
                                  ) : (
                                    <Square className="w-4 h-4" />
                                  )}
                                </button>
                              </td>
                              <td className="py-2.5 px-3 font-semibold text-slate-900">
                                {stu.fullName}
                                {stu.customNotes && (
                                  <div className="text-[11px] font-normal text-slate-500 truncate max-w-[220px]">
                                    {stu.customNotes}
                                  </div>
                                )}
                              </td>
                              <td className="py-2.5 px-3 font-medium text-slate-700">
                                {stu.className}
                              </td>
                              <td className="py-2.5 px-3 text-slate-600">{stu.gender}</td>
                              <td className="py-2.5 px-3 text-slate-700 tabular-nums">
                                {stu.heightCm} cm
                              </td>
                              <td className="py-2.5 px-3 text-slate-600">{stu.dominantHand}</td>
                              <td className="py-2.5 px-3 text-slate-700">{stu.fitnessTier}</td>
                              <td className="py-2.5 px-3 text-right">
                                <div className="inline-flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => openEditSingleStudent(stu)}
                                    className="p-1.5 rounded border border-slate-200 hover:bg-slate-100 text-slate-600 cursor-pointer"
                                    title="Sửa học sinh"
                                  >
                                    <Edit3 className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={async () => {
                                      await onDeleteStudent(stu.id);
                                      setSelectedStudentIds((prev) => {
                                        const next = new Set(prev);
                                        next.delete(stu.id);
                                        return next;
                                      });
                                      onNotify(`Đã xóa học sinh ${stu.fullName}.`);
                                    }}
                                    className="p-1.5 rounded border border-slate-200 hover:border-rose-300 hover:bg-rose-50 text-slate-500 hover:text-rose-600 cursor-pointer"
                                    title="Xóa học sinh"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ==================== TAB 4: TECHNIQUE VIDEO LINKS ==================== */}
            {effectiveTab === 'videos' && permissions.canManageVideos && selectedTechnique && (
              <div className="space-y-5">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Quản lý link video clip kỹ thuật SGK
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Đính kèm nhiều link video YouTube / Google Drive / MP4 cho từng chủ đề & bài tập kỹ thuật.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  {/* Topic Selector */}
                  <div className="lg:col-span-5 border border-slate-200 rounded-xl divide-y divide-slate-100 max-h-[420px] overflow-y-auto">
                    {ALL_TECHNIQUE_GUIDES.map((tech) => {
                      const count = (techniqueLinks[tech.id] || []).length;
                      const active = tech.id === selectedTechnique.id;
                      return (
                        <button
                          key={tech.id}
                          type="button"
                          onClick={() => {
                            setSelectedTechId(tech.id);
                            setEditingVideoId(null);
                            setVideoTitleInput('');
                            setVideoUrlInput('');
                          }}
                          className={`w-full px-3.5 py-3 text-left flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                            active ? 'bg-orange-50/70 text-orange-900' : 'hover:bg-slate-50 text-slate-700'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                              {tech.topic}
                            </div>
                            <div className="text-xs font-bold truncate">{tech.title}</div>
                          </div>
                          <span className="text-[11px] font-semibold tabular-nums px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-600 shrink-0">
                            {count} link
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Link Form & List */}
                  <div className="lg:col-span-7 space-y-4">
                    <form
                      onSubmit={handleSubmitVideoLink}
                      className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3"
                    >
                      <div className="text-xs font-bold text-slate-900">
                        {editingVideoId ? 'Sửa link video clip' : 'Thêm link video mới'} ·{' '}
                        <span className="text-orange-700">{selectedTechnique.title}</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {(
                          selectedTechnique.sgkDrills ||
                          selectedTechnique.phases.map((p) => p.label)
                        )
                          .slice(0, 4)
                          .map((drillLabel, i) => (
                            <button
                              key={i}
                              type="button"
                              onClick={() => setVideoTitleInput(drillLabel)}
                              className="px-2 py-1 rounded border border-slate-200 bg-white hover:border-orange-300 text-[11px] text-slate-700 cursor-pointer text-left"
                            >
                              + {drillLabel}
                            </button>
                          ))}
                      </div>
                      <input
                        type="text"
                        value={videoTitleInput}
                        onChange={(e) => setVideoTitleInput(e.target.value)}
                        placeholder="Tên bài tập / kỹ thuật minh họa (VD: Chạy đổi hướng ziczac qua nấm)"
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs"
                      />
                      <input
                        type="url"
                        value={videoUrlInput}
                        onChange={(e) => setVideoUrlInput(e.target.value)}
                        placeholder="Dán link YouTube, Google Drive hoặc MP4 (https://...)"
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs"
                      />
                      <div className="flex justify-end gap-2">
                        {editingVideoId && (
                          <button
                            type="button"
                            onClick={() => {
                              setEditingVideoId(null);
                              setVideoTitleInput('');
                              setVideoUrlInput('');
                            }}
                            className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-600 cursor-pointer"
                          >
                            Hủy
                          </button>
                        )}
                        <button
                          type="submit"
                          disabled={savingVideo}
                          className="px-3.5 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>{editingVideoId ? 'Cập nhật link' : 'Thêm link video'}</span>
                        </button>
                      </div>
                    </form>

                    <div className="border border-slate-200 rounded-xl divide-y divide-slate-100">
                      {activeTechLinks.length === 0 ? (
                        <div className="p-6 text-center text-xs text-slate-500">
                          Chưa có link video clip nào cho chủ đề này.
                        </div>
                      ) : (
                        activeTechLinks.map((link) => (
                          <div
                            key={link.id}
                            className="px-3.5 py-3 flex items-center justify-between gap-3 hover:bg-slate-50/70"
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-slate-900 truncate">
                                {link.title}
                              </div>
                              <a
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[11px] text-sky-700 hover:underline inline-flex items-center gap-1 truncate max-w-full"
                              >
                                <span className="truncate">{link.url}</span>
                                <ExternalLink className="w-3 h-3 shrink-0" />
                              </a>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingVideoId(link.id);
                                  setVideoTitleInput(link.title);
                                  setVideoUrlInput(link.url);
                                }}
                                className="p-1.5 rounded border border-slate-200 hover:bg-slate-100 text-slate-600 cursor-pointer"
                                title="Sửa link"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => void handleDeleteVideoLink(link.id)}
                                className="p-1.5 rounded border border-slate-200 hover:border-rose-300 hover:bg-rose-50 text-slate-500 hover:text-rose-600 cursor-pointer"
                                title="Xóa link"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== TAB 5: SUPER ADMIN RBAC MANAGEMENT ==================== */}
            {effectiveTab === 'rbac' && isSuperAdmin && (
              <div className="space-y-6">
                <div className="space-y-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      Phân quyền tài khoản người dùng (Super Admin)
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Cấp vai trò (Admin, Thành viên, Học sinh) và bật/tắt từng quyền chi tiết. Học sinh mặc định chỉ được xem bài học, đánh giá & đăng hỏi đáp trên Diễn đàn.
                    </p>
                  </div>

                  <div className="px-3.5 py-2.5 rounded-xl border border-orange-200 bg-orange-50/70 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 text-slate-800">
                      <Lock className="w-3.5 h-3.5 text-orange-700 shrink-0" />
                      <span>
                        Super Admin mặc định:{' '}
                        <strong className="font-bold text-slate-900">{SUPER_ADMIN_EMAIL}</strong>
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold text-orange-800">
                      Toàn quyền · Khóa cố định (Không chỉnh sửa)
                    </span>
                  </div>
                </div>

                {/* Pre-assign Role by Email */}
                <form
                  onSubmit={handleCreateInvite}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3"
                >
                  <div className="text-xs font-bold text-slate-900">
                    Cấp quyền trước theo Email (áp dụng ngay khi người dùng đăng nhập Google)
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="email"
                      value={inviteEmail}
                      onChange={(e) => setInviteEmail(e.target.value)}
                      placeholder="Nhập địa chỉ Gmail giáo viên / thành viên..."
                      className="sm:col-span-2 px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs"
                    />
                    <select
                      value={inviteRole}
                      onChange={(e) => {
                        const r = e.target.value as Exclude<UserRole, 'super_admin'>;
                        setInviteRole(r);
                        setInvitePerms(getDefaultPermissionsForRole(r));
                      }}
                      className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold"
                    >
                      <option value="admin">Admin</option>
                      <option value="member">Thành viên</option>
                      <option value="student">Học sinh</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                    {PERMISSION_ITEMS.map((item) => {
                      const lockedStudent =
                        inviteRole === 'student' && item.key !== 'canPostForum';
                      return (
                        <label
                          key={item.key}
                          className={`flex items-center gap-2 px-2.5 py-2 rounded-lg border text-xs ${
                            lockedStudent
                              ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                              : 'bg-white border-slate-200 text-slate-700 cursor-pointer'
                          }`}
                        >
                          <input
                            type="checkbox"
                            disabled={lockedStudent}
                            checked={Boolean(invitePerms[item.key])}
                            onChange={() =>
                              setInvitePerms((prev) => ({
                                ...prev,
                                [item.key]: !prev[item.key],
                              }))
                            }
                            className="accent-orange-600"
                          />
                          <span className="truncate">{item.label}</span>
                        </label>
                      );
                    })}
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={savingInvite}
                      className="px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white text-xs font-semibold cursor-pointer"
                    >
                      {savingInvite ? 'Đang lưu...' : 'Lưu phân quyền theo Email'}
                    </button>
                  </div>

                  {roleInvites.length > 0 && (
                    <div className="pt-2 border-t border-slate-200 space-y-1.5">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Danh sách Email đã cấp quyền trước ({roleInvites.length})
                      </div>
                      <div className="divide-y divide-slate-200 bg-white rounded-lg border border-slate-200">
                        {roleInvites.map((inv) => (
                          <div
                            key={inv.id}
                            className="px-3 py-2 flex items-center justify-between gap-2 text-xs"
                          >
                            <div className="min-w-0">
                              <span className="font-semibold text-slate-900">{inv.email}</span>
                              <span className="ml-2 text-[11px] font-semibold text-orange-700">
                                {ROLE_LABELS[inv.role]}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => void onDeleteRoleInvite(inv.id)}
                              className="p-1 rounded hover:bg-rose-50 text-slate-400 hover:text-rose-600 cursor-pointer"
                              title="Xóa phân quyền trước"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </form>

                {/* Registered Users List */}
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <div className="text-xs font-bold text-slate-900">
                        Tài khoản đã đăng nhập hệ thống ({filteredUsers.length}/{allUsers.length})
                      </div>
                      {selectableFilteredUsers.length > 0 && (
                        <button
                          type="button"
                          onClick={toggleSelectAllUsers}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
                        >
                          {allSelectableUsersSelected ? (
                            <CheckSquare className="w-3.5 h-3.5 text-orange-600" />
                          ) : (
                            <Square className="w-3.5 h-3.5 text-slate-400" />
                          )}
                          <span>
                            {allSelectableUsersSelected
                              ? 'Bỏ chọn tất cả'
                              : `Chọn tất cả (${selectableFilteredUsers.length})`}
                          </span>
                        </button>
                      )}
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <select
                        value={userRoleFilter}
                        onChange={(e) => setUserRoleFilter(e.target.value as 'ALL' | UserRole)}
                        className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700"
                      >
                        <option value="ALL">Tất cả vai trò</option>
                        <option value="super_admin">Super Admin</option>
                        <option value="admin">Admin</option>
                        <option value="member">Thành viên</option>
                        <option value="student">Học sinh</option>
                      </select>
                      <div className="relative w-56">
                        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={userSearch}
                          onChange={(e) => setUserSearch(e.target.value)}
                          placeholder="Tìm tên hoặc email..."
                          className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 text-xs"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Bulk User Actions Bar */}
                  {selectedManageableUids.length > 0 && (
                    <div className="p-4 rounded-xl border border-orange-200 bg-orange-50/70 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-900">
                            Đã chọn {selectedManageableUids.length} tài khoản
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedUserUids(new Set());
                              setConfirmBulkDeleteUsers(false);
                            }}
                            className="text-xs font-medium text-slate-500 hover:text-slate-800 underline cursor-pointer"
                          >
                            Bỏ chọn
                          </button>
                        </div>

                        <div className="flex items-center gap-2 flex-wrap">
                          <select
                            value={bulkUserRole}
                            onChange={(e) => {
                              const nextRole = e.target.value as Exclude<UserRole, 'super_admin'>;
                              setBulkUserRole(nextRole);
                              setBulkUserPerms(getDefaultPermissionsForRole(nextRole));
                            }}
                            className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-800"
                          >
                            <option value="admin">Gán vai trò: Admin</option>
                            <option value="member">Gán vai trò: Thành viên</option>
                            <option value="student">Gán vai trò: Học sinh</option>
                          </select>

                          <button
                            type="button"
                            disabled={applyingBulkUsers}
                            onClick={() => void handleApplyBulkUsersRole()}
                            className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>
                              {applyingBulkUsers ? 'Đang xử lý...' : 'Phân quyền hàng loạt'}
                            </span>
                          </button>

                          {!confirmBulkDeleteUsers ? (
                            <button
                              type="button"
                              disabled={applyingBulkUsers}
                              onClick={() => setConfirmBulkDeleteUsers(true)}
                              className="px-3 py-1.5 rounded-lg border border-rose-300 bg-white hover:bg-rose-50 disabled:opacity-50 text-rose-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Xóa hàng loạt ({selectedManageableUids.length})</span>
                            </button>
                          ) : (
                            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-rose-300 bg-rose-50 text-xs">
                              <span className="font-semibold text-rose-800">
                                Xác nhận xóa {selectedManageableUids.length} tài khoản?
                              </span>
                              <button
                                type="button"
                                disabled={applyingBulkUsers}
                                onClick={() => void handleConfirmBulkDeleteUsers()}
                                className="px-2.5 py-1 rounded bg-rose-600 hover:bg-rose-700 text-white font-semibold cursor-pointer"
                              >
                                Xóa ngay
                              </button>
                              <button
                                type="button"
                                disabled={applyingBulkUsers}
                                onClick={() => setConfirmBulkDeleteUsers(false)}
                                className="px-2 py-1 rounded border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 font-medium cursor-pointer"
                              >
                                Hủy
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 pt-2 border-t border-orange-200/70">
                        {PERMISSION_ITEMS.map((item) => {
                          const lockedStudent =
                            bulkUserRole === 'student' && item.key !== 'canPostForum';
                          return (
                            <label
                              key={item.key}
                              className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg border text-xs ${
                                lockedStudent
                                  ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                                  : 'bg-white border-orange-200/80 text-slate-700 cursor-pointer'
                              }`}
                            >
                              <input
                                type="checkbox"
                                disabled={lockedStudent}
                                checked={Boolean(bulkUserPerms[item.key])}
                                onChange={() =>
                                  setBulkUserPerms((prev) => ({
                                    ...prev,
                                    [item.key]: !prev[item.key],
                                  }))
                                }
                                className="accent-orange-600"
                              />
                              <span className="truncate">{item.label}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="space-y-3">
                    {filteredUsers.map((u) => {
                      const isLockedSA = isProtectedSuperAdmin(u);
                      const draft = getDraftForUser(u);
                      const isSaving = savingUserUid === u.uid;
                      const isDeleting = deletingUserUid === u.uid;
                      const isSelected = !isLockedSA && selectedUserUids.has(u.uid);
                      const isEditingName = editingUserNameUid === u.uid;
                      const isConfirmingDelete = confirmDeleteUserUid === u.uid;

                      return (
                        <div
                          key={u.uid}
                          className={`p-4 rounded-xl border space-y-3 transition-colors ${
                            isSelected
                              ? 'border-orange-300 bg-orange-50/30'
                              : 'border-slate-200 bg-white'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-start gap-2.5 min-w-0 flex-1">
                              {isLockedSA ? (
                                <div
                                  className="mt-0.5 w-5 h-5 rounded flex items-center justify-center text-orange-600 bg-orange-50 border border-orange-200 shrink-0"
                                  title="Super Admin mặc định được bảo vệ"
                                >
                                  <Lock className="w-3 h-3" />
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => toggleSelectUser(u)}
                                  className="mt-0.5 text-slate-500 hover:text-orange-600 cursor-pointer shrink-0"
                                  title={isSelected ? 'Bỏ chọn tài khoản' : 'Chọn tài khoản'}
                                >
                                  {isSelected ? (
                                    <CheckSquare className="w-4 h-4 text-orange-600" />
                                  ) : (
                                    <Square className="w-4 h-4 text-slate-400" />
                                  )}
                                </button>
                              )}

                              <div className="min-w-0 flex-1">
                                <div className="text-xs font-bold text-slate-900 flex items-center gap-2 flex-wrap">
                                  {!isLockedSA && isEditingName ? (
                                    <input
                                      type="text"
                                      value={draft.displayName}
                                      onChange={(e) => setDraftNameForUser(u, e.target.value)}
                                      maxLength={120}
                                      placeholder="Tên hiển thị..."
                                      className="px-2 py-1 rounded border border-orange-300 bg-white text-xs font-semibold text-slate-900 w-56"
                                    />
                                  ) : (
                                    <span>{draft.displayName || u.displayName}</span>
                                  )}
                                  <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                                    {ROLE_LABELS[u.role]}
                                  </span>
                                </div>
                                <div className="text-[11px] text-slate-500 truncate">{u.email}</div>
                              </div>
                            </div>

                            {isLockedSA ? (
                              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-700 bg-orange-50 border border-orange-200 px-2.5 py-1 rounded-lg">
                                <Lock className="w-3.5 h-3.5 shrink-0" />
                                Super Admin mặc định — Không chỉnh sửa · Không thể xóa
                              </span>
                            ) : (
                              <div className="flex items-center gap-2 flex-wrap">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setEditingUserNameUid((prev) => (prev === u.uid ? null : u.uid))
                                  }
                                  className={`p-1.5 rounded-lg border text-xs cursor-pointer ${
                                    isEditingName
                                      ? 'border-orange-300 bg-orange-50 text-orange-700'
                                      : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-600'
                                  }`}
                                  title="Sửa tên hiển thị"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                                <select
                                  value={draft.role}
                                  onChange={(e) =>
                                    setDraftRoleForUser(u, e.target.value as UserRole)
                                  }
                                  className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-800"
                                >
                                  <option value="admin">Admin</option>
                                  <option value="member">Thành viên</option>
                                  <option value="student">Học sinh</option>
                                </select>
                                <button
                                  type="button"
                                  disabled={isSaving || isDeleting}
                                  onClick={() => void handleSaveUserRole(u)}
                                  className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
                                >
                                  <Check className="w-3.5 h-3.5" />
                                  <span>{isSaving ? 'Đang lưu...' : 'Lưu'}</span>
                                </button>

                                {!isConfirmingDelete ? (
                                  <button
                                    type="button"
                                    disabled={isSaving || isDeleting}
                                    onClick={() => setConfirmDeleteUserUid(u.uid)}
                                    className="p-1.5 rounded-lg border border-slate-200 hover:border-rose-300 hover:bg-rose-50 disabled:opacity-50 text-slate-500 hover:text-rose-600 cursor-pointer"
                                    title="Xóa tài khoản này"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                ) : (
                                  <div className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-rose-300 bg-rose-50 text-xs">
                                    <button
                                      type="button"
                                      disabled={isDeleting}
                                      onClick={() => void handleDeleteSingleUser(u)}
                                      className="px-2 py-0.5 rounded bg-rose-600 hover:bg-rose-700 text-white font-semibold cursor-pointer"
                                    >
                                      {isDeleting ? 'Đang xóa...' : 'Xóa'}
                                    </button>
                                    <button
                                      type="button"
                                      disabled={isDeleting}
                                      onClick={() => setConfirmDeleteUserUid(null)}
                                      className="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
                                    >
                                      Hủy
                                    </button>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 pt-2 border-t border-slate-100">
                            {PERMISSION_ITEMS.map((item) => {
                              const lockedStudent =
                                draft.role === 'student' && item.key !== 'canPostForum';
                              const isDisabled = isLockedSA || lockedStudent;
                              const isChecked = isLockedSA
                                ? true
                                : Boolean(draft.permissions[item.key]);
                              return (
                                <label
                                  key={item.key}
                                  className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg border text-xs ${
                                    isDisabled
                                      ? 'bg-slate-50 border-slate-200 text-slate-500 cursor-not-allowed'
                                      : 'bg-white border-slate-200 text-slate-700 cursor-pointer hover:bg-slate-50'
                                  }`}
                                >
                                  <input
                                    type="checkbox"
                                    disabled={isDisabled}
                                    checked={isChecked}
                                    onChange={() => toggleDraftPermForUser(u, item.key)}
                                    className="accent-orange-600"
                                  />
                                  <span className="truncate">{item.label}</span>
                                </label>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
