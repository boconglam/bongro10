import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { User } from 'firebase/auth';
import {
  AlertTriangle,
  BookOpen,
  Check,
  ChevronDown,
  ClipboardCheck,
  Cloud,
  CloudUpload,
  Copy,
  Download,
  ExternalLink,
  FileDown,
  FileText,
  FolderOpen,
  HardDriveDownload,
  HardDriveUpload,
  History,
  LogOut,
  Plus,
  Printer,
  RefreshCw,
  Save,
  Send,
  Share2,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  buildPlanFromPPCTByGrade,
  buildStarterPlanForGradeTrack,
  getCurriculumOutlineByGrade,
  getLessonAssessmentPackage,
  getMilestoneTagLabel,
  getPPCTPeriodsByGrade,
  hasFullPPCTForGrade,
  resolveThptGrade,
  SUBJECT_PRESETS,
  THPT_GRADE_TRACKS,
} from '../data/basketball10Curriculum';
import {
  DRIVE_REPO_FOLDER_NAME,
  DriveAuthExpiredError,
  DriveFolderInfo,
  DriveLessonFile,
  deleteDriveFile,
  ensureDriveRepoFolder,
  getAccessToken,
  googleSignIn,
  initAuth,
  listDriveLessons,
  loadDriveLesson,
  logout as googleLogout,
  saveLessonDocxToDrive,
  saveLessonJsonToDrive,
} from '../services/googleDrive';
import { LayoutStyle, LessonPlan } from '../types';
import {
  AppBackupData,
  downloadSingleLessonJson,
  FullBackupEnvelope,
  inspectBackupFile,
  loadLocalSafetySnapshot,
  ParsedComputerBackup,
} from '../utils/backupRestore';
import { exportLessonPlanToDocx } from '../utils/docxExport';
import { GoogleSignInButton } from './GoogleSignInButton';
import { LessonPreviewSheet } from './LessonPreviewSheet';

import { CloudSyncStatus } from './TopBar';

interface LessonEditorWorkspaceProps {
  plan: LessonPlan;
  savedPlans: LessonPlan[];
  onChangePlan: (updated: LessonPlan) => void;
  onSavePlan: (planToSave: LessonPlan) => Promise<LessonPlan>;
  onDeletePlan: (id: string) => Promise<void>;
  onSharePlan: (planToShare: LessonPlan) => Promise<string>;
  onOpenSharePreview: (shareId: string) => void;
  onExportPdf: () => void;
  onDownloadPdf: () => void;
  exportingPdf?: boolean;
  onExportFullBackup: () => Promise<string>;
  onRestoreBackup: (
    payload: FullBackupEnvelope | AppBackupData,
    mode: 'merge' | 'replace'
  ) => Promise<void>;
  cloudUser?: User | null;
  cloudPlans?: LessonPlan[];
  cloudSyncStatus?: CloudSyncStatus;
  cloudLastSyncedAt?: string | null;
  cloudSyncError?: string | null;
  isSigningInCloud?: boolean;
  cloudModalRequestNonce?: number;
  onCloudSignIn?: () => Promise<void>;
  onCloudSignOut?: () => Promise<void>;
  onForceCloudSync?: () => Promise<void>;
  canEdit?: boolean;
  canSync?: boolean;
  onNotify: (msg: string, isError?: boolean) => void;
}

export const LessonEditorWorkspace: React.FC<LessonEditorWorkspaceProps> = ({
  plan,
  savedPlans,
  onChangePlan,
  onSavePlan,
  onDeletePlan,
  onSharePlan,
  onOpenSharePreview,
  onExportPdf,
  onDownloadPdf,
  exportingPdf = false,
  onExportFullBackup,
  onRestoreBackup,
  cloudUser = null,
  cloudPlans = [],
  cloudSyncStatus = 'idle',
  cloudLastSyncedAt = null,
  cloudSyncError = null,
  isSigningInCloud = false,
  cloudModalRequestNonce = 0,
  onCloudSignIn,
  onCloudSignOut,
  onForceCloudSync,
  canEdit = true,
  canSync = true,
  onNotify,
}) => {
  const [mobilePane, setMobilePane] = useState<'editor' | 'preview'>('editor');
  const [selectedPPCT, setSelectedPPCT] = useState<number>(plan.ppctPeriod || 1);
  const [selectedOutlineTopicId, setSelectedOutlineTopicId] = useState<string>('all');
  const [selectedOutlineLessonId, setSelectedOutlineLessonId] = useState<string>('all');
  const [showCurriculumModal, setShowCurriculumModal] = useState(false);
  const [curriculumModalTab, setCurriculumModalTab] = useState<'outline' | 'ppct'>('outline');
  const [ppctSearch, setPpctSearch] = useState('');
  const [showRepoModal, setShowRepoModal] = useState(false);
  const [repoTab, setRepoTab] = useState<'cloud' | 'local' | 'drive' | 'backup'>('local');
  const [showAiModal, setShowAiModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareUrl, setShareUrl] = useState('');
  const [shareIdActive, setShareIdActive] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [repoSearch, setRepoSearch] = useState('');

  const [aiNotes, setAiNotes] = useState('');
  const [aiGenerating, setAiGenerating] = useState(false);
  const [savingPlan, setSavingPlan] = useState(false);
  const [showSaveMenu, setShowSaveMenu] = useState(false);
  const [autoDownloadBackupOnSave, setAutoDownloadBackupOnSave] = useState(false);
  const saveMenuRef = useRef<HTMLDivElement | null>(null);
  const backupFileInputRef = useRef<HTMLInputElement | null>(null);

  // Computer backup & restore states
  const [exportingBackup, setExportingBackup] = useState(false);
  const [restoringBackup, setRestoringBackup] = useState(false);
  const [pendingRestore, setPendingRestore] = useState<ParsedComputerBackup | null>(null);
  const [restoreMode, setRestoreMode] = useState<'merge' | 'replace'>('merge');
  const [browserSnapshot, setBrowserSnapshot] = useState<FullBackupEnvelope | null>(null);

  // Google Drive repository states
  const [driveUser, setDriveUser] = useState<User | null>(null);
  const [needsDriveAuth, setNeedsDriveAuth] = useState(true);
  const [isSigningInDrive, setIsSigningInDrive] = useState(false);
  const [driveFolder, setDriveFolder] = useState<DriveFolderInfo | null>(null);
  const [driveFiles, setDriveFiles] = useState<DriveLessonFile[]>([]);
  const [driveLoading, setDriveLoading] = useState(false);
  const [driveSearch, setDriveSearch] = useState('');
  const [driveBusyAction, setDriveBusyAction] = useState<string | null>(null);
  const [driveConfirm, setDriveConfirm] = useState<{
    type: 'overwrite-json' | 'overwrite-docx' | 'delete';
    targetFile: DriveLessonFile;
  } | null>(null);

  const loadDriveWorkspace = useCallback(
    async (explicitToken?: string) => {
      const token = explicitToken || (await getAccessToken());
      if (!token) {
        setNeedsDriveAuth(true);
        return;
      }
      setDriveLoading(true);
      try {
        const folder = await ensureDriveRepoFolder(token);
        const files = await listDriveLessons(token, folder.id);
        setDriveFolder(folder);
        setDriveFiles(files);
        setNeedsDriveAuth(false);
      } catch (err) {
        if (err instanceof DriveAuthExpiredError) {
          setNeedsDriveAuth(true);
        }
        onNotify(
          err instanceof Error ? err.message : 'Không thể đồng bộ Google Drive.',
          true
        );
      } finally {
        setDriveLoading(false);
      }
    },
    [onNotify]
  );

  useEffect(() => {
    const unsubscribe = initAuth(
      (user, token) => {
        setDriveUser(user);
        setNeedsDriveAuth(false);
        void loadDriveWorkspace(token);
      },
      (user) => {
        setDriveUser(user);
        setNeedsDriveAuth(true);
        setDriveFolder(null);
        setDriveFiles([]);
      }
    );
    return () => unsubscribe();
  }, [loadDriveWorkspace]);

  useEffect(() => {
    if (cloudModalRequestNonce > 0) {
      setRepoTab('cloud');
      setShowRepoModal(true);
    }
  }, [cloudModalRequestNonce]);

  const activeGradeTrack = useMemo(() => {
    const g = resolveThptGrade(plan.gradeLevel, plan.subjectName);
    return THPT_GRADE_TRACKS.find((t) => t.grade === g) || THPT_GRADE_TRACKS[0];
  }, [plan.gradeLevel, plan.subjectName]);

  const activeGrade = activeGradeTrack.grade;
  const isFullPPCTGrade = hasFullPPCTForGrade(activeGrade);

  const activeCurriculumOutline = useMemo(
    () => getCurriculumOutlineByGrade(activeGrade),
    [activeGrade]
  );

  const activePPCTPeriods = useMemo(
    () => getPPCTPeriodsByGrade(activeGrade),
    [activeGrade]
  );

  useEffect(() => {
    setSelectedOutlineTopicId('all');
    setSelectedOutlineLessonId('all');
  }, [activeGrade]);

  useEffect(() => {
    if (plan.ppctPeriod) {
      setSelectedPPCT(plan.ppctPeriod);
      if (selectedOutlineTopicId !== 'all') {
        const meta = activePPCTPeriods.find((p) => p.period === plan.ppctPeriod);
        if (meta) {
          setSelectedOutlineTopicId(meta.topicId);
          setSelectedOutlineLessonId(meta.outlineLessonId);
        }
      }
    }
  }, [plan.id, plan.ppctPeriod, selectedOutlineTopicId, activePPCTPeriods]);

  const minsPerPeriod = plan.educationLevel === 'tieu_hoc' ? 35 : 45;
  const targetDuration = (plan.periodCount || 1) * minsPerPeriod;
  const totalDuration = useMemo(
    () => plan.activities.reduce((sum, a) => sum + (Number(a.duration) || 0), 0),
    [plan.activities]
  );

  const currentPPCTMeta = useMemo(
    () => activePPCTPeriods.find((p) => p.period === selectedPPCT) || activePPCTPeriods[0],
    [activePPCTPeriods, selectedPPCT]
  );

  const activeAssessmentPackage = useMemo(
    () => getLessonAssessmentPackage(plan),
    [plan]
  );

  const activeOutlineTopic = useMemo(
    () =>
      selectedOutlineTopicId === 'all'
        ? null
        : activeCurriculumOutline.find((t) => t.id === selectedOutlineTopicId) || null,
    [activeCurriculumOutline, selectedOutlineTopicId]
  );

  const availableLessons = useMemo(() => {
    if (!activeOutlineTopic) {
      return activeCurriculumOutline.flatMap((t) => t.lessons);
    }
    return activeOutlineTopic.lessons;
  }, [activeCurriculumOutline, activeOutlineTopic]);

  const activeOutlineLesson = useMemo(
    () =>
      selectedOutlineLessonId === 'all'
        ? null
        : availableLessons.find((l) => l.id === selectedOutlineLessonId) || availableLessons[0] || null,
    [availableLessons, selectedOutlineLessonId]
  );

  const ppctItemsForSelectedLesson = useMemo(() => {
    if (activeOutlineLesson) {
      const allowed = new Set(activeOutlineLesson.ppctPeriods);
      return activePPCTPeriods.filter((p) => allowed.has(p.period));
    }
    if (activeOutlineTopic) {
      const allowed = new Set(activeOutlineTopic.lessons.flatMap((l) => l.ppctPeriods));
      return activePPCTPeriods.filter((p) => allowed.has(p.period));
    }
    return activePPCTPeriods;
  }, [activeOutlineLesson, activeOutlineTopic, activePPCTPeriods]);

  const filteredPPCTModalRows = useMemo(() => {
    const q = ppctSearch.trim().toLowerCase();
    if (!q) return activePPCTPeriods;
    return activePPCTPeriods.filter(
      (p) =>
        p.ppctTitle.toLowerCase().includes(q) ||
        p.outlineTopicTitle.toLowerCase().includes(q) ||
        p.outlineLessonTitle.toLowerCase().includes(q) ||
        `tiết ${p.period}`.includes(q) ||
        `tuần ${p.week}`.includes(q)
    );
  }, [activePPCTPeriods, ppctSearch]);

  const handleFieldChange = <K extends keyof LessonPlan>(key: K, val: LessonPlan[K]) => {
    onChangePlan({
      ...plan,
      [key]: val,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleGradeTrackChange = (grade: '10' | '11' | '12') => {
    const targetPeriod = grade === activeGrade ? selectedPPCT || 1 : 1;
    setSelectedPPCT(targetPeriod);
    setSelectedOutlineTopicId('all');
    setSelectedOutlineLessonId('all');
    const fresh = buildPlanFromPPCTByGrade(grade, targetPeriod, {
      educationLevel: 'thpt',
      subjectName: `Giáo dục thể chất (Bóng rổ ${grade})`,
      layoutStyle: plan.layoutStyle,
      schoolName: plan.schoolName,
      teacherName: plan.teacherName,
    });
    fresh.departmentName = plan.departmentName;
    fresh.approverName = plan.approverName;
    onChangePlan(fresh);
    onNotify(`Đã chuyển sang chương trình đầy đủ Bóng rổ ${grade} (70 tiết PPCT · KNTT).`);
  };

  const handleLoadGradeStarterTopic = (grade: '11' | '12', topicId: string) => {
    const fresh = buildStarterPlanForGradeTrack(grade, topicId, {
      layoutStyle: plan.layoutStyle,
      schoolName: plan.schoolName,
      teacherName: plan.teacherName,
    });
    fresh.departmentName = plan.departmentName;
    fresh.approverName = plan.approverName;
    onChangePlan(fresh);
    onNotify(`Đã nạp khung bài mẫu Bóng rổ ${grade} chuẩn CV 5512.`);
  };

  const handleSubjectPresetChange = (subjectName: string) => {
    const preset = SUBJECT_PRESETS.find((s) => s.name === subjectName);
    if (!preset) {
      handleFieldChange('subjectName', subjectName);
      return;
    }
    const inferredGrade = subjectName.includes('11')
      ? '11'
      : subjectName.includes('12')
        ? '12'
        : subjectName.includes('10')
          ? '10'
          : plan.gradeLevel || '10';
    onChangePlan({
      ...plan,
      educationLevel: 'thpt',
      gradeLevel: inferredGrade,
      subjectName: preset.name,
      departmentName: preset.department,
      objSpecificComp: preset.specificCompTemplate,
      equipTeacher: preset.equipTeacherDefault,
      equipStudent: preset.equipStudentDefault,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleLoadPPCTPeriod = (periodNum: number, syncOutline = true) => {
    const targetGrade = activeGrade;
    const targetPeriods = getPPCTPeriodsByGrade(targetGrade);
    setSelectedPPCT(periodNum);
    if (syncOutline) {
      const meta = targetPeriods.find((p) => p.period === periodNum);
      if (meta) {
        setSelectedOutlineTopicId(meta.topicId);
        setSelectedOutlineLessonId(meta.outlineLessonId);
      }
    }
    const fresh = buildPlanFromPPCTByGrade(targetGrade, periodNum, {
      educationLevel: 'thpt',
      subjectName: `Giáo dục thể chất (Bóng rổ ${targetGrade})`,
      layoutStyle: plan.layoutStyle,
      schoolName: plan.schoolName,
      teacherName: plan.teacherName,
    });
    fresh.departmentName = plan.departmentName;
    fresh.approverName = plan.approverName;
    onChangePlan(fresh);
    onNotify(
      `Đã nạp nội dung chuẩn Bóng rổ ${targetGrade} — Tiết ${periodNum} (Tuần ${Math.ceil(periodNum / 2)}) từ PPCT 70 tiết.`
    );
  };

  const handleOutlineTopicSelect = (topicId: string) => {
    setSelectedOutlineTopicId(topicId);
    if (topicId === 'all') {
      setSelectedOutlineLessonId('all');
      return;
    }
    const topic = activeCurriculumOutline.find((t) => t.id === topicId);
    if (topic && topic.lessons.length > 0) {
      const firstLesson = topic.lessons[0];
      setSelectedOutlineLessonId(firstLesson.id);
      const firstPeriod = firstLesson.ppctPeriods[0] || 1;
      handleLoadPPCTPeriod(firstPeriod, false);
    }
  };

  const handleOutlineLessonSelect = (lessonId: string) => {
    setSelectedOutlineLessonId(lessonId);
    if (lessonId === 'all') return;
    const lesson = availableLessons.find((l) => l.id === lessonId);
    if (lesson && lesson.ppctPeriods.length > 0) {
      handleLoadPPCTPeriod(lesson.ppctPeriods[0], false);
    }
  };

  const handleActivityChange = (
    idx: number,
    field: keyof LessonPlan['activities'][number],
    value: string | number
  ) => {
    const next = [...plan.activities];
    next[idx] = { ...next[idx], [field]: value };
    handleFieldChange('activities', next);
  };

  const handleAddActivity = () => {
    const nextNum = plan.activities.length + 1;
    handleFieldChange('activities', [
      ...plan.activities,
      {
        id: `act_${Date.now()}`,
        title: `Hoạt động ${nextNum}: Hoạt động bổ sung`,
        duration: 5,
        objective: '- Nêu mục tiêu hoạt động.',
        content: '- Nêu nội dung hoạt động.',
        product: '- Nêu sản phẩm học tập của học sinh.',
        step1: '- GV chuyển giao nhiệm vụ cho học sinh.',
        step2: '- HS thực hiện nhiệm vụ theo nhóm/cá nhân.',
        step3: '- HS báo cáo kết quả thực hiện.',
        step4: '- GV nhận xét, chuẩn hóa kiến thức/kĩ năng.',
      },
    ]);
  };

  const handleRemoveActivity = (idx: number) => {
    if (plan.activities.length <= 1) return;
    handleFieldChange(
      'activities',
      plan.activities.filter((_, i) => i !== idx)
    );
  };

  useEffect(() => {
    if (!showSaveMenu) return;
    const handleClickOutside = (ev: MouseEvent) => {
      if (saveMenuRef.current && !saveMenuRef.current.contains(ev.target as Node)) {
        setShowSaveMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showSaveMenu]);

  useEffect(() => {
    if (showRepoModal && repoTab === 'backup') {
      setBrowserSnapshot(loadLocalSafetySnapshot());
    }
  }, [showRepoModal, repoTab, savedPlans.length]);

  const handleSave = async (forceDownloadBackup = false) => {
    try {
      setSavingPlan(true);
      setShowSaveMenu(false);
      const saved = await onSavePlan(plan);
      if (forceDownloadBackup || autoDownloadBackupOnSave) {
        const fileName = downloadSingleLessonJson(saved);
        onNotify(`Đã lưu giáo án và tải file sao lưu "${fileName}" về máy tính.`);
      } else {
        onNotify('Đã lưu giáo án vào Kho bài giảng trực tuyến.');
      }
    } catch (e) {
      onNotify(e instanceof Error ? e.message : 'Lỗi khi lưu giáo án.', true);
    } finally {
      setSavingPlan(false);
    }
  };

  const handleDownloadFullBackup = async () => {
    try {
      setExportingBackup(true);
      setShowSaveMenu(false);
      const fileName = await onExportFullBackup();
      onNotify(`Đã lưu tệp sao lưu toàn bộ dữ liệu "${fileName}" về máy tính.`);
    } catch (e) {
      onNotify(e instanceof Error ? e.message : 'Không thể xuất tệp sao lưu.', true);
    } finally {
      setExportingBackup(false);
    }
  };

  const handleSelectBackupFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const parsed = await inspectBackupFile(file);
      setPendingRestore(parsed);
      setRestoreMode('merge');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Không thể đọc tệp sao lưu.', true);
    }
  };

  const handleConfirmSingleLessonRestore = async (alsoSaveToRepo: boolean) => {
    if (!pendingRestore || pendingRestore.kind !== 'single-lesson') return;
    try {
      setRestoringBackup(true);
      const importedPlan: LessonPlan = {
        ...pendingRestore.plan,
        updatedAt: new Date().toISOString(),
      };
      if (alsoSaveToRepo) {
        const saved = await onSavePlan(importedPlan);
        onChangePlan(saved);
        onNotify(`Đã khôi phục giáo án "${saved.lessonTitle}" vào trình soạn thảo và Kho trực tuyến.`);
      } else {
        onChangePlan(importedPlan);
        onNotify(`Đã mở giáo án "${importedPlan.lessonTitle}" từ tệp trên máy tính.`);
      }
      setPendingRestore(null);
      setShowRepoModal(false);
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Lỗi khi mở tệp giáo án.', true);
    } finally {
      setRestoringBackup(false);
    }
  };

  const handleConfirmFullRestore = async () => {
    if (!pendingRestore || pendingRestore.kind !== 'full-backup') return;
    try {
      setRestoringBackup(true);
      await onRestoreBackup(pendingRestore.payload, restoreMode);
      setPendingRestore(null);
      onNotify(
        restoreMode === 'replace'
          ? 'Đã khôi phục toàn bộ dữ liệu từ tệp sao lưu trên máy tính.'
          : 'Đã gộp và khôi phục dữ liệu thành công từ tệp sao lưu.'
      );
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Khôi phục dữ liệu thất bại.', true);
    } finally {
      setRestoringBackup(false);
    }
  };

  const handleRestoreBrowserSnapshot = async () => {
    if (!browserSnapshot) return;
    try {
      setRestoringBackup(true);
      await onRestoreBackup(browserSnapshot, 'merge');
      onNotify('Đã khôi phục bản lưu tạm gần nhất từ trình duyệt.');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Không thể khôi phục bản lưu tạm.', true);
    } finally {
      setRestoringBackup(false);
    }
  };

  const handleShareClick = async () => {
    try {
      const shareId = await onSharePlan(plan);
      const url = `${window.location.origin}/?share=${shareId}`;
      setShareIdActive(shareId);
      setShareUrl(url);
      setCopiedLink(false);
      setShowShareModal(true);
    } catch (e) {
      onNotify(e instanceof Error ? e.message : 'Không thể tạo liên kết chia sẻ.', true);
    }
  };

  const handleCopyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      onNotify('Đã sao chép liên kết chia sẻ.');
    } catch {
      onNotify('Không thể tự động sao chép, vui lòng sao chép thủ công.', true);
    }
  };

  const handleRunAiLessonPlan = async () => {
    try {
      setAiGenerating(true);
      const res = await fetch('/api/ai/lesson-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lessonTitle: plan.lessonTitle,
          subjectName: plan.subjectName,
          gradeLevel: plan.gradeLevel,
          educationLevel: plan.educationLevel,
          periodCount: plan.periodCount,
          focusNotes:
            aiNotes.trim() ||
            (plan.subjectName.includes('Bóng rổ')
              ? `Theo PPCT Bóng rổ ${activeGrade} Tiết ${selectedPPCT}: ${currentPPCTMeta.objectives}. Trò chơi khởi động: ${currentPPCTMeta.warmupGame || 'Theo nhóm'}.`
              : 'Giáo dục thể chất THPT chuẩn Công văn 5512/BGDĐT-GDTrH.'),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'AI không thể phản hồi.');
      }
      onChangePlan({
        ...plan,
        objKnowledge: data.objKnowledge || plan.objKnowledge,
        objGeneralComp: data.objGeneralComp || plan.objGeneralComp,
        objSpecificComp: data.objSpecificComp || plan.objSpecificComp,
        objDigitalAiComp: data.objDigitalAiComp || plan.objDigitalAiComp,
        objQualities: data.objQualities || plan.objQualities,
        equipTeacher: data.equipTeacher || plan.equipTeacher,
        equipStudent: data.equipStudent || plan.equipStudent,
        activities: Array.isArray(data.activities)
          ? data.activities.map((a: LessonPlan['activities'][number], i: number) => ({
              ...a,
              id: `act_ai_${Date.now()}_${i}`,
            }))
          : plan.activities,
        updatedAt: new Date().toISOString(),
      });
      setShowAiModal(false);
      onNotify('AI đã biên soạn xong giáo án chuẩn Công văn 5512.');
    } catch (e) {
      onNotify(e instanceof Error ? e.message : 'Lỗi khi gọi AI soạn giáo án.', true);
    } finally {
      setAiGenerating(false);
    }
  };

  const filteredSavedPlans = useMemo(() => {
    const q = repoSearch.trim().toLowerCase();
    if (!q) return savedPlans;
    return savedPlans.filter(
      (p) =>
        p.lessonTitle.toLowerCase().includes(q) ||
        p.subjectName.toLowerCase().includes(q) ||
        p.teacherName.toLowerCase().includes(q)
    );
  }, [savedPlans, repoSearch]);

  const filteredCloudPlans = useMemo(() => {
    const q = repoSearch.trim().toLowerCase();
    if (!q) return cloudPlans;
    return cloudPlans.filter(
      (p) =>
        p.lessonTitle.toLowerCase().includes(q) ||
        p.subjectName.toLowerCase().includes(q) ||
        p.teacherName.toLowerCase().includes(q)
    );
  }, [cloudPlans, repoSearch]);

  const filteredDriveFiles = useMemo(() => {
    const q = driveSearch.trim().toLowerCase();
    if (!q) return driveFiles;
    return driveFiles.filter((f) => {
      const title = f.appProperties?.lessonTitle || f.name;
      const subject = f.appProperties?.subjectName || '';
      const teacher = f.appProperties?.teacherName || '';
      return (
        f.name.toLowerCase().includes(q) ||
        title.toLowerCase().includes(q) ||
        subject.toLowerCase().includes(q) ||
        teacher.toLowerCase().includes(q)
      );
    });
  }, [driveFiles, driveSearch]);

  const handleDriveSignIn = async () => {
    setIsSigningInDrive(true);
    try {
      const res = await googleSignIn();
      setDriveUser(res.user);
      setNeedsDriveAuth(false);
      await loadDriveWorkspace(res.accessToken);
      onNotify(`Đã kết nối Google Drive (${res.user.email || res.user.displayName || 'Google'}).`);
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : 'Đăng nhập Google thất bại hoặc đã bị hủy.',
        true
      );
    } finally {
      setIsSigningInDrive(false);
    }
  };

  const handleDriveLogout = async () => {
    await googleLogout();
    setDriveUser(null);
    setNeedsDriveAuth(true);
    setDriveFolder(null);
    setDriveFiles([]);
    onNotify('Đã ngắt kết nối Google Drive.');
  };

  const ensureDriveReady = async (): Promise<{ token: string; folderId: string } | null> => {
    const token = await getAccessToken();
    if (!token) {
      setNeedsDriveAuth(true);
      setRepoTab('drive');
      setShowRepoModal(true);
      onNotify('Vui lòng đăng nhập Google để lưu giáo án vào Google Drive.');
      return null;
    }
    if (driveFolder) {
      return { token, folderId: driveFolder.id };
    }
    const folder = await ensureDriveRepoFolder(token);
    setDriveFolder(folder);
    return { token, folderId: folder.id };
  };

  const handleRequestSaveJsonToDrive = async () => {
    try {
      const ctx = await ensureDriveReady();
      if (!ctx) return;

      const latestFiles =
        driveFiles.length > 0 ? driveFiles : await listDriveLessons(ctx.token, ctx.folderId);
      if (driveFiles.length === 0) setDriveFiles(latestFiles);

      const existing = latestFiles.find(
        (f) =>
          (f.appProperties?.fileKind === 'json' || f.name.endsWith('.eduplan.json')) &&
          (f.appProperties?.eduplanId === plan.id ||
            (f.appProperties?.lessonTitle &&
              f.appProperties.lessonTitle.trim().toLowerCase() ===
                plan.lessonTitle.trim().toLowerCase()))
      );

      if (existing) {
        setDriveConfirm({ type: 'overwrite-json', targetFile: existing });
        return;
      }

      setDriveBusyAction('save-json');
      const created = await saveLessonJsonToDrive(ctx.token, ctx.folderId, plan);
      setDriveFiles((prev) => [created, ...prev.filter((f) => f.id !== created.id)]);
      onNotify(`Đã lưu "${created.name}" vào Google Drive (${DRIVE_REPO_FOLDER_NAME}).`);
    } catch (err) {
      if (err instanceof DriveAuthExpiredError) {
        setNeedsDriveAuth(true);
        setRepoTab('drive');
        setShowRepoModal(true);
      }
      onNotify(err instanceof Error ? err.message : 'Lỗi khi lưu lên Google Drive.', true);
    } finally {
      setDriveBusyAction(null);
    }
  };

  const handleRequestSaveDocxToDrive = async () => {
    try {
      const ctx = await ensureDriveReady();
      if (!ctx) return;

      const latestFiles =
        driveFiles.length > 0 ? driveFiles : await listDriveLessons(ctx.token, ctx.folderId);
      if (driveFiles.length === 0) setDriveFiles(latestFiles);

      const existing = latestFiles.find(
        (f) =>
          (f.appProperties?.fileKind === 'docx' || f.name.endsWith('.docx')) &&
          (f.appProperties?.eduplanId === plan.id ||
            (f.appProperties?.lessonTitle &&
              f.appProperties.lessonTitle.trim().toLowerCase() ===
                plan.lessonTitle.trim().toLowerCase()))
      );

      if (existing) {
        setDriveConfirm({ type: 'overwrite-docx', targetFile: existing });
        return;
      }

      setDriveBusyAction('save-docx');
      const created = await saveLessonDocxToDrive(ctx.token, ctx.folderId, plan);
      setDriveFiles((prev) => [created, ...prev.filter((f) => f.id !== created.id)]);
      onNotify(`Đã lưu bản Word "${created.name}" lên Google Drive.`);
    } catch (err) {
      if (err instanceof DriveAuthExpiredError) {
        setNeedsDriveAuth(true);
      }
      onNotify(err instanceof Error ? err.message : 'Lỗi khi tải bản Word lên Drive.', true);
    } finally {
      setDriveBusyAction(null);
    }
  };

  const handleConfirmDriveMutation = async () => {
    if (!driveConfirm) return;
    const { type, targetFile } = driveConfirm;
    try {
      const ctx = await ensureDriveReady();
      if (!ctx) {
        setDriveConfirm(null);
        return;
      }
      setDriveBusyAction(targetFile.id);
      if (type === 'overwrite-json') {
        const updated = await saveLessonJsonToDrive(ctx.token, ctx.folderId, plan, targetFile.id);
        setDriveFiles((prev) => [updated, ...prev.filter((f) => f.id !== updated.id)]);
        onNotify(`Đã cập nhật giáo án "${updated.name}" trên Google Drive.`);
      } else if (type === 'overwrite-docx') {
        const updated = await saveLessonDocxToDrive(ctx.token, ctx.folderId, plan, targetFile.id);
        setDriveFiles((prev) => [updated, ...prev.filter((f) => f.id !== updated.id)]);
        onNotify(`Đã cập nhật bản Word "${updated.name}" trên Google Drive.`);
      } else if (type === 'delete') {
        await deleteDriveFile(ctx.token, targetFile.id);
        setDriveFiles((prev) => prev.filter((f) => f.id !== targetFile.id));
        onNotify(`Đã xóa tệp "${targetFile.name}" khỏi Google Drive.`);
      }
      setDriveConfirm(null);
    } catch (err) {
      if (err instanceof DriveAuthExpiredError) {
        setNeedsDriveAuth(true);
        setDriveConfirm(null);
      }
      onNotify(err instanceof Error ? err.message : 'Thao tác trên Google Drive thất bại.', true);
    } finally {
      setDriveBusyAction(null);
    }
  };

  const handleOpenDriveLesson = async (file: DriveLessonFile) => {
    try {
      const token = await getAccessToken();
      if (!token) {
        setNeedsDriveAuth(true);
        return;
      }
      setDriveBusyAction(file.id);
      const loaded = await loadDriveLesson(token, file.id);
      onChangePlan(loaded);
      setShowRepoModal(false);
      onNotify(`Đã mở giáo án "${loaded.lessonTitle}" từ Google Drive.`);
    } catch (err) {
      if (err instanceof DriveAuthExpiredError) {
        setNeedsDriveAuth(true);
      }
      onNotify(err instanceof Error ? err.message : 'Không thể mở tệp từ Google Drive.', true);
    } finally {
      setDriveBusyAction(null);
    }
  };

  const durationDiff = totalDuration - targetDuration;

  if (!canEdit) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-5 space-y-4">
        <div className="no-print bg-white border border-slate-200 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-sm font-bold text-slate-900">
              Thư viện Giáo án & Bài học (Chế độ xem)
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Chọn bài học từ Kho giáo án hoặc Phân phối chương trình 70 tiết để xem chi tiết nội dung, mục tiêu và bài tập thực hành.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={exportingPdf}
              onClick={onDownloadPdf}
              className="px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>{exportingPdf ? 'Đang xuất...' : 'Tải PDF'}</span>
            </button>
            <button
              type="button"
              onClick={onExportPdf}
              className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>In</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <aside className="no-print lg:col-span-4 space-y-4">
            <section className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-bold text-slate-900">
                  Chọn nhanh theo PPCT Bóng rổ {activeGrade} (70 tiết)
                </div>
                <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-[11px] font-semibold">
                  {(['10', '11', '12'] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => handleGradeTrackChange(g)}
                      className={`px-2 py-0.5 rounded-md cursor-pointer ${
                        activeGrade === g
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600'
                      }`}
                    >
                      Khối {g}
                    </button>
                  ))}
                </div>
              </div>
              <select
                value={selectedPPCT}
                onChange={(e) => {
                  const pNum = Number(e.target.value) || 1;
                  setSelectedPPCT(pNum);
                  onChangePlan(
                    buildPlanFromPPCTByGrade(activeGrade, pNum, {
                      layoutStyle: plan.layoutStyle,
                      schoolName: plan.schoolName,
                      teacherName: plan.teacherName,
                    })
                  );
                }}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800"
              >
                {activePPCTPeriods.map((item) => {
                  const pkg = getLessonAssessmentPackage(activeGrade, item.period);
                  const tag = pkg ? ` [${getMilestoneTagLabel(pkg.milestoneKind)} · Đặc tả & Rubric]` : '';
                  return (
                    <option key={item.period} value={item.period}>
                      Tiết {item.period} (Tuần {item.week}): {item.ppctTitle}
                      {tag}
                    </option>
                  );
                })}
              </select>
            </section>

            <section className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-slate-900">
                  Giáo án giáo viên đã đăng ({savedPlans.length})
                </div>
              </div>
              <div className="divide-y divide-slate-100 max-h-[560px] overflow-y-auto">
                {savedPlans.length === 0 ? (
                  <p className="py-6 text-center text-xs text-slate-500">
                    Chưa có giáo án nào được chia sẻ.
                  </p>
                ) : (
                  savedPlans.map((item) => {
                    const active = item.id === plan.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onChangePlan(item)}
                        className={`w-full text-left py-2.5 px-2.5 rounded-lg transition-colors cursor-pointer ${
                          active ? 'bg-orange-50 text-orange-900' : 'hover:bg-slate-50 text-slate-800'
                        }`}
                      >
                        <div className="text-xs font-semibold leading-snug">
                          {item.ppctPeriod ? `Tiết ${item.ppctPeriod} · ` : ''}
                          {item.lessonTitle}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {item.subjectName} · GV: {item.teacherName || 'Tổ GDTC'}
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </section>
          </aside>

          <div className="lg:col-span-8">
            <LessonPreviewSheet plan={plan} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-5 space-y-4">
      {/* Workspace Toolbar */}
      <div className="no-print bg-white border border-slate-200 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <div>
            <span className="text-slate-500">Thời lượng: </span>
            <span
              className={`font-mono font-semibold tabular-nums ${
                durationDiff === 0
                  ? 'text-emerald-700'
                  : durationDiff < 0
                    ? 'text-amber-700'
                    : 'text-rose-700'
              }`}
            >
              {totalDuration} / {targetDuration} phút
            </span>
            <span className="text-slate-500 ml-1.5">
              {durationDiff === 0
                ? '· Đủ thời lượng'
                : durationDiff < 0
                  ? `· Thiếu ${Math.abs(durationDiff)} phút`
                  : `· Dư ${durationDiff} phút`}
            </span>
          </div>
          <span className="text-slate-300 hidden sm:inline">|</span>
          <div className="text-slate-600">
            Mẫu:{' '}
            <strong className="text-slate-900">
              CV 5512 (GDTC THPT · Bóng rổ {activeGradeTrack.grade} · Lớp{' '}
              {plan.gradeLevel || activeGradeTrack.grade})
            </strong>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAiModal(true)}
            className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-orange-400" />
            <span>AI Soạn giáo án</span>
          </button>

          <div ref={saveMenuRef} className="relative inline-flex rounded-lg">
            <button
              type="button"
              onClick={() => void handleSave(false)}
              disabled={savingPlan}
              className="px-3 py-2 rounded-l-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              <Save className="w-3.5 h-3.5 text-orange-600" />
              <span>{savingPlan ? 'Đang lưu...' : 'Lưu bài giảng'}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowSaveMenu((prev) => !prev)}
              disabled={savingPlan}
              aria-label="Tùy chọn lưu và sao lưu về máy tính"
              className="px-2 py-2 rounded-r-lg border border-l-0 border-slate-200 bg-white hover:bg-slate-50 text-slate-600 flex items-center cursor-pointer transition-colors"
            >
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {showSaveMenu && (
              <div className="absolute left-0 top-full mt-1.5 w-72 bg-white border border-slate-200 rounded-xl shadow-xl z-40 py-1.5 text-xs">
                <button
                  type="button"
                  onClick={() => void handleSave(false)}
                  className="w-full px-3.5 py-2 text-left hover:bg-slate-50 flex items-center gap-2 text-slate-800 font-medium cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                  <span>Lưu vào Kho trực tuyến</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleSave(true)}
                  className="w-full px-3.5 py-2 text-left hover:bg-slate-50 flex items-center gap-2 text-slate-800 font-medium cursor-pointer"
                >
                  <HardDriveDownload className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Lưu &amp; Tải file giáo án về máy (.eduplan.json)</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleDownloadFullBackup()}
                  disabled={exportingBackup}
                  className="w-full px-3.5 py-2 text-left hover:bg-slate-50 flex items-center gap-2 text-slate-800 font-medium cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                  <span>
                    {exportingBackup
                      ? 'Đang tạo tệp sao lưu...'
                      : 'Sao lưu toàn bộ dữ liệu về máy (.json)'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowSaveMenu(false);
                    setRepoTab('backup');
                    setShowRepoModal(true);
                  }}
                  className="w-full px-3.5 py-2 text-left hover:bg-slate-50 flex items-center gap-2 text-slate-800 font-medium cursor-pointer"
                >
                  <HardDriveUpload className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                  <span>Khôi phục / Mở file sao lưu từ máy tính...</span>
                </button>
                <div className="mt-1 pt-1.5 px-3.5 pb-1 border-t border-slate-100">
                  <label className="flex items-start gap-2 cursor-pointer text-[11px] text-slate-600 leading-snug">
                    <input
                      type="checkbox"
                      checked={autoDownloadBackupOnSave}
                      onChange={(e) => setAutoDownloadBackupOnSave(e.target.checked)}
                      className="mt-0.5 rounded border-slate-300 text-orange-600 focus:ring-orange-500"
                    />
                    <span>Tự tải file sao lưu (.eduplan.json) mỗi khi bấm Lưu</span>
                  </label>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setRepoTab(cloudUser ? 'cloud' : 'local');
              setShowRepoModal(true);
            }}
            className="px-3.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <FolderOpen className="w-3.5 h-3.5 text-slate-600" />
            <span className="tabular-nums">Kho bài giảng ({savedPlans.length})</span>
          </button>

          {canSync && (
            <button
              type="button"
              onClick={() => {
                if (!cloudUser && onCloudSignIn) {
                  void onCloudSignIn();
                  return;
                }
                setRepoTab('cloud');
                setShowRepoModal(true);
              }}
              className={`px-3.5 py-2 rounded-lg border text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                cloudUser
                ? cloudSyncStatus === 'error'
                  ? 'border-rose-200 bg-rose-50 text-rose-800 hover:bg-rose-100'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                : 'border-sky-200 bg-sky-50 text-sky-900 hover:bg-sky-100'
            }`}
          >
            <Cloud className="w-3.5 h-3.5" />
              <span>
                {!cloudUser
                  ? 'Đồng bộ Cloud'
                  : cloudSyncStatus === 'syncing'
                    ? 'Đang đồng bộ Cloud...'
                    : `Kho Cloud (${cloudPlans.length})`}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={handleRequestSaveJsonToDrive}
            disabled={driveBusyAction === 'save-json'}
            className="px-3.5 py-2 rounded-lg border border-sky-200 bg-sky-50 hover:bg-sky-100 disabled:opacity-60 text-sky-900 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <CloudUpload className="w-3.5 h-3.5 text-sky-600" />
            <span>
              {driveBusyAction === 'save-json'
                ? 'Đang lưu Drive...'
                : needsDriveAuth
                  ? 'Lưu lên Drive'
                  : 'Lưu lên Google Drive'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleShareClick}
            className="px-3.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <Share2 className="w-3.5 h-3.5 text-sky-600" />
            <span>Chia sẻ trực tuyến</span>
          </button>

          <button
            type="button"
            onClick={() => exportLessonPlanToDocx(plan)}
            className="px-3.5 py-2 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Xuất Word (.docx)</span>
          </button>

          <a
            href="https://forms.gle/pqq8REwtdq7BsMGY6"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Gửi duyệt giáo án</span>
            <ExternalLink className="w-3 h-3 opacity-80" />
          </a>
        </div>
      </div>

      {/* Mobile Tab Switcher */}
      <div className="no-print flex lg:hidden border border-slate-200 rounded-lg p-1 bg-slate-100">
        <button
          type="button"
          onClick={() => setMobilePane('editor')}
          className={`flex-1 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
            mobilePane === 'editor' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
          }`}
        >
          Trình soạn thảo
        </button>
        <button
          type="button"
          onClick={() => setMobilePane('preview')}
          className={`flex-1 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
            mobilePane === 'preview' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
          }`}
        >
          Xem trước trang A4
        </button>
      </div>

      {/* Main 2-Column Workspace */}
      <div className="print-grid-reset grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Editor */}
        <div
          className={`no-print lg:col-span-5 space-y-4 lg:max-h-[calc(100vh-148px)] lg:overflow-y-auto lg:pr-1 ${
            mobilePane === 'preview' ? 'hidden lg:block' : 'block'
          }`}
        >
          {/* Card 1: THPT Physical Education Track & PPCT 70 Periods */}
          <section className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <h2 className="text-sm font-bold text-slate-900">
                01. Chuyên môn GDTC THPT & Khung PPCT
              </h2>
              <span className="text-xs text-slate-500">CV 5512 · 45p/tiết</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Khối lớp THPT
                </label>
                <select
                  value={activeGradeTrack.grade}
                  onChange={(e) => handleGradeTrackChange(e.target.value as '10' | '11' | '12')}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  {THPT_GRADE_TRACKS.map((track) => (
                    <option key={track.grade} value={track.grade}>
                      {track.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Phân môn GDTC THPT
                </label>
                <select
                  value={
                    SUBJECT_PRESETS.some((s) => s.name === plan.subjectName)
                      ? plan.subjectName
                      : '__custom__'
                  }
                  onChange={(e) => {
                    if (e.target.value !== '__custom__') {
                      handleSubjectPresetChange(e.target.value);
                    }
                  }}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  {SUBJECT_PRESETS.map((s) => (
                    <option key={s.name} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                  <option value="__custom__">Phân môn tự chọn THPT khác...</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Hình thức bảng Tổ chức thực hiện
              </label>
              <select
                value={plan.layoutStyle}
                onChange={(e) => handleFieldChange('layoutStyle', e.target.value as LayoutStyle)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="steps_table">
                  Bảng 2 cột: Các bước – Hoạt động của Giáo viên và Học sinh
                </option>
                <option value="gv_hs_table">
                  Bảng 2 cột: Hoạt động của GV – Hoạt động của HS
                </option>
                <option value="linear">Tuyến tính chuẩn CV 5512</option>
              </select>
            </div>

            <div className="flex flex-wrap gap-4 pt-1 text-xs text-slate-700">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={plan.showDigitalAiComp}
                  onChange={(e) => handleFieldChange('showDigitalAiComp', e.target.checked)}
                  className="rounded border-slate-300 text-orange-600 focus:ring-orange-500"
                />
                <span>Năng lực số & AI</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={plan.showReflection}
                  onChange={(e) => handleFieldChange('showReflection', e.target.checked)}
                  className="rounded border-slate-300 text-orange-600 focus:ring-orange-500"
                />
                <span>Rút kinh nghiệm</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={plan.showSignatures}
                  onChange={(e) => handleFieldChange('showSignatures', e.target.checked)}
                  className="rounded border-slate-300 text-orange-600 focus:ring-orange-500"
                />
                <span>Khối ký duyệt</span>
              </label>
            </div>

            {/* Đề cương tổng thể & PPCT 70 tiết (Bóng rổ 10, 11 & 12) */}
            {isFullPPCTGrade ? (
              <div className="pt-3 border-t border-slate-100 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-900">
                      Đề cương tổng thể &amp; PPCT Bóng rổ {activeGrade} (70 tiết)
                    </label>
                    <span className="text-[11px] text-slate-500">
                      Đầy đủ Đề cương, PPCT 70 tiết &amp; SGK GDTC {activeGrade} – Bóng rổ (KNTT)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowCurriculumModal(true)}
                    className="px-2.5 py-1.5 rounded-lg border border-orange-200 bg-orange-50 hover:bg-orange-100 text-orange-800 text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Xem trọn bộ Đề cương &amp; PPCT</span>
                  </button>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    1. Phần / Chủ đề (Đề cương tổng thể Khối {activeGrade})
                  </label>
                  <select
                    value={selectedOutlineTopicId}
                    onChange={(e) => handleOutlineTopicSelect(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    <option value="all">
                      Tất cả Đề cương tổng thể Bóng rổ {activeGrade} (70 tiết · 35 tuần · 2 tiết/tuần)
                    </option>
                    {activeCurriculumOutline.map((topic) => (
                      <option key={topic.id} value={topic.id}>
                        {topic.partLabel} — {topic.title} ({topic.allocatedPeriodsLabel})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    2. Tên bài & Thời gian phân bổ (Đề cương tổng thể)
                  </label>
                  <select
                    value={selectedOutlineLessonId}
                    onChange={(e) => handleOutlineLessonSelect(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    <option value="all">
                      {activeOutlineTopic
                        ? `Tất cả các bài thuộc ${activeOutlineTopic.title}`
                        : 'Tất cả các bài học trong năm (70 tiết / 35 tuần)'}
                    </option>
                    {availableLessons.map((lesson) => (
                      <option key={lesson.id} value={lesson.id}>
                        {lesson.title} ({lesson.allocatedPeriodsLabel})
                      </option>
                    ))}
                  </select>
                  {activeOutlineLesson?.note && (
                    <p className="text-[11px] text-slate-500 mt-1">{activeOutlineLesson.note}</p>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[11px] font-semibold text-slate-600">
                      3. Tiết theo PPCT (70 tiết / 35 tuần · 2 tiết/tuần)
                    </label>
                    <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                      Tuần {currentPPCTMeta.week}/35 · Tiết {currentPPCTMeta.period}/70
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <select
                      value={selectedPPCT}
                      onChange={(e) => handleLoadPPCTPeriod(Number(e.target.value), false)}
                      className="flex-1 min-w-0 rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    >
                      {ppctItemsForSelectedLesson.map((item) => {
                        const pkg = getLessonAssessmentPackage(activeGrade, item.period);
                        const tag = pkg ? ` [${getMilestoneTagLabel(pkg.milestoneKind)}]` : '';
                        return (
                          <option key={item.period} value={item.period}>
                            Tiết {item.period} (Tuần {item.week}): {item.ppctTitle}
                            {tag}
                          </option>
                        );
                      })}
                    </select>
                    <button
                      type="button"
                      onClick={() => handleLoadPPCTPeriod(selectedPPCT, false)}
                      className="px-3 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Nạp tiết
                    </button>
                  </div>
                </div>

                {currentPPCTMeta.integratedTheory && (
                  <div className="text-xs text-slate-700 bg-orange-50/70 border border-orange-200 rounded-lg p-3 space-y-1.5">
                    <p className="font-semibold text-orange-900">
                      Kiến thức lí thuyết lồng ghép (PPCT Tiết {currentPPCTMeta.period}):{' '}
                      <span className="font-normal text-slate-800">
                        {currentPPCTMeta.integratedTheoryTitle || currentPPCTMeta.integratedTheory}
                      </span>
                    </p>
                    {currentPPCTMeta.integratedTheoryPoints &&
                      currentPPCTMeta.integratedTheoryPoints.length > 0 && (
                        <ul className="list-disc pl-4 space-y-1 text-[11px] leading-relaxed text-slate-700">
                          {currentPPCTMeta.integratedTheoryPoints.map((pt, idx) => (
                            <li key={idx}>{pt}</li>
                          ))}
                        </ul>
                      )}
                  </div>
                )}
              </div>
            ) : (
              <div className="pt-3 border-t border-slate-100 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-900">
                      Lộ trình mở rộng: Bóng rổ {activeGradeTrack.grade} (THPT)
                    </label>
                    <span className="text-[11px] text-slate-500">
                      {activeGradeTrack.statusLabel}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleGradeTrackChange('10')}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-[11px] font-semibold cursor-pointer"
                  >
                    Quay về Bóng rổ 10 (70 tiết PPCT)
                  </button>
                </div>

                <p className="text-[11px] leading-relaxed text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-2.5">
                  {activeGradeTrack.summary}
                </p>

                <div className="space-y-1.5">
                  <div className="text-[11px] font-semibold text-slate-600">
                    Chủ đề định hướng Khối {activeGradeTrack.grade} (nạp nhanh khung CV 5512 hoặc dùng AI Soạn giáo án):
                  </div>
                  {activeGradeTrack.suggestedTopics.map((topic) => (
                    <div
                      key={topic.id}
                      className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-2"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-slate-900 truncate">
                          {topic.title}
                        </div>
                        <div className="text-[11px] text-slate-500">{topic.periodsHint}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleLoadGradeStarterTopic(
                            activeGradeTrack.grade as '11' | '12',
                            topic.id
                          )
                        }
                        className="px-2.5 py-1 rounded-md bg-orange-600 hover:bg-orange-700 text-white text-[11px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Nạp khung
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Card 2: Administrative Info */}
          <section className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
              02. Thông tin hành chính & Bài dạy
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Tên trường
                </label>
                <input
                  type="text"
                  value={plan.schoolName}
                  onChange={(e) => handleFieldChange('schoolName', e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Tổ chuyên môn
                </label>
                <input
                  type="text"
                  value={plan.departmentName}
                  onChange={(e) => handleFieldChange('departmentName', e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Giáo viên
                </label>
                <input
                  type="text"
                  value={plan.teacherName}
                  onChange={(e) => handleFieldChange('teacherName', e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Môn học (tùy chỉnh)
                </label>
                <input
                  type="text"
                  value={plan.subjectName}
                  onChange={(e) => handleFieldChange('subjectName', e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Lớp
                </label>
                <input
                  type="text"
                  value={plan.gradeLevel}
                  onChange={(e) => {
                    const nextGradeLevel = e.target.value;
                    const match = nextGradeLevel.trim().match(/(?:^|\D)(10|11|12)(?:\D|$)/);
                    const inferred = match ? (match[1] as '10' | '11' | '12') : null;
                    const shouldSyncSubject =
                      inferred &&
                      /^Giáo dục thể chất \(Bóng rổ (10|11|12)\)$/.test(plan.subjectName.trim());
                    onChangePlan({
                      ...plan,
                      gradeLevel: nextGradeLevel,
                      ...(shouldSyncSubject
                        ? { subjectName: `Giáo dục thể chất (Bóng rổ ${inferred})` }
                        : {}),
                      updatedAt: new Date().toISOString(),
                    });
                  }}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tên bài dạy
              </label>
              <input
                type="text"
                value={plan.lessonTitle}
                onChange={(e) => handleFieldChange('lessonTitle', e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Thời lượng (Số tiết)
                </label>
                <input
                  type="number"
                  min={1}
                  max={15}
                  value={plan.periodCount}
                  onChange={(e) =>
                    handleFieldChange('periodCount', Math.max(1, Number(e.target.value) || 1))
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono font-semibold text-center tabular-nums focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Tiết theo PPCT
                </label>
                <input
                  type="number"
                  min={1}
                  max={70}
                  value={plan.ppctPeriod ?? ''}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    onChangePlan({
                      ...plan,
                      ppctPeriod: val > 0 ? val : undefined,
                      executionWeek: val > 0 ? Math.ceil(val / 2) : plan.executionWeek,
                      updatedAt: new Date().toISOString(),
                    });
                  }}
                  placeholder="1–70"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono font-semibold text-center tabular-nums focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Tuần thực hiện
                </label>
                <input
                  type="number"
                  min={1}
                  max={37}
                  value={
                    plan.executionWeek ??
                    (plan.ppctPeriod ? Math.ceil(plan.ppctPeriod / 2) : 1)
                  }
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    handleFieldChange('executionWeek', val > 0 ? val : undefined);
                  }}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono font-semibold text-center tabular-nums focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>
            <p className="text-[11px] text-slate-500">
              Quy chuẩn GDTC THPT: 2 tiết / tuần × 35 tuần = 70 tiết (HK I: Tuần 1–18 · Tiết 1–36 | HK II: Tuần 19–35 · Tiết 37–70).
            </p>
          </section>

          {/* Card 3: Objectives */}
          <section className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
              03. {plan.educationLevel === 'tieu_hoc' ? 'Yêu cầu cần đạt' : 'Mục tiêu bài dạy'}
            </h2>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                1. Về kiến thức
              </label>
              <textarea
                rows={3}
                value={plan.objKnowledge}
                onChange={(e) => handleFieldChange('objKnowledge', e.target.value)}
                className="w-full rounded-lg border border-slate-300 p-2.5 text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                2a. Năng lực chung
              </label>
              <textarea
                rows={3}
                value={plan.objGeneralComp}
                onChange={(e) => handleFieldChange('objGeneralComp', e.target.value)}
                className="w-full rounded-lg border border-slate-300 p-2.5 text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                2b. Năng lực đặc thù
              </label>
              <textarea
                rows={3}
                value={plan.objSpecificComp}
                onChange={(e) => handleFieldChange('objSpecificComp', e.target.value)}
                className="w-full rounded-lg border border-slate-300 p-2.5 text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            {plan.showDigitalAiComp && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  2c. Năng lực số và Năng lực AI
                </label>
                <textarea
                  rows={2}
                  value={plan.objDigitalAiComp}
                  onChange={(e) => handleFieldChange('objDigitalAiComp', e.target.value)}
                  className="w-full rounded-lg border border-slate-300 p-2.5 text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                3. Về phẩm chất
              </label>
              <textarea
                rows={2}
                value={plan.objQualities}
                onChange={(e) => handleFieldChange('objQualities', e.target.value)}
                className="w-full rounded-lg border border-slate-300 p-2.5 text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </section>

          {/* Card 4: Equipment */}
          <section className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
              04. Thiết bị dạy học và học liệu
            </h2>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                1. Đối với giáo viên
              </label>
              <textarea
                rows={2}
                value={plan.equipTeacher}
                onChange={(e) => handleFieldChange('equipTeacher', e.target.value)}
                className="w-full rounded-lg border border-slate-300 p-2.5 text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                2. Đối với học sinh
              </label>
              <textarea
                rows={2}
                value={plan.equipStudent}
                onChange={(e) => handleFieldChange('equipStudent', e.target.value)}
                className="w-full rounded-lg border border-slate-300 p-2.5 text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </section>

          {/* Card 5: Teaching Progression */}
          <section className="bg-white border border-slate-200 rounded-xl p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h2 className="text-sm font-bold text-slate-900">
                05. Tiến trình dạy học ({plan.activities.length} hoạt động)
              </h2>
              <button
                type="button"
                onClick={handleAddActivity}
                className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Thêm hoạt động</span>
              </button>
            </div>

            {plan.activities.map((act, idx) => (
              <div
                key={act.id}
                className="pt-3 first:pt-0 border-t first:border-t-0 border-slate-200 space-y-2.5"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={act.title}
                    onChange={(e) => handleActivityChange(idx, 'title', e.target.value)}
                    className="flex-1 min-w-[200px] rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                  <div className="flex items-center gap-1.5">
                    <input
                      type="number"
                      min={1}
                      max={180}
                      value={act.duration}
                      onChange={(e) =>
                        handleActivityChange(idx, 'duration', Math.max(1, Number(e.target.value) || 0))
                      }
                      className="w-14 rounded-lg border border-slate-300 px-2 py-1.5 text-xs font-mono font-semibold text-center tabular-nums focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                    <span className="text-xs text-slate-500">phút</span>
                    {plan.activities.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveActivity(idx)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                        title="Xóa hoạt động"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">
                    a) Mục tiêu
                  </label>
                  <textarea
                    rows={2}
                    value={act.objective}
                    onChange={(e) => handleActivityChange(idx, 'objective', e.target.value)}
                    className="w-full rounded-lg border border-slate-300 p-2 text-xs leading-relaxed"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">
                    b) Nội dung
                  </label>
                  <textarea
                    rows={2}
                    value={act.content}
                    onChange={(e) => handleActivityChange(idx, 'content', e.target.value)}
                    className="w-full rounded-lg border border-slate-300 p-2 text-xs leading-relaxed"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">
                    c) Sản phẩm
                  </label>
                  <textarea
                    rows={2}
                    value={act.product}
                    onChange={(e) => handleActivityChange(idx, 'product', e.target.value)}
                    className="w-full rounded-lg border border-slate-300 p-2 text-xs leading-relaxed"
                  />
                </div>

                <div className="bg-slate-50 rounded-lg p-3 space-y-2">
                  <p className="text-[11px] font-bold text-slate-700">
                    d) Tổ chức thực hiện (4 bước)
                  </p>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-0.5">
                      Bước 1. Chuyển giao nhiệm vụ
                    </label>
                    <textarea
                      rows={2}
                      value={act.step1}
                      onChange={(e) => handleActivityChange(idx, 'step1', e.target.value)}
                      className="w-full rounded-md border border-slate-200 bg-white p-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-0.5">
                      Bước 2. Thực hiện nhiệm vụ
                    </label>
                    <textarea
                      rows={2}
                      value={act.step2}
                      onChange={(e) => handleActivityChange(idx, 'step2', e.target.value)}
                      className="w-full rounded-md border border-slate-200 bg-white p-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-0.5">
                      Bước 3. Báo cáo, thảo luận
                    </label>
                    <textarea
                      rows={2}
                      value={act.step3}
                      onChange={(e) => handleActivityChange(idx, 'step3', e.target.value)}
                      className="w-full rounded-md border border-slate-200 bg-white p-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-0.5">
                      Bước 4. Kết luận, nhận định
                    </label>
                    <textarea
                      rows={2}
                      value={act.step4}
                      onChange={(e) => handleActivityChange(idx, 'step4', e.target.value)}
                      className="w-full rounded-md border border-slate-200 bg-white p-2 text-xs"
                    />
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* Card 6: Reflection & Signatures */}
          {(plan.showReflection || plan.showSignatures) && (
            <section className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
              <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
                06. Rút kinh nghiệm & Ký duyệt
              </h2>
              {plan.showReflection && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Rút kinh nghiệm sau tiết dạy
                  </label>
                  <textarea
                    rows={2}
                    value={plan.reflectionNote}
                    onChange={(e) => handleFieldChange('reflectionNote', e.target.value)}
                    className="w-full rounded-lg border border-slate-300 p-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              )}
              {plan.showSignatures && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Chức danh duyệt
                    </label>
                    <input
                      type="text"
                      value={plan.approverTitle}
                      onChange={(e) => handleFieldChange('approverTitle', e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Người ký duyệt
                    </label>
                    <input
                      type="text"
                      value={plan.approverName}
                      onChange={(e) => handleFieldChange('approverName', e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Ngày ký duyệt
                    </label>
                    <input
                      type="text"
                      value={plan.approvalDate}
                      onChange={(e) => handleFieldChange('approvalDate', e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                    />
                  </div>
                </div>
              )}
            </section>
          )}

          {activeAssessmentPackage && (
            <section className="bg-white border border-indigo-200 rounded-xl p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-100 pb-2.5">
                <div className="flex items-center gap-2">
                  <ClipboardCheck className="w-4 h-4 text-indigo-600 shrink-0" />
                  <h2 className="text-sm font-bold text-slate-900">
                    Bảng đặc tả &amp; Rubric Đạt / Chưa đạt
                  </h2>
                </div>
                <span className="px-2 py-0.5 rounded-md bg-indigo-50 border border-indigo-200 text-indigo-800 text-[11px] font-semibold">
                  {getMilestoneTagLabel(activeAssessmentPackage.milestoneKind)} · Tiết {activeAssessmentPackage.period}
                </span>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                {activeAssessmentPackage.specIntro}
              </p>

              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-2">
                <div className="text-xs font-bold text-slate-900">
                  {activeAssessmentPackage.specTitle} ({activeAssessmentPackage.specRows.length} nội dung)
                </div>
                <div className="space-y-1.5">
                  {activeAssessmentPackage.specRows.map((row) => (
                    <div
                      key={row.stt}
                      className="text-[11px] text-slate-700 bg-white border border-slate-200 rounded-md p-2 space-y-0.5"
                    >
                      <div className="font-semibold text-slate-900">
                        {row.stt}. {row.contentArea}
                      </div>
                      <div>
                        <span className="font-semibold">Biết:</span> {row.levelKnow}
                      </div>
                      <div>
                        <span className="font-semibold">Hiểu:</span> {row.levelUnderstand}
                      </div>
                      <div>
                        <span className="font-semibold">Vận dụng:</span> {row.levelApply}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-emerald-50/50 border border-emerald-200 rounded-lg p-3 space-y-2">
                <div className="text-xs font-bold text-slate-900">
                  {activeAssessmentPackage.rubricTitle}
                </div>
                <p className="text-[11px] text-slate-700 leading-relaxed">
                  <strong>Quy tắc xếp loại:</strong> {activeAssessmentPackage.passRule}
                </p>
                <div className="space-y-1.5">
                  {activeAssessmentPackage.rubricRows.map((r) => (
                    <div
                      key={r.id}
                      className="text-[11px] bg-white border border-slate-200 rounded-md p-2 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-slate-900">{r.criterion}</span>
                        <span className="text-[10px] font-mono text-slate-500">{r.weightLabel}</span>
                      </div>
                      <div className="text-emerald-800">
                        <strong>Đạt (Đ):</strong> {r.datStandard}
                      </div>
                      <div className="text-rose-800">
                        <strong>Chưa đạt (CĐ):</strong> {r.chuaDatStandard}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-[11px] text-indigo-700 font-medium">
                Bảng đặc tả &amp; Rubric trên đã được tự động chèn đầy đủ vào bản xem trước A4, xuất PDF và xuất file Word (.docx).
              </p>
            </section>
          )}
        </div>

        {/* Right: Live A4 Preview */}
        <div
          className={`print-only-container lg:col-span-7 bg-slate-200/75 border border-slate-300 rounded-xl p-3 sm:p-5 lg:max-h-[calc(100vh-148px)] lg:overflow-y-auto ${
            mobilePane === 'editor' ? 'hidden lg:block' : 'block'
          }`}
        >
          <div className="no-print flex flex-wrap items-center justify-between gap-2 mb-3 pb-2 border-b border-slate-300/80 text-xs text-slate-700">
            <span>
              Xem trước trang A4 · Times New Roman 13pt · Khổ in chuẩn BGDĐT
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={exportingPdf}
                onClick={onDownloadPdf}
                className="px-2.5 py-1 rounded-md bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white font-semibold flex items-center gap-1 cursor-pointer transition-colors"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>{exportingPdf ? 'Đang xuất PDF...' : 'Lưu file PDF'}</span>
              </button>
              <button
                type="button"
                disabled={exportingPdf}
                onClick={onExportPdf}
                className="px-2.5 py-1 rounded-md border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-60 text-slate-800 font-semibold flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>In ngay</span>
              </button>
            </div>
          </div>
          <LessonPreviewSheet plan={plan} />
        </div>
      </div>

      {/* Modal: AI Lesson Plan Generator */}
      {showAiModal && (
        <div className="no-print fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-lg w-full p-5 border border-slate-200 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  AI Biên soạn giáo án chuẩn CV 5512
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Tự động soạn 4 hoạt động theo đúng môn học, cấp học và thời lượng đã chọn
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAiModal(false)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="bg-slate-50 rounded-lg p-3 space-y-1 text-slate-700">
                <div>
                  <strong>Bài dạy:</strong> {plan.lessonTitle}
                </div>
                <div>
                  <strong>Môn / Lớp:</strong> {plan.subjectName} · Lớp {plan.gradeLevel} (
                  {targetDuration} phút)
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Trọng tâm & Đối tượng học sinh (tùy chọn)
                </label>
                <textarea
                  rows={3}
                  value={aiNotes}
                  onChange={(e) => setAiNotes(e.target.value)}
                  placeholder="Ví dụ: Lớp có nhiều học sinh nữ mới làm quen bóng rổ, ưu tiên chia 2 nhóm trình độ và lồng ghép trò chơi Cua nào nhanh hơn..."
                  className="w-full rounded-lg border border-slate-300 p-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowAiModal(false)}
                className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
              >
                Đóng
              </button>
              <button
                type="button"
                disabled={aiGenerating}
                onClick={handleRunAiLessonPlan}
                className="px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{aiGenerating ? 'Đang biên soạn...' : 'Bắt đầu soạn giáo án'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Repository (Local + Google Drive) */}
      {showRepoModal && (
        <div className="no-print fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-3xl w-full p-5 border border-slate-200 shadow-xl flex flex-col max-h-[86vh]">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Kho lưu trữ bài giảng
                </h3>
                <p className="text-xs text-slate-500">
                  Quản lý bài giảng trên máy chủ hoặc đồng bộ vào thư mục Google Drive của bạn
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowRepoModal(false)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Repo Source Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-b border-slate-100">
              <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => setRepoTab('cloud')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md flex items-center gap-1.5 cursor-pointer transition-colors ${
                    repoTab === 'cloud'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Cloud className="w-3.5 h-3.5 text-emerald-600" />
                  <span>
                    Kho Cloud {cloudUser ? `(${cloudPlans.length})` : ''}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setRepoTab('local')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                    repoTab === 'local'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Kho trực tuyến ({savedPlans.length})
                </button>
                <button
                  type="button"
                  onClick={() => setRepoTab('drive')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md flex items-center gap-1.5 cursor-pointer transition-colors ${
                    repoTab === 'drive'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <CloudUpload className="w-3.5 h-3.5 text-sky-600" />
                  <span>
                    Google Drive {!needsDriveAuth ? `(${driveFiles.length})` : ''}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setRepoTab('backup')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md flex items-center gap-1.5 cursor-pointer transition-colors ${
                    repoTab === 'backup'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <HardDriveDownload className="w-3.5 h-3.5 text-slate-600" />
                  <span>Sao lưu (Máy tính)</span>
                </button>
              </div>

              {repoTab === 'cloud' && cloudUser && (
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-slate-600 truncate max-w-[190px]">
                    {cloudUser.email || cloudUser.displayName}
                  </span>
                  {onForceCloudSync && (
                    <button
                      type="button"
                      onClick={() => void onForceCloudSync()}
                      disabled={cloudSyncStatus === 'syncing'}
                      className="px-2.5 py-1 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <RefreshCw
                        className={`w-3 h-3 ${cloudSyncStatus === 'syncing' ? 'animate-spin' : ''}`}
                      />
                      <span>Đồng bộ ngay</span>
                    </button>
                  )}
                  {onCloudSignOut && (
                    <button
                      type="button"
                      onClick={() => void onCloudSignOut()}
                      className="px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium flex items-center gap-1 cursor-pointer"
                    >
                      <LogOut className="w-3 h-3" />
                      <span>Đăng xuất</span>
                    </button>
                  )}
                </div>
              )}

              {repoTab === 'drive' && !needsDriveAuth && driveUser && (
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-slate-600 truncate max-w-[190px]">
                    {driveUser.email || driveUser.displayName}
                  </span>
                  <button
                    type="button"
                    onClick={() => void loadDriveWorkspace()}
                    disabled={driveLoading}
                    className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 cursor-pointer"
                    title="Làm mới danh sách Drive"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${driveLoading ? 'animate-spin' : ''}`} />
                  </button>
                  <button
                    type="button"
                    onClick={handleDriveLogout}
                    className="px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium flex items-center gap-1 cursor-pointer"
                  >
                    <LogOut className="w-3 h-3" />
                    <span>Đăng xuất</span>
                  </button>
                </div>
              )}
            </div>

            {repoTab === 'cloud' ? (
              <div className="flex-1 flex flex-col min-h-0 pt-3 space-y-3">
                {!cloudUser ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center py-8 px-4 space-y-4 bg-slate-50 rounded-xl border border-slate-200">
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                      <Cloud className="w-6 h-6" />
                    </div>
                    <div className="max-w-md space-y-1.5">
                      <h4 className="text-sm font-bold text-slate-900">
                        Đồng bộ kế hoạch bài dạy lên đám mây (Firestore)
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Đăng nhập bằng tài khoản Google để tự động lưu và đồng bộ toàn bộ giáo án 5512 theo thời gian thực giữa máy tính, máy tính bảng và điện thoại.
                      </p>
                    </div>
                    {onCloudSignIn && (
                      <GoogleSignInButton
                        onClick={() => void onCloudSignIn()}
                        disabled={isSigningInCloud}
                        label={isSigningInCloud ? 'Đang kết nối...' : 'Sign in with Google'}
                      />
                    )}
                  </div>
                ) : (
                  <>
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="space-y-0.5 text-xs">
                        <p className="font-bold text-slate-900 flex items-center gap-1.5">
                          <Cloud className="w-4 h-4 text-emerald-600" />
                          <span>
                            {cloudSyncStatus === 'syncing'
                              ? 'Đang đồng bộ kế hoạch bài dạy lên đám mây...'
                              : cloudSyncStatus === 'error'
                                ? 'Đồng bộ đám mây gặp sự cố'
                                : 'Tự động đồng bộ đa thiết bị đang bật'}
                          </span>
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Tài khoản: {cloudUser.email || cloudUser.displayName}
                          {cloudLastSyncedAt
                            ? ` · Đồng bộ lúc ${new Date(cloudLastSyncedAt).toLocaleTimeString('vi-VN')}`
                            : ''}
                        </p>
                        {cloudSyncError && (
                          <p className="text-[11px] text-rose-700 font-medium">
                            {cloudSyncError}
                          </p>
                        )}
                      </div>
                      {onForceCloudSync && (
                        <button
                          type="button"
                          onClick={() => void onForceCloudSync()}
                          disabled={cloudSyncStatus === 'syncing'}
                          className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                        >
                          <RefreshCw
                            className={`w-3.5 h-3.5 ${cloudSyncStatus === 'syncing' ? 'animate-spin' : ''}`}
                          />
                          <span>Đồng bộ tất cả ngay</span>
                        </button>
                      )}
                    </div>

                    <input
                      type="text"
                      value={repoSearch}
                      onChange={(e) => setRepoSearch(e.target.value)}
                      placeholder="Tìm giáo án trên đám mây theo tên bài, môn hoặc giáo viên..."
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />

                    <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
                      {filteredCloudPlans.length === 0 ? (
                        <p className="py-10 text-center text-xs text-slate-500">
                          Chưa có giáo án nào trên đám mây. Mọi thao tác soạn hoặc lưu bài sẽ tự động đồng bộ lên đây.
                        </p>
                      ) : (
                        filteredCloudPlans.map((item) => (
                          <div
                            key={item.id}
                            className="py-3 flex flex-wrap items-center justify-between gap-3"
                          >
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-semibold text-slate-900 truncate">
                                {item.lessonTitle}
                              </p>
                              <p className="text-xs text-slate-500 mt-0.5">
                                {item.subjectName} · Lớp {item.gradeLevel} · {item.teacherName} · Đồng bộ{' '}
                                {new Date(item.updatedAt).toLocaleString('vi-VN')}
                              </p>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => {
                                  onChangePlan(item);
                                  setShowRepoModal(false);
                                  onNotify('Đã mở giáo án đồng bộ từ đám mây.');
                                }}
                                className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold cursor-pointer"
                              >
                                Mở sửa
                              </button>
                              <button
                                type="button"
                                onClick={() => exportLessonPlanToDocx(item)}
                                className="px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold cursor-pointer"
                              >
                                .docx
                              </button>
                              <button
                                type="button"
                                onClick={() => onDeletePlan(item.id)}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                                title="Xóa bài giảng"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </>
                )}
              </div>
            ) : repoTab === 'local' ? (
              <>
                <div className="py-3">
                  <input
                    type="text"
                    value={repoSearch}
                    onChange={(e) => setRepoSearch(e.target.value)}
                    placeholder="Tìm theo tên bài giảng, môn học hoặc giáo viên..."
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
                  {filteredSavedPlans.length === 0 ? (
                    <p className="py-10 text-center text-xs text-slate-500">
                      Không tìm thấy bài giảng nào phù hợp.
                    </p>
                  ) : (
                    filteredSavedPlans.map((item) => (
                      <div
                        key={item.id}
                        className="py-3 flex flex-wrap items-center justify-between gap-3"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-slate-900 truncate">
                            {item.lessonTitle}
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {item.subjectName} · Lớp {item.gradeLevel} · {item.teacherName} · Cập nhật{' '}
                            {new Date(item.updatedAt).toLocaleDateString('vi-VN')}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              onChangePlan(item);
                              setShowRepoModal(false);
                              onNotify('Đã mở bài giảng từ kho.');
                            }}
                            className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold cursor-pointer"
                          >
                            Mở sửa
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const fileName = downloadSingleLessonJson(item);
                              onNotify(`Đã tải file sao lưu "${fileName}" về máy tính.`);
                            }}
                            className="px-2.5 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
                            title="Tải file sao lưu giáo án về máy tính"
                          >
                            Sao lưu
                          </button>
                          <button
                            type="button"
                            onClick={() => exportLessonPlanToDocx(item)}
                            className="px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold cursor-pointer"
                          >
                            .docx
                          </button>
                          {item.shareId && (
                            <button
                              type="button"
                              onClick={() => {
                                setShowRepoModal(false);
                                onOpenSharePreview(item.shareId!);
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-800 text-xs font-semibold cursor-pointer"
                            >
                              Xem chia sẻ
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => onDeletePlan(item.id)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                            title="Xóa bài giảng"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </>
            ) : repoTab === 'drive' ? (
              <div className="flex-1 flex flex-col min-h-0 pt-3 space-y-3">
                {needsDriveAuth ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center py-8 px-4 space-y-4 bg-slate-50 rounded-xl border border-slate-200">
                    <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center">
                      <Cloud className="w-6 h-6" />
                    </div>
                    <div className="max-w-md space-y-1.5">
                      <h4 className="text-sm font-bold text-slate-900">
                        Kết nối kho bài giảng trên Google Drive
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Đăng nhập bằng tài khoản Google để tạo thư mục{' '}
                        <strong>{DRIVE_REPO_FOLDER_NAME}</strong>, lưu giáo án chuẩn 5512, lưu bản Word (.docx) và mở lại bài giảng từ bất kỳ thiết bị nào.
                      </p>
                    </div>
                    <GoogleSignInButton
                      onClick={handleDriveSignIn}
                      disabled={isSigningInDrive}
                      label={isSigningInDrive ? 'Đang kết nối...' : 'Sign in with Google'}
                    />
                  </div>
                ) : (
                  <>
                    {/* Current lesson quick-save bar */}
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-slate-900 truncate">
                          Giáo án đang soạn: {plan.lessonTitle}
                        </p>
                        <p className="text-[11px] text-slate-500 mt-0.5 flex flex-wrap items-center gap-2">
                          <span>Thư mục: {driveFolder?.name || DRIVE_REPO_FOLDER_NAME}</span>
                          {driveFolder?.webViewLink && (
                            <a
                              href={driveFolder.webViewLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-sky-700 hover:underline font-medium"
                            >
                              <span>Mở thư mục Drive</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={handleRequestSaveJsonToDrive}
                          disabled={driveBusyAction === 'save-json'}
                          className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 disabled:opacity-60 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                        >
                          <CloudUpload className="w-3.5 h-3.5" />
                          <span>
                            {driveBusyAction === 'save-json'
                              ? 'Đang lưu...'
                              : 'Lưu giáo án lên Drive'}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={handleRequestSaveDocxToDrive}
                          disabled={driveBusyAction === 'save-docx'}
                          className="px-3 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 disabled:opacity-60 text-emerald-800 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>
                            {driveBusyAction === 'save-docx'
                              ? 'Đang lưu .docx...'
                              : 'Lưu bản Word (.docx)'}
                          </span>
                        </button>
                      </div>
                    </div>

                    <input
                      type="text"
                      value={driveSearch}
                      onChange={(e) => setDriveSearch(e.target.value)}
                      placeholder="Tìm tệp giáo án trong Google Drive..."
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />

                    <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
                      {driveLoading ? (
                        <p className="py-10 text-center text-xs text-slate-500">
                          Đang tải danh sách bài giảng từ Google Drive...
                        </p>
                      ) : filteredDriveFiles.length === 0 ? (
                        <p className="py-10 text-center text-xs text-slate-500">
                          Chưa có giáo án nào trong thư mục {DRIVE_REPO_FOLDER_NAME}. Nhấn &ldquo;Lưu giáo án lên Drive&rdquo; ở trên để lưu bài đang soạn.
                        </p>
                      ) : (
                        filteredDriveFiles.map((file) => {
                          const isJson =
                            file.appProperties?.fileKind === 'json' ||
                            file.name.endsWith('.eduplan.json') ||
                            file.mimeType === 'application/json';
                          const displayTitle =
                            file.appProperties?.lessonTitle || file.name;
                          const ppct = file.appProperties?.ppctPeriod;
                          const week = file.appProperties?.executionWeek;
                          const teacher = file.appProperties?.teacherName;
                          const subject = file.appProperties?.subjectName;

                          return (
                            <div
                              key={file.id}
                              className="py-3 flex flex-wrap items-center justify-between gap-3"
                            >
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2">
                                  <span
                                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold shrink-0 ${
                                      isJson
                                        ? 'bg-sky-100 text-sky-800'
                                        : 'bg-emerald-100 text-emerald-800'
                                    }`}
                                  >
                                    {isJson ? 'EDUPLAN' : 'DOCX'}
                                  </span>
                                  <p className="text-sm font-semibold text-slate-900 truncate">
                                    {displayTitle}
                                  </p>
                                </div>
                                <p className="text-xs text-slate-500 mt-0.5 truncate">
                                  {file.name}
                                  {ppct ? ` · Tiết ${ppct}` : ''}
                                  {week ? ` · Tuần ${week}` : ''}
                                  {subject ? ` · ${subject}` : ''}
                                  {teacher ? ` · ${teacher}` : ''}
                                  {file.modifiedTime
                                    ? ` · ${new Date(file.modifiedTime).toLocaleString('vi-VN')}`
                                    : ''}
                                </p>
                              </div>

                              <div className="flex items-center gap-1.5 shrink-0">
                                {isJson && (
                                  <>
                                    <button
                                      type="button"
                                      disabled={driveBusyAction === file.id}
                                      onClick={() => void handleOpenDriveLesson(file)}
                                      className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-60 text-slate-800 text-xs font-semibold cursor-pointer"
                                    >
                                      {driveBusyAction === file.id ? 'Đang tải...' : 'Mở sửa'}
                                    </button>
                                    <button
                                      type="button"
                                      disabled={driveBusyAction === file.id}
                                      onClick={() =>
                                        setDriveConfirm({
                                          type: 'overwrite-json',
                                          targetFile: file,
                                        })
                                      }
                                      className="px-2.5 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-800 text-xs font-semibold cursor-pointer"
                                    >
                                      Ghi đè bản hiện tại
                                    </button>
                                  </>
                                )}
                                {file.webViewLink && (
                                  <a
                                    href={file.webViewLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold inline-flex items-center gap-1"
                                  >
                                    <span>Drive</span>
                                    <ExternalLink className="w-3 h-3" />
                                  </a>
                                )}
                                <button
                                  type="button"
                                  disabled={driveBusyAction === file.id}
                                  onClick={() =>
                                    setDriveConfirm({
                                      type: 'delete',
                                      targetFile: file,
                                    })
                                  }
                                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                                  title="Xóa khỏi Google Drive"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto pt-4 space-y-4">
                {/* Export Backup to Computer */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/70 flex flex-col justify-between space-y-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                        <Save className="w-4 h-4 text-orange-600" />
                        <span>Lưu &amp; Tải giáo án đang soạn về máy</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Lưu giáo án <strong>{plan.lessonTitle}</strong> vào kho và tải xuống tệp{' '}
                        <code className="font-mono text-[11px] bg-white px-1 py-0.5 rounded border border-slate-200">
                          .eduplan.json
                        </code>{' '}
                        để lưu trữ trên máy tính.
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={savingPlan}
                      onClick={() => void handleSave(true)}
                      className="w-full py-2 px-3 rounded-lg bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <HardDriveDownload className="w-3.5 h-3.5" />
                      <span>{savingPlan ? 'Đang lưu...' : 'Lưu & Tải giáo án (.eduplan.json)'}</span>
                    </button>
                  </div>

                  <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/70 flex flex-col justify-between space-y-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                        <Download className="w-4 h-4 text-sky-600" />
                        <span>Sao lưu toàn bộ dữ liệu về máy tính</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Đóng gói toàn bộ <strong>{savedPlans.length} giáo án</strong>, tiến độ 35 tuần, hồ sơ học sinh &amp; lộ trình AI, biểu mẫu đánh giá, diễn đàn và video thành 1 tệp{' '}
                        <code className="font-mono text-[11px] bg-white px-1 py-0.5 rounded border border-slate-200">
                          .json
                        </code>.
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={exportingBackup}
                      onClick={() => void handleDownloadFullBackup()}
                      className="w-full py-2 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <HardDriveDownload className="w-3.5 h-3.5 text-sky-400" />
                      <span>
                        {exportingBackup
                          ? 'Đang đóng gói...'
                          : 'Tải file sao lưu toàn bộ (.json)'}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Auto-download setting */}
                <label className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 bg-white cursor-pointer text-xs text-slate-700">
                  <input
                    type="checkbox"
                    checked={autoDownloadBackupOnSave}
                    onChange={(e) => setAutoDownloadBackupOnSave(e.target.checked)}
                    className="rounded border-slate-300 text-orange-600 focus:ring-orange-500"
                  />
                  <span>
                    <strong>Tự động tải file sao lưu giáo án</strong> (.eduplan.json) về máy tính mỗi khi bấm nút &ldquo;Lưu bài giảng&rdquo;
                  </span>
                </label>

                {/* Restore from Computer */}
                <div className="border border-slate-200 rounded-xl p-4 space-y-3 bg-white">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                        <HardDriveUpload className="w-4 h-4 text-emerald-600" />
                        <span>Khôi phục dữ liệu / Mở giáo án từ máy tính</span>
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Hỗ trợ cả tệp sao lưu toàn hệ thống (.json) và tệp giáo án riêng lẻ (.eduplan.json)
                      </p>
                    </div>
                    <input
                      ref={backupFileInputRef}
                      type="file"
                      accept=".json,application/json"
                      onChange={handleSelectBackupFile}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => backupFileInputRef.current?.click()}
                      className="px-3.5 py-2 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <FolderOpen className="w-3.5 h-3.5" />
                      <span>Chọn tệp từ máy tính...</span>
                    </button>
                  </div>

                  {pendingRestore && pendingRestore.kind === 'single-lesson' && (
                    <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-3.5 space-y-3">
                      <div className="space-y-1 text-xs">
                        <p className="font-bold text-slate-900">
                          Đã nhận diện tệp giáo án: {pendingRestore.fileName}
                        </p>
                        <p className="text-slate-700">
                          <strong>Tên bài dạy:</strong> {pendingRestore.plan.lessonTitle}
                        </p>
                        <p className="text-slate-600">
                          {pendingRestore.plan.subjectName} · Lớp {pendingRestore.plan.gradeLevel} · GV:{' '}
                          {pendingRestore.plan.teacherName}
                          {pendingRestore.plan.ppctPeriod
                            ? ` · Tiết PPCT ${pendingRestore.plan.ppctPeriod}`
                            : ''}
                        </p>
                      </div>
                      <div className="flex flex-wrap justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setPendingRestore(null)}
                          className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer"
                        >
                          Hủy
                        </button>
                        <button
                          type="button"
                          disabled={restoringBackup}
                          onClick={() => void handleConfirmSingleLessonRestore(false)}
                          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold cursor-pointer"
                        >
                          Chỉ mở vào trình soạn thảo
                        </button>
                        <button
                          type="button"
                          disabled={restoringBackup}
                          onClick={() => void handleConfirmSingleLessonRestore(true)}
                          className="px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold cursor-pointer"
                        >
                          {restoringBackup ? 'Đang khôi phục...' : 'Mở & Lưu vào Kho'}
                        </button>
                      </div>
                    </div>
                  )}

                  {pendingRestore && pendingRestore.kind === 'full-backup' && (
                    <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-3.5 space-y-3">
                      <div className="space-y-1.5 text-xs">
                        <p className="font-bold text-slate-900">
                          Đã nhận diện tệp sao lưu toàn hệ thống: {pendingRestore.fileName}
                        </p>
                        {pendingRestore.exportedAt && (
                          <p className="text-slate-600">
                            Thời điểm sao lưu:{' '}
                            <strong>
                              {new Date(pendingRestore.exportedAt).toLocaleString('vi-VN')}
                            </strong>
                          </p>
                        )}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1 text-[11px] text-slate-700">
                          <div className="bg-white rounded-lg px-2.5 py-1.5 border border-slate-200 tabular-nums">
                            Giáo án: <strong>{pendingRestore.counts.plans}</strong>
                          </div>
                          <div className="bg-white rounded-lg px-2.5 py-1.5 border border-slate-200 tabular-nums">
                            Học sinh &amp; AI: <strong>{pendingRestore.counts.students}</strong>
                          </div>
                          <div className="bg-white rounded-lg px-2.5 py-1.5 border border-slate-200 tabular-nums">
                            Phiếu đánh giá: <strong>{pendingRestore.counts.evaluations}</strong>
                          </div>
                          <div className="bg-white rounded-lg px-2.5 py-1.5 border border-slate-200 tabular-nums">
                            Tiến độ tuần: <strong>{pendingRestore.counts.weeklyProgress}</strong>
                          </div>
                          <div className="bg-white rounded-lg px-2.5 py-1.5 border border-slate-200 tabular-nums">
                            Biểu mẫu: <strong>{pendingRestore.counts.rubrics}</strong>
                          </div>
                          <div className="bg-white rounded-lg px-2.5 py-1.5 border border-slate-200 tabular-nums">
                            Bài diễn đàn: <strong>{pendingRestore.counts.forumPosts}</strong>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-1.5 text-xs">
                        <label className="flex items-start gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="restoreMode"
                            checked={restoreMode === 'merge'}
                            onChange={() => setRestoreMode('merge')}
                            className="mt-0.5 text-orange-600 focus:ring-orange-500"
                          />
                          <span>
                            <strong>Gộp thêm vào dữ liệu hiện có (Khuyến nghị):</strong> Giữ nguyên các mục hiện tại và bổ sung/cập nhật từ tệp sao lưu.
                          </span>
                        </label>
                        <label className="flex items-start gap-2 cursor-pointer text-rose-800">
                          <input
                            type="radio"
                            name="restoreMode"
                            checked={restoreMode === 'replace'}
                            onChange={() => setRestoreMode('replace')}
                            className="mt-0.5 text-rose-600 focus:ring-rose-500"
                          />
                          <span>
                            <strong>Thay thế toàn bộ dữ liệu hiện tại:</strong> Ghi đè toàn bộ kho bài giảng và dữ liệu hiện có bằng tệp sao lưu này.
                          </span>
                        </label>
                      </div>

                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          disabled={restoringBackup}
                          onClick={() => setPendingRestore(null)}
                          className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer"
                        >
                          Hủy
                        </button>
                        <button
                          type="button"
                          disabled={restoringBackup}
                          onClick={() => void handleConfirmFullRestore()}
                          className={`px-3.5 py-1.5 rounded-lg text-white text-xs font-semibold cursor-pointer disabled:opacity-60 ${
                            restoreMode === 'replace'
                              ? 'bg-rose-600 hover:bg-rose-700'
                              : 'bg-sky-600 hover:bg-sky-700'
                          }`}
                        >
                          {restoringBackup ? 'Đang khôi phục...' : 'Xác nhận khôi phục dữ liệu'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Browser local safety snapshot */}
                {browserSnapshot && (
                  <div className="border border-slate-200 rounded-xl p-3.5 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
                    <div className="space-y-0.5 text-xs">
                      <p className="font-semibold text-slate-900 flex items-center gap-1.5">
                        <History className="w-3.5 h-3.5 text-slate-600" />
                        <span>Bản lưu tạm tự động trên trình duyệt</span>
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Cập nhật lúc {new Date(browserSnapshot.exportedAt).toLocaleString('vi-VN')} ·{' '}
                        {browserSnapshot.data.plans.length} giáo án ·{' '}
                        {browserSnapshot.data.students.length} hồ sơ học sinh
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={restoringBackup}
                      onClick={() => void handleRestoreBrowserSnapshot()}
                      className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-xs font-semibold cursor-pointer"
                    >
                      Khôi phục bản lưu tạm
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal: Explicit User Confirmation for Google Drive Update / Delete */}
      {driveConfirm && (
        <div className="no-print fixed inset-0 z-[60] bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-5 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-start gap-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  driveConfirm.type === 'delete'
                    ? 'bg-rose-100 text-rose-700'
                    : 'bg-amber-100 text-amber-700'
                }`}
              >
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-slate-900">
                  {driveConfirm.type === 'delete'
                    ? 'Xóa tệp giáo án khỏi Google Drive?'
                    : driveConfirm.type === 'overwrite-docx'
                      ? 'Cập nhật tệp Word (.docx) trên Google Drive?'
                      : 'Cập nhật giáo án trên Google Drive?'}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {driveConfirm.type === 'delete' ? (
                    <>
                      Tệp <strong>{driveConfirm.targetFile.name}</strong> trong thư mục{' '}
                      <strong>{DRIVE_REPO_FOLDER_NAME}</strong> sẽ bị xóa khỏi Google Drive. Hành động này không thể hoàn tác.
                    </>
                  ) : (
                    <>
                      Nội dung giáo án hiện tại (<strong>{plan.lessonTitle}</strong>) sẽ ghi đè lên tệp{' '}
                      <strong>{driveConfirm.targetFile.name}</strong> đang lưu trên Google Drive.
                    </>
                  )}
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                disabled={driveBusyAction === driveConfirm.targetFile.id}
                onClick={() => setDriveConfirm(null)}
                className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="button"
                disabled={driveBusyAction === driveConfirm.targetFile.id}
                onClick={() => void handleConfirmDriveMutation()}
                className={`px-4 py-2 rounded-lg text-white text-xs font-semibold cursor-pointer disabled:opacity-60 ${
                  driveConfirm.type === 'delete'
                    ? 'bg-rose-600 hover:bg-rose-700'
                    : 'bg-orange-600 hover:bg-orange-700'
                }`}
              >
                {driveBusyAction === driveConfirm.targetFile.id
                  ? 'Đang xử lý...'
                  : driveConfirm.type === 'delete'
                    ? 'Xác nhận xóa'
                    : 'Xác nhận cập nhật'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Online Share */}
      {showShareModal && (
        <div className="no-print fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-5 border border-slate-200 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Chia sẻ giáo án trực tuyến
                </h3>
                <p className="text-xs text-slate-500">
                  Đồng nghiệp và học sinh có thể xem bản A4, in PDF hoặc tải .docx
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowShareModal(false)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700">
                Liên kết chia sẻ công khai
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  readOnly
                  value={shareUrl}
                  className="flex-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-mono text-slate-700"
                />
                <button
                  type="button"
                  onClick={handleCopyShareUrl}
                  className="px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? 'Đã chép' : 'Sao chép'}</span>
                </button>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowShareModal(false)}
                className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
              >
                Đóng
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowShareModal(false);
                  onOpenSharePreview(shareIdActive);
                }}
                className="px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Mở trang chia sẻ</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Full Đề cương tổng thể & PPCT 70 tiết */}
      {showCurriculumModal && (
        <div className="no-print fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-5xl w-full p-5 border border-slate-200 shadow-xl flex flex-col max-h-[88vh]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Chương trình Giáo dục thể chất THPT — Bóng rổ {activeGrade} (Tổng cộng: 70 tiết)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Đầy đủ Đề cương tổng thể &amp; PPCT chi tiết 70 tiết Khối {activeGrade} (SGK Kết nối tri thức)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowCurriculumModal(false)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-b border-slate-100">
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => setCurriculumModalTab('outline')}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                    curriculumModalTab === 'outline'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Đề cương tổng thể (70 tiết)
                </button>
                <button
                  type="button"
                  onClick={() => setCurriculumModalTab('ppct')}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                    curriculumModalTab === 'ppct'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Phân phối chương trình (Tiết 1 → Tiết 70)
                </button>
              </div>

              {curriculumModalTab === 'ppct' && (
                <input
                  type="text"
                  value={ppctSearch}
                  onChange={(e) => setPpctSearch(e.target.value)}
                  placeholder="Tìm theo tiết, tuần, tên bài trong PPCT..."
                  className="w-full sm:w-72 rounded-lg border border-slate-300 px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              )}
            </div>

            <div className="flex-1 overflow-y-auto pt-3">
              {curriculumModalTab === 'outline' ? (
                activeGrade === '11' ? (
                  <div className="space-y-3">
                    <table className="w-full border-collapse border border-slate-300 text-xs">
                      <thead>
                        <tr className="bg-slate-100 text-slate-900 font-bold">
                          <th className="border border-slate-300 px-3 py-2 text-center w-14">STT</th>
                          <th className="border border-slate-300 px-3 py-2 text-left">
                            Phần / Chủ đề / Bài (GDTC 11 – Bóng rổ KNTT)
                          </th>
                          <th className="border border-slate-300 px-3 py-2 text-center w-28">
                            Số tiết
                          </th>
                          <th className="border border-slate-300 px-3 py-2 text-left w-48">
                            Tiết theo PPCT Khối 11
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="bg-slate-200/70 font-bold text-slate-900">
                          <td colSpan={4} className="border border-slate-300 px-3 py-2 text-center">
                            Phần một. KIẾN THỨC CHUNG
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 px-3 py-2 text-center font-semibold">1</td>
                          <td className="border border-slate-300 px-3 py-2 font-semibold text-slate-900">
                            Chủ đề: Sử dụng các yếu tố tự nhiên và dinh dưỡng để rèn luyện sức khoẻ và phát triển thể chất
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center text-slate-500">Lồng ghép</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Tiết 3</td>
                        </tr>

                        <tr className="bg-slate-200/70 font-bold text-slate-900">
                          <td colSpan={4} className="border border-slate-300 px-3 py-2 text-center">
                            Phần hai. THỂ THAO TỰ CHỌN – BÓNG RỔ 11
                          </td>
                        </tr>

                        <tr>
                          <td rowSpan={3} className="border border-slate-300 px-3 py-2 text-center font-semibold align-middle">2</td>
                          <td className="border border-slate-300 px-3 py-2 font-bold text-slate-900">
                            Chủ đề 1: Vai trò, tác dụng của môn bóng rổ đối với sự phát triển thể chất – Các tình huống được phát bóng biên và ném phạt trong thi đấu môn Bóng rổ
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center text-slate-500">Lồng ghép</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Tiết 1, 2, 4–8</td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 px-3 py-2 pl-6 text-slate-800">
                            Bài 1: Vai trò, tác dụng của môn Bóng rổ đối với sự phát triển thể chất
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center text-slate-500">Lồng ghép</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Tiết 1, 4, 5</td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 px-3 py-2 pl-6 text-slate-800">
                            Bài 2: Các tình huống được phát bóng biên và ném phạt trong thi đấu môn Bóng rổ
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center text-slate-500">Lồng ghép</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Tiết 2, 6, 7, 8</td>
                        </tr>

                        <tr className="bg-orange-50/40">
                          <td rowSpan={4} className="border border-slate-300 px-3 py-2 text-center font-semibold align-middle bg-white">3</td>
                          <td className="border border-slate-300 px-3 py-2 font-bold text-slate-900">
                            Chủ đề 2: Kĩ thuật chuyền bóng – Nhảy dừng bắt bóng, xoay chân trụ – Nhảy ném rổ
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-bold text-slate-900">20 tiết</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Tiết 2–22</td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 px-3 py-2 pl-6 text-slate-800">
                            Bài 1: Kĩ thuật chuyền bóng một tay bên hông và hai tay trên đầu
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-mono font-semibold">4</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Tiết 2–6</td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 px-3 py-2 pl-6 text-slate-800">
                            Bài 2: Kĩ thuật nhảy dừng bắt bóng và xoay chân trụ
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-mono font-semibold">8</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Tiết 7–14</td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 px-3 py-2 pl-6 text-slate-800">
                            Bài 3: Kĩ thuật nhảy ném rổ một tay trên vai
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-mono font-semibold">8</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Tiết 15–22</td>
                        </tr>

                        <tr className="bg-orange-50/40">
                          <td rowSpan={3} className="border border-slate-300 px-3 py-2 text-center font-semibold align-middle bg-white">4</td>
                          <td className="border border-slate-300 px-3 py-2 font-bold text-slate-900">
                            Chủ đề 3: Phối hợp động tác giả dẫn bóng và ném rổ
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-bold text-slate-900">16 tiết</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Tiết 24–31, 33–40</td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 px-3 py-2 pl-6 text-slate-800">
                            Bài 1: Phối hợp động tác giả và kĩ thuật dẫn bóng
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-mono font-semibold">8</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Tiết 24–31</td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 px-3 py-2 pl-6 text-slate-800">
                            Bài 2: Kĩ thuật bước lên ném rổ và động tác giả trước khi ném rổ
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-mono font-semibold">8</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Tiết 33–40</td>
                        </tr>

                        <tr className="bg-orange-50/40">
                          <td rowSpan={3} className="border border-slate-300 px-3 py-2 text-center font-semibold align-middle bg-white">5</td>
                          <td className="border border-slate-300 px-3 py-2 font-bold text-slate-900">
                            Chủ đề 4: Chiến thuật thi đấu cơ bản
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-bold text-slate-900">27 tiết</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Tiết 41–57, 59–68</td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 px-3 py-2 pl-6 text-slate-800">
                            Bài 1: Chiến thuật tấn công phối hợp nhóm 2 – 3 người
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-mono font-semibold">17</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Tiết 41–57</td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 px-3 py-2 pl-6 text-slate-800">
                            Bài 2: Chiến thuật phòng thủ khu vực (thủ liên phòng)
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-mono font-semibold">10</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Tiết 59–68</td>
                        </tr>

                        <tr>
                          <td className="border border-slate-300 px-3 py-2 text-center font-semibold">6</td>
                          <td className="border border-slate-300 px-3 py-2 font-bold text-slate-900">
                            Kiểm tra và đánh giá môn Bóng rổ
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-bold text-slate-900">7 tiết</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Tiết 23, 32, 58, 69, 70</td>
                        </tr>

                        <tr className="bg-slate-100 font-bold text-slate-900">
                          <td className="border border-slate-300 px-3 py-2 text-center">7</td>
                          <td className="border border-slate-300 px-3 py-2">Tổng cộng</td>
                          <td className="border border-slate-300 px-3 py-2 text-center">70 tiết</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono">70 tiết (35 tuần)</td>
                        </tr>
                      </tbody>
                    </table>

                    <p className="text-xs italic text-slate-700">
                      <strong>Lưu ý:</strong> Việc dạy học phần kiến thức chung (SGK tr. 4–8) và Chủ đề 1 (SGK tr. 9–17) sẽ được lồng ghép vào các buổi học thực hành đầu học kì I (PPCT Tiết 1–8).
                    </p>
                  </div>
                ) : activeGrade === '12' ? (
                  <div className="space-y-3">
                    <table className="w-full border-collapse border border-slate-300 text-xs">
                      <thead>
                        <tr className="bg-slate-100 text-slate-900 font-bold">
                          <th className="border border-slate-300 px-3 py-2 text-center w-14">STT</th>
                          <th className="border border-slate-300 px-3 py-2 text-left">
                            Tên Phần / Chủ đề / Bài (GDTC 12 – Bóng rổ KNTT)
                          </th>
                          <th className="border border-slate-300 px-3 py-2 text-center w-28">
                            Số tiết
                          </th>
                          <th className="border border-slate-300 px-3 py-2 text-left w-48">
                            Tiết theo PPCT Khối 12
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="bg-slate-200/70 font-bold text-slate-900">
                          <td colSpan={4} className="border border-slate-300 px-3 py-2 text-center">
                            Phần một. KIẾN THỨC CHUNG
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 px-3 py-2 text-center font-semibold">1</td>
                          <td className="border border-slate-300 px-3 py-2 font-semibold text-slate-900">
                            Chủ đề: Sử dụng các yếu tố tự nhiên, dinh dưỡng để rèn luyện sức khoẻ và phát triển thể chất
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center text-slate-500">Lồng ghép</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Tiết 1, 2</td>
                        </tr>

                        <tr className="bg-slate-200/70 font-bold text-slate-900">
                          <td colSpan={4} className="border border-slate-300 px-3 py-2 text-center">
                            Phần hai. THỂ THAO TỰ CHỌN – BÓNG RỔ 12
                          </td>
                        </tr>

                        <tr className="bg-orange-50/40">
                          <td rowSpan={3} className="border border-slate-300 px-3 py-2 text-center font-semibold align-middle bg-white">2</td>
                          <td className="border border-slate-300 px-3 py-2 font-bold text-slate-900">
                            Chủ đề 1: Những vấn đề chung
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-bold text-slate-900">5 tiết</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Lồng ghép Tiết 1–8</td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 px-3 py-2 pl-6 text-slate-800">
                            Bài 1: Vai trò, ảnh hưởng của môn Bóng rổ đối với sức khoẻ và xã hội; Kế hoạch tập luyện môn Bóng rổ
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-mono font-semibold">2</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Tiết 1–4</td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 px-3 py-2 pl-6 text-slate-800">
                            Bài 2: Một số điều luật thi đấu bóng rổ 3×3 và phương pháp trọng tài
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-mono font-semibold">3</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Tiết 3–8</td>
                        </tr>

                        <tr className="bg-orange-50/40">
                          <td rowSpan={4} className="border border-slate-300 px-3 py-2 text-center font-semibold align-middle bg-white">3</td>
                          <td className="border border-slate-300 px-3 py-2 font-bold text-slate-900">
                            Chủ đề 2: Kĩ thuật di chuyển và chuyền bóng
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-bold text-slate-900">18 tiết</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Tiết 5–18, 20–25</td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 px-3 py-2 pl-6 text-slate-800">
                            Bài 1: Kĩ thuật di chuyển đổi hướng hình chữ V
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-mono font-semibold">6</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Tiết 5–12</td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 px-3 py-2 pl-6 text-slate-800">
                            Bài 2: Kĩ thuật chặn người tranh bóng bật bảng
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-mono font-semibold">6</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Tiết 13–18</td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 px-3 py-2 pl-6 text-slate-800">
                            Bài 3: Kĩ thuật chuyền bóng một tay trên cao
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-mono font-semibold">6</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Tiết 20–25</td>
                        </tr>

                        <tr className="bg-orange-50/40">
                          <td rowSpan={3} className="border border-slate-300 px-3 py-2 text-center font-semibold align-middle bg-white">4</td>
                          <td className="border border-slate-300 px-3 py-2 font-bold text-slate-900">
                            Chủ đề 3: Kĩ thuật ném rổ
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-bold text-slate-900">16 tiết</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Tiết 26–33, 35–41</td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 px-3 py-2 pl-6 text-slate-800">
                            Bài 1: Kĩ thuật xoay người 180° ném rổ
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-mono font-semibold">8</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Tiết 26–33</td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 px-3 py-2 pl-6 text-slate-800">
                            Bài 2: Kĩ thuật ném bóng khi đứng dưới rổ
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-mono font-semibold">8</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Tiết 35–41</td>
                        </tr>

                        <tr className="bg-orange-50/40">
                          <td rowSpan={3} className="border border-slate-300 px-3 py-2 text-center font-semibold align-middle bg-white">5</td>
                          <td className="border border-slate-300 px-3 py-2 font-bold text-slate-900">
                            Chủ đề 4: Chiến thuật thi đấu
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-bold text-slate-900">24 tiết</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Tiết 42–53, 55–68</td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 px-3 py-2 pl-6 text-slate-800">
                            Bài 1: Chiến thuật tấn công nhanh
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-mono font-semibold">12</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Tiết 42–53</td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 px-3 py-2 pl-6 text-slate-800">
                            Bài 2: Chiến thuật phòng thủ kèm người 1 – 1 nửa sân
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-mono font-semibold">12</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Tiết 55–68</td>
                        </tr>

                        <tr>
                          <td className="border border-slate-300 px-3 py-2 text-center font-semibold">6</td>
                          <td className="border border-slate-300 px-3 py-2 font-bold text-slate-900">
                            Kiểm tra, đánh giá môn Bóng rổ
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-bold text-slate-900">7 tiết</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">Tiết 19, 34, 54, 69, 70</td>
                        </tr>

                        <tr className="bg-slate-100 font-bold text-slate-900">
                          <td className="border border-slate-300 px-3 py-2 text-center">7</td>
                          <td className="border border-slate-300 px-3 py-2">Tổng cộng</td>
                          <td className="border border-slate-300 px-3 py-2 text-center">70 tiết</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono">70 tiết (35 tuần)</td>
                        </tr>
                      </tbody>
                    </table>

                    <p className="text-xs italic text-slate-700">
                      <strong>Lưu ý:</strong> Kiến thức chung (SGK tr. 4–10) và Chủ đề 1 (SGK tr. 11–24) được tổ chức lồng ghép vào các tiết thực hành đầu học kì I theo PPCT Khối 12 (Tiết 1–8).
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <table className="w-full border-collapse border border-slate-300 text-xs">
                      <thead>
                        <tr className="bg-slate-100 text-slate-900 font-bold">
                          <th className="border border-slate-300 px-3 py-2 text-center w-14">STT</th>
                          <th className="border border-slate-300 px-3 py-2 text-left">
                            Tên Phần / Chủ đề / Bài
                          </th>
                          <th className="border border-slate-300 px-3 py-2 text-center w-28">
                            Số tiết
                          </th>
                          <th className="border border-slate-300 px-3 py-2 text-left w-44">
                            Tiết theo PPCT
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="bg-slate-200/70 font-bold text-slate-900">
                          <td colSpan={4} className="border border-slate-300 px-3 py-2 text-center">
                            Phần một. KIẾN THỨC CHUNG
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 px-3 py-2 text-center font-semibold">
                            1
                          </td>
                          <td className="border border-slate-300 px-3 py-2 font-semibold text-slate-900">
                            Chủ đề: Sử dụng các yếu tố tự nhiên và dinh dưỡng để rèn luyện sức khỏe và
                            phát triển thể chất
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center text-slate-500">
                            Lồng ghép
                          </td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">
                            Tiết 1, 2
                          </td>
                        </tr>

                        <tr className="bg-slate-200/70 font-bold text-slate-900">
                          <td colSpan={4} className="border border-slate-300 px-3 py-2 text-center">
                            Phần hai. THỂ THAO TỰ CHỌN – BÓNG RỔ
                          </td>
                        </tr>

                        <tr>
                          <td
                            rowSpan={3}
                            className="border border-slate-300 px-3 py-2 text-center font-semibold align-middle"
                          >
                            2
                          </td>
                          <td className="border border-slate-300 px-3 py-2 font-semibold text-slate-900">
                            Chủ đề 1: Sơ lược lịch sử phát triển – Một số điều luật cơ bản về sân tập,
                            dụng cụ và thi đấu bóng rổ
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center text-slate-500">
                            Lồng ghép
                          </td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">
                            Tiết 3, 4, 12, 22, 32, 44
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 px-3 py-2 pl-6 text-slate-800">
                            Bài 1: Sơ lược lịch sử phát triển môn Bóng rổ trên thế giới và Việt Nam
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center text-slate-500">
                            Lồng ghép
                          </td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">
                            Tiết 3, 4
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 px-3 py-2 pl-6 text-slate-800">
                            Bài 2: Một số điều luật cơ bản về sân tập, dụng cụ và thi đấu bóng rổ
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center text-slate-500">
                            Lồng ghép
                          </td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">
                            Tiết 12, 22, 32, 44
                          </td>
                        </tr>

                        <tr className="bg-orange-50/40">
                          <td
                            rowSpan={4}
                            className="border border-slate-300 px-3 py-2 text-center font-semibold align-middle bg-white"
                          >
                            3
                          </td>
                          <td className="border border-slate-300 px-3 py-2 font-bold text-slate-900">
                            Chủ đề 2: Kĩ thuật di chuyển – dẫn và chuyền bóng
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-bold text-slate-900">
                            27 tiết
                          </td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">
                            Tiết 1–11, 12–20, 22–30
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 px-3 py-2 pl-6 text-slate-800">
                            Bài 1: Kĩ thuật di chuyển
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-mono font-semibold">
                            9
                          </td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">
                            Tiết 1–11
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 px-3 py-2 pl-6 text-slate-800">
                            Bài 2: Kĩ thuật dẫn bóng
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-mono font-semibold">
                            9
                          </td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">
                            Tiết 12–20
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 px-3 py-2 pl-6 text-slate-800">
                            Bài 3: Kĩ thuật bắt và chuyền bóng bằng hai tay trước ngực
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-mono font-semibold">
                            9
                          </td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">
                            Tiết 22–30
                          </td>
                        </tr>

                        <tr className="bg-orange-50/40">
                          <td
                            rowSpan={4}
                            className="border border-slate-300 px-3 py-2 text-center font-semibold align-middle bg-white"
                          >
                            4
                          </td>
                          <td className="border border-slate-300 px-3 py-2 font-bold text-slate-900">
                            Chủ đề 3: Kĩ thuật ném rổ
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-bold text-slate-900">
                            36 tiết
                          </td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">
                            Tiết 32–43, 44–55, 56–61, 63–68
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 px-3 py-2 pl-6 text-slate-800">
                            Bài 1: Kĩ thuật tại chỗ ném rổ bằng một tay trên vai
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-mono font-semibold">
                            12
                          </td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">
                            Tiết 32–43
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 px-3 py-2 pl-6 text-slate-800">
                            Bài 2: Phối hợp kĩ thuật dẫn bóng tại chỗ và ném rổ
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-mono font-semibold">
                            12
                          </td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">
                            Tiết 44–55
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 px-3 py-2 pl-6 text-slate-800">
                            Bài 3: Phối hợp kĩ thuật di chuyển ném rổ bằng một tay trên vai
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-mono font-semibold">
                            12
                          </td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">
                            Tiết 56–61, 63–68
                          </td>
                        </tr>

                        <tr>
                          <td className="border border-slate-300 px-3 py-2 text-center font-semibold">
                            5
                          </td>
                          <td className="border border-slate-300 px-3 py-2 font-bold text-slate-900">
                            Kiểm tra và đánh giá môn Bóng rổ
                          </td>
                          <td className="border border-slate-300 px-3 py-2 text-center font-bold text-slate-900">
                            7 tiết
                          </td>
                          <td className="border border-slate-300 px-3 py-2 font-mono text-slate-700">
                            Tiết 21, 31, 62, 69, 70
                          </td>
                        </tr>

                        <tr className="bg-slate-100 font-bold text-slate-900">
                          <td className="border border-slate-300 px-3 py-2 text-center">6</td>
                          <td className="border border-slate-300 px-3 py-2">Tổng cộng</td>
                          <td className="border border-slate-300 px-3 py-2 text-center">70 tiết</td>
                          <td className="border border-slate-300 px-3 py-2 font-mono">
                            70 tiết (35 tuần)
                          </td>
                        </tr>
                      </tbody>
                    </table>

                    <p className="text-xs italic text-slate-700">
                      <strong>Lưu ý:</strong> Việc dạy học kiến thức phần chung và chủ đề 1 sẽ được
                      lồng ghép vào các buổi học thực hành.
                    </p>
                  </div>
                )
              ) : (
                <table className="w-full border-collapse border border-slate-200 text-xs">
                  <thead className="sticky top-0 bg-slate-100 text-slate-800 font-bold z-10">
                    <tr>
                      <th className="border border-slate-200 px-3 py-2 text-center w-20">Tuần</th>
                      <th className="border border-slate-200 px-3 py-2 text-center w-16">Tiết</th>
                      <th className="border border-slate-200 px-3 py-2 text-left">
                        Tên bài (Theo file PPCT Khối {activeGrade} – Giáo dục thể chất – Bóng rổ)
                      </th>
                      <th className="border border-slate-200 px-3 py-2 text-left w-56">
                        Thuộc Chủ đề / Bài (Đề cương)
                      </th>
                      <th className="border border-slate-200 px-3 py-2 text-right w-28">
                        Thao tác
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPPCTModalRows.map((row) => {
                      const parts = row.ppctTitle.split(' / ');
                      const isActive = row.period === selectedPPCT;
                      const pkg = getLessonAssessmentPackage(activeGrade, row.period);
                      return (
                        <tr
                          key={row.period}
                          className={
                            isActive
                              ? 'bg-orange-50/70'
                              : row.isExam
                                ? 'bg-amber-50/40'
                                : 'hover:bg-slate-50'
                          }
                        >
                          <td className="border border-slate-200 px-3 py-2 text-center font-mono tabular-nums text-slate-600">
                            Tuần {row.week}
                          </td>
                          <td className="border border-slate-200 px-3 py-2 text-center font-mono font-bold tabular-nums text-slate-900">
                            {row.period}
                          </td>
                          <td className="border border-slate-200 px-3 py-2 text-slate-900">
                            {parts.length > 1 ? (
                              <div className="space-y-0.5">
                                {parts.map((line, i) => (
                                  <div key={i} className={i === 0 ? 'text-slate-700' : 'font-semibold'}>
                                    - {line}
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <span className={row.isExam ? 'font-bold' : 'font-medium'}>
                                {row.ppctTitle}
                              </span>
                            )}
                          </td>
                          <td className="border border-slate-200 px-3 py-2 text-[11px] text-slate-600">
                            <div className="font-semibold text-slate-800">
                              {row.outlineLessonTitle}
                            </div>
                            <div>{row.allocatedPeriodsLabel}</div>
                            {pkg && (
                              <div className="mt-1 inline-flex items-center px-1.5 py-0.5 rounded bg-indigo-50 border border-indigo-200 text-indigo-800 text-[10px] font-semibold">
                                {getMilestoneTagLabel(pkg.milestoneKind)} · Đặc tả &amp; Rubric Đ/CĐ
                              </div>
                            )}
                          </td>
                          <td className="border border-slate-200 px-3 py-2 text-right">
                            <button
                              type="button"
                              onClick={() => {
                                handleLoadPPCTPeriod(row.period, true);
                                setShowCurriculumModal(false);
                              }}
                              className="px-2.5 py-1 rounded-md bg-orange-600 hover:bg-orange-700 text-white text-[11px] font-semibold cursor-pointer"
                            >
                              Soạn tiết này
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
