import { useCallback, useEffect, useRef, useState } from 'react';
import { User } from 'firebase/auth';
import { EvaluationAndProgress } from './components/EvaluationAndProgress';
import { LessonEditorWorkspace } from './components/LessonEditorWorkspace';
import { PersonalizedLearningAI } from './components/PersonalizedLearningAI';
import { OfflineIndicator, PWAInstallBanner } from './components/PWAInstallPrompt';
import { SharedPlanView } from './components/SharedPlanView';
import { TeacherForum } from './components/TeacherForum';
import { TechniqueVideoHub } from './components/TechniqueVideoHub';
import { CloudSyncStatus, TopBar } from './components/TopBar';
import {
  buildPlanFromPPCTPeriod,
  buildStarterPlanForGradeTrack,
  DEFAULT_RUBRICS,
  resolveThptGrade,
} from './data/basketball10Curriculum';
import { formatCloudErrorMessage } from './firebase';
import {
  deleteCloudLessonPlan,
  sanitizeFirestoreId,
  signInForCloudSync,
  signOutCloud,
  subscribeCloudAuth,
  subscribeCloudLessonPlans,
  syncLocalPlansToCloud,
  upsertCloudLessonPlan,
} from './services/lessonCloudSync';
import {
  AppSection,
  EvaluationRecord,
  EvaluationRubric,
  ForumPost,
  LessonPlan,
  StudentProfile,
  TechniqueVideoLink,
  WeeklyProgressEntry,
} from './types';
import {
  AppBackupData,
  downloadFullBackupJson,
  FullBackupEnvelope,
  saveLocalSafetySnapshot,
} from './utils/backupRestore';
import { exportElementToPdf, tryBrowserPrint } from './utils/pdfExport';

export default function App() {
  const [activeSection, setActiveSection] = useState<AppSection>('editor');
  const [currentPlan, setCurrentPlan] = useState<LessonPlan>(() =>
    buildPlanFromPPCTPeriod(1, { layoutStyle: 'steps_table' })
  );
  const [savedPlans, setSavedPlans] = useState<LessonPlan[]>([]);
  const [rubrics, setRubrics] = useState<EvaluationRubric[]>(DEFAULT_RUBRICS);
  const [evaluations, setEvaluations] = useState<EvaluationRecord[]>([]);
  const [weeklyProgress, setWeeklyProgress] = useState<WeeklyProgressEntry[]>([]);
  const [students, setStudents] = useState<StudentProfile[]>([]);
  const [forumPosts, setForumPosts] = useState<ForumPost[]>([]);
  const [customVideos, setCustomVideos] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem('eduplan_custom_videos');
      return raw ? (JSON.parse(raw) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });
  const [techniqueLinks, setTechniqueLinks] = useState<Record<string, TechniqueVideoLink[]>>(() => {
    try {
      const rawLinks = localStorage.getItem('eduplan_technique_links');
      if (rawLinks) {
        return JSON.parse(rawLinks) as Record<string, TechniqueVideoLink[]>;
      }
      const rawLegacy = localStorage.getItem('eduplan_custom_videos');
      if (rawLegacy) {
        const legacyMap = JSON.parse(rawLegacy) as Record<string, string>;
        const migrated: Record<string, TechniqueVideoLink[]> = {};
        for (const [techId, url] of Object.entries(legacyMap)) {
          if (typeof url === 'string' && url.trim()) {
            migrated[techId] = [
              {
                id: `vid_legacy_${techId}`,
                title: 'Video minh họa kỹ thuật',
                url: url.trim(),
              },
            ];
          }
        }
        return migrated;
      }
      return {};
    } catch {
      return {};
    }
  });

  const [shareIdView, setShareIdView] = useState<string | null>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('share');
  });
  const [sharedPlan, setSharedPlan] = useState<LessonPlan | null>(null);
  const [sharedLoading, setSharedLoading] = useState(false);
  const [sharedError, setSharedError] = useState<string | null>(null);

  const [toast, setToast] = useState<{ msg: string; isError?: boolean } | null>(null);
  const [exportingPdf, setExportingPdf] = useState(false);

  // Cloud Sync (Firestore + Firebase Auth) states
  const [cloudUser, setCloudUser] = useState<User | null>(null);
  const [cloudAuthReady, setCloudAuthReady] = useState(false);
  const [cloudPlans, setCloudPlans] = useState<LessonPlan[]>([]);
  const [cloudSyncStatus, setCloudSyncStatus] = useState<CloudSyncStatus>('idle');
  const [cloudLastSyncedAt, setCloudLastSyncedAt] = useState<string | null>(null);
  const [cloudSyncError, setCloudSyncError] = useState<string | null>(null);
  const [isSigningInCloud, setIsSigningInCloud] = useState(false);
  const [cloudModalRequestNonce, setCloudModalRequestNonce] = useState(0);

  const knownCloudIdsRef = useRef<Set<string>>(new Set());
  const didInitialCloudSyncRef = useRef<string | null>(null);
  const savedPlansRef = useRef<LessonPlan[]>(savedPlans);
  savedPlansRef.current = savedPlans;
  const userEditedPlanRef = useRef(false);

  const activeGrade = resolveThptGrade(currentPlan.gradeLevel, currentPlan.subjectName);
  const titleGrade =
    shareIdView && sharedPlan
      ? resolveThptGrade(sharedPlan.gradeLevel, sharedPlan.subjectName)
      : activeGrade;

  useEffect(() => {
    document.title = `EduPlan 5512 — Bóng Rổ ${titleGrade} GDPT 2018`;
  }, [titleGrade]);

  const notify = useCallback((msg: string, isError = false) => {
    setToast({ msg, isError });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const [bootstrapped, setBootstrapped] = useState(false);

  // Load initial data from Express server
  useEffect(() => {
    fetch('/api/bootstrap')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.plans)) {
          setSavedPlans((prev) => {
            if (prev.length === 0) return data.plans;
            const byId = new Map<string, LessonPlan>();
            [...data.plans, ...prev].forEach((p: LessonPlan) => {
              const key = sanitizeFirestoreId(p.id);
              const existing = byId.get(key);
              if (
                !existing ||
                (Date.parse(p.updatedAt || '') || 0) >= (Date.parse(existing.updatedAt || '') || 0)
              ) {
                byId.set(key, p);
              }
            });
            return Array.from(byId.values()).sort(
              (a, b) => (Date.parse(b.updatedAt || '') || 0) - (Date.parse(a.updatedAt || '') || 0)
            );
          });
          if (data.plans[0] && !userEditedPlanRef.current) {
            setCurrentPlan(data.plans[0]);
          }
        }
        if (Array.isArray(data.rubrics) && data.rubrics.length > 0) setRubrics(data.rubrics);
        if (Array.isArray(data.evaluations)) setEvaluations(data.evaluations);
        if (Array.isArray(data.weeklyProgress)) setWeeklyProgress(data.weeklyProgress);
        if (Array.isArray(data.students)) setStudents(data.students);
        if (Array.isArray(data.forumPosts)) setForumPosts(data.forumPosts);
        if (data.customVideos && typeof data.customVideos === 'object') {
          setCustomVideos((prev) => {
            const merged = { ...prev, ...data.customVideos };
            Object.keys(merged).forEach((k) => {
              if (!merged[k]) delete merged[k];
            });
            try {
              localStorage.setItem('eduplan_custom_videos', JSON.stringify(merged));
            } catch {
              // Ignore storage error
            }
            return merged;
          });
        }
        if (data.techniqueLinks && typeof data.techniqueLinks === 'object') {
          setTechniqueLinks((prev) => {
            const serverMap = data.techniqueLinks as Record<string, TechniqueVideoLink[]>;
            const merged: Record<string, TechniqueVideoLink[]> = { ...prev };
            for (const [techId, list] of Object.entries(serverMap)) {
              if (Array.isArray(list) && list.length > 0) {
                const existing = Array.isArray(merged[techId]) ? merged[techId] : [];
                const byUrl = new Map<string, TechniqueVideoLink>();
                list.forEach((item) => {
                  if (item?.url) byUrl.set(item.url, item);
                });
                existing.forEach((item) => {
                  if (item?.url && !byUrl.has(item.url)) byUrl.set(item.url, item);
                });
                merged[techId] = Array.from(byUrl.values());
              }
            }
            try {
              localStorage.setItem('eduplan_technique_links', JSON.stringify(merged));
            } catch {
              // Ignore storage error
            }
            return merged;
          });
        }
        setBootstrapped(true);
      })
      .catch(() => {
        notify('Không thể tải dữ liệu từ máy chủ, đang dùng dữ liệu mặc định.', true);
      });
  }, [notify]);

  // Keep a resilient local browser snapshot whenever workspace data changes
  useEffect(() => {
    if (!bootstrapped) return;
    saveLocalSafetySnapshot({
      plans: savedPlans,
      rubrics,
      evaluations,
      weeklyProgress,
      students,
      forumPosts,
      customVideos,
      techniqueLinks,
    });
  }, [
    bootstrapped,
    savedPlans,
    rubrics,
    evaluations,
    weeklyProgress,
    students,
    forumPosts,
    customVideos,
    techniqueLinks,
  ]);

  // Load shared plan when shareIdView is active
  useEffect(() => {
    if (!shareIdView) {
      setSharedPlan(null);
      setSharedError(null);
      return;
    }
    setSharedLoading(true);
    setSharedError(null);
    fetch(`/api/share/${encodeURIComponent(shareIdView)}`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Không tìm thấy bài giảng chia sẻ.');
        setSharedPlan(data);
      })
      .catch((err) => {
        setSharedError(err instanceof Error ? err.message : 'Lỗi tải bài giảng.');
      })
      .finally(() => setSharedLoading(false));
  }, [shareIdView]);

  const openSharePreview = (shareId: string) => {
    const url = new URL(window.location.href);
    url.searchParams.set('share', shareId);
    window.history.pushState({}, '', url.toString());
    setShareIdView(shareId);
  };

  const closeSharePreview = () => {
    const url = new URL(window.location.href);
    url.searchParams.delete('share');
    window.history.pushState({}, '', url.toString());
    setShareIdView(null);
  };

  // Subscribe to Firebase Auth state for Cloud Sync
  useEffect(() => {
    const unsubscribe = subscribeCloudAuth((user) => {
      setCloudUser(user);
      setCloudAuthReady(true);
      if (!user) {
        didInitialCloudSyncRef.current = null;
        knownCloudIdsRef.current.clear();
        setCloudPlans([]);
        setCloudSyncStatus('idle');
        setCloudSyncError(null);
      }
    });
    return () => unsubscribe();
  }, []);

  // Real-time Firestore Cloud Sync subscription (ONLY when auth is ready & verified)
  useEffect(() => {
    if (!cloudAuthReady || !cloudUser || !cloudUser.emailVerified) {
      return;
    }

    setCloudSyncStatus('syncing');
    setCloudSyncError(null);

    const unsubscribe = subscribeCloudLessonPlans(
      cloudUser,
      (incomingCloudPlans) => {
        knownCloudIdsRef.current = new Set(
          incomingCloudPlans.map((p) => sanitizeFirestoreId(p.id))
        );
        setCloudPlans(incomingCloudPlans);
        setCloudSyncStatus('synced');
        setCloudLastSyncedAt(new Date().toISOString());
        setCloudSyncError(null);

        // Merge cloud plans into local savedPlans (newest updatedAt wins)
        setSavedPlans((prev) => {
          const merged = new Map<string, LessonPlan>();
          prev.forEach((p) => merged.set(sanitizeFirestoreId(p.id), p));
          incomingCloudPlans.forEach((cp) => {
            const key = sanitizeFirestoreId(cp.id);
            const existing = merged.get(key);
            const cloudTime = Date.parse(cp.updatedAt || '') || 0;
            const localTime = existing ? Date.parse(existing.updatedAt || '') || 0 : -1;
            if (!existing || cloudTime >= localTime) {
              merged.set(key, cp);
            }
          });
          return Array.from(merged.values()).sort(
            (a, b) => (Date.parse(b.updatedAt || '') || 0) - (Date.parse(a.updatedAt || '') || 0)
          );
        });

        // One-time initial push of local-only or newer local plans up to cloud
        if (bootstrapped && didInitialCloudSyncRef.current !== cloudUser.uid) {
          didInitialCloudSyncRef.current = cloudUser.uid;
          void syncLocalPlansToCloud(cloudUser, savedPlansRef.current, incomingCloudPlans).catch(
            (err) => {
              const msg = formatCloudErrorMessage(err);
              setCloudSyncStatus('error');
              setCloudSyncError(msg);
            }
          );
        }
      },
      (err) => {
        const msg = formatCloudErrorMessage(err);
        setCloudSyncStatus('error');
        setCloudSyncError(msg);
        notify(msg, true);
      }
    );

    return () => unsubscribe();
  }, [bootstrapped, cloudAuthReady, cloudUser, notify]);

  const handleUserChangePlan = useCallback((updated: LessonPlan) => {
    userEditedPlanRef.current = true;
    setCurrentPlan(updated);
  }, []);

  // Debounced auto-sync of active lesson plan edits to Cloud Firestore
  useEffect(() => {
    if (!cloudAuthReady || !cloudUser || !cloudUser.emailVerified) return;
    if (!userEditedPlanRef.current) return;

    const timer = setTimeout(() => {
      setCloudSyncStatus('syncing');
      upsertCloudLessonPlan(cloudUser, currentPlan, knownCloudIdsRef.current)
        .then((synced) => {
          userEditedPlanRef.current = false;
          knownCloudIdsRef.current.add(sanitizeFirestoreId(synced.id));
          setCloudSyncStatus('synced');
          setCloudLastSyncedAt(new Date().toISOString());
          setCloudSyncError(null);
          setSavedPlans((prev) => {
            const key = sanitizeFirestoreId(synced.id);
            const idx = prev.findIndex((p) => sanitizeFirestoreId(p.id) === key);
            if (idx >= 0) {
              const next = [...prev];
              next[idx] = synced;
              return next;
            }
            return [synced, ...prev];
          });
        })
        .catch((err) => {
          const msg = formatCloudErrorMessage(err);
          setCloudSyncStatus('error');
          setCloudSyncError(msg);
        });
    }, 1800);

    return () => clearTimeout(timer);
  }, [cloudAuthReady, cloudUser, currentPlan]);

  const handleCloudSignIn = useCallback(async () => {
    setIsSigningInCloud(true);
    try {
      const user = await signInForCloudSync();
      setCloudUser(user);
      notify(`Đã bật đồng bộ Cloud (${user.email || user.displayName || 'Google'}).`);
    } catch (err) {
      notify(formatCloudErrorMessage(err), true);
    } finally {
      setIsSigningInCloud(false);
    }
  }, [notify]);

  const handleCloudSignOut = useCallback(async () => {
    await signOutCloud();
    setCloudUser(null);
    setCloudPlans([]);
    setCloudSyncStatus('idle');
    setCloudSyncError(null);
    notify('Đã đăng xuất đồng bộ Cloud.');
  }, [notify]);

  const handleForceCloudSync = useCallback(async () => {
    if (!cloudUser || !cloudUser.emailVerified) {
      await handleCloudSignIn();
      return;
    }
    try {
      setCloudSyncStatus('syncing');
      setCloudSyncError(null);
      const allLocal = [...savedPlansRef.current];
      const curKey = sanitizeFirestoreId(currentPlan.id);
      if (userEditedPlanRef.current || !allLocal.some((p) => sanitizeFirestoreId(p.id) === curKey)) {
        const idx = allLocal.findIndex((p) => sanitizeFirestoreId(p.id) === curKey);
        if (idx >= 0) allLocal[idx] = currentPlan;
        else allLocal.unshift(currentPlan);
      }
      const { uploadedCount } = await syncLocalPlansToCloud(cloudUser, allLocal, cloudPlans);
      userEditedPlanRef.current = false;
      setCloudSyncStatus('synced');
      setCloudLastSyncedAt(new Date().toISOString());
      notify(
        uploadedCount > 0
          ? `Đã đồng bộ ${uploadedCount} kế hoạch bài dạy lên đám mây.`
          : 'Tất cả kế hoạch bài dạy đã được đồng bộ mới nhất trên đám mây.'
      );
    } catch (err) {
      const msg = formatCloudErrorMessage(err);
      setCloudSyncStatus('error');
      setCloudSyncError(msg);
      notify(msg, true);
    }
  }, [cloudPlans, cloudUser, currentPlan, handleCloudSignIn, notify]);

  const handleTopBarCloudAction = useCallback(() => {
    if (!cloudUser) {
      void handleCloudSignIn();
      return;
    }
    setActiveSection('editor');
    setCloudModalRequestNonce((n) => n + 1);
  }, [cloudUser, handleCloudSignIn]);

  const handleSavePlan = async (planToSave: LessonPlan): Promise<LessonPlan> => {
    const res = await fetch('/api/plans', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(planToSave),
    });
    const saved = await res.json();
    if (!res.ok) throw new Error(saved.error || 'Lỗi lưu giáo án.');
    userEditedPlanRef.current = false;
    setCurrentPlan(saved);
    setSavedPlans((prev) => {
      const idx = prev.findIndex((p) => p.id === saved.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = saved;
        return next;
      }
      return [saved, ...prev];
    });

    if (cloudUser && cloudUser.emailVerified) {
      try {
        setCloudSyncStatus('syncing');
        await upsertCloudLessonPlan(cloudUser, saved, knownCloudIdsRef.current);
        knownCloudIdsRef.current.add(sanitizeFirestoreId(saved.id));
        setCloudSyncStatus('synced');
        setCloudLastSyncedAt(new Date().toISOString());
        setCloudSyncError(null);
      } catch (err) {
        const msg = formatCloudErrorMessage(err);
        setCloudSyncStatus('error');
        setCloudSyncError(msg);
        notify(`Đã lưu cục bộ, nhưng lỗi đồng bộ Cloud: ${msg}`, true);
      }
    }

    return saved;
  };

  const handleDeletePlan = async (id: string) => {
    await fetch(`/api/plans/${encodeURIComponent(id)}`, { method: 'DELETE' });
    setSavedPlans((prev) => prev.filter((p) => p.id !== id));
    if (cloudUser && cloudUser.emailVerified) {
      try {
        await deleteCloudLessonPlan(cloudUser, id);
        knownCloudIdsRef.current.delete(sanitizeFirestoreId(id));
        setCloudLastSyncedAt(new Date().toISOString());
      } catch (err) {
        const msg = formatCloudErrorMessage(err);
        setCloudSyncStatus('error');
        setCloudSyncError(msg);
        notify(`Đã xóa cục bộ, nhưng lỗi xóa trên Cloud: ${msg}`, true);
        return;
      }
    }
    notify('Đã xóa bài giảng khỏi kho.');
  };

  const handleSharePlan = async (planToShare: LessonPlan): Promise<string> => {
    const saved = await handleSavePlan(planToShare);
    const res = await fetch(`/api/plans/${encodeURIComponent(saved.id)}/share`, {
      method: 'POST',
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Lỗi tạo liên kết chia sẻ.');
    return data.shareId;
  };

  const handleExportFullBackup = async (): Promise<string> => {
    try {
      const res = await fetch('/api/backup');
      if (res.ok) {
        const envelope = (await res.json()) as FullBackupEnvelope;
        return downloadFullBackupJson(envelope);
      }
    } catch {
      // Fallback to in-memory state if server request fails
    }
    const fallbackEnvelope: FullBackupEnvelope = {
      format: 'eduplan-5512-backup',
      version: 1,
      exportedAt: new Date().toISOString(),
      data: {
        plans: savedPlans,
        rubrics,
        evaluations,
        weeklyProgress,
        students,
        forumPosts,
        customVideos,
        techniqueLinks,
      },
    };
    return downloadFullBackupJson(fallbackEnvelope);
  };

  const handleRestoreBackup = async (
    payload: FullBackupEnvelope | AppBackupData,
    mode: 'merge' | 'replace'
  ): Promise<void> => {
    const res = await fetch('/api/restore', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ payload, mode }),
    });
    const result = await res.json();
    if (!res.ok) {
      throw new Error(result.error || 'Không thể khôi phục dữ liệu từ tệp sao lưu.');
    }
    const db = result.db as AppBackupData;
    if (Array.isArray(db.plans)) {
      setSavedPlans(db.plans);
      if (mode === 'replace' && db.plans[0]) {
        setCurrentPlan(db.plans[0]);
      } else {
        const updatedCurrent = db.plans.find((p) => p.id === currentPlan.id);
        if (updatedCurrent) setCurrentPlan(updatedCurrent);
      }
    }
    if (Array.isArray(db.rubrics)) setRubrics(db.rubrics);
    if (Array.isArray(db.evaluations)) setEvaluations(db.evaluations);
    if (Array.isArray(db.weeklyProgress)) setWeeklyProgress(db.weeklyProgress);
    if (Array.isArray(db.students)) setStudents(db.students);
    if (Array.isArray(db.forumPosts)) setForumPosts(db.forumPosts);
    if (db.customVideos) setCustomVideos(db.customVideos);
    if (db.techniqueLinks) setTechniqueLinks(db.techniqueLinks);
  };

  const handleSaveTechniqueLinks = async (techId: string, links: TechniqueVideoLink[]) => {
    const cleaned = links
      .map((l, idx) => ({
        id: l.id || `vid_${Date.now()}_${idx}`,
        title: (l.title || '').trim() || `Bài tập ${idx + 1}`,
        url: (l.url || '').trim(),
        addedAt: l.addedAt || new Date().toISOString(),
      }))
      .filter((l) => Boolean(l.url));

    const nextLinksMap = { ...techniqueLinks };
    const nextLegacyMap = { ...customVideos };
    if (cleaned.length > 0) {
      nextLinksMap[techId] = cleaned;
      nextLegacyMap[techId] = cleaned[0].url;
    } else {
      delete nextLinksMap[techId];
      delete nextLegacyMap[techId];
    }

    setTechniqueLinks(nextLinksMap);
    setCustomVideos(nextLegacyMap);
    try {
      localStorage.setItem('eduplan_technique_links', JSON.stringify(nextLinksMap));
      localStorage.setItem('eduplan_custom_videos', JSON.stringify(nextLegacyMap));
    } catch {
      // Ignore storage error
    }

    try {
      const res = await fetch(`/api/videos/${encodeURIComponent(techId)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ links: cleaned }),
      });
      if (!res.ok) return;
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = await res.json();
        if (data.techniqueLinks && typeof data.techniqueLinks === 'object') {
          setTechniqueLinks(data.techniqueLinks);
          try {
            localStorage.setItem('eduplan_technique_links', JSON.stringify(data.techniqueLinks));
          } catch {
            // Ignore storage error
          }
        }
        if (data.customVideos && typeof data.customVideos === 'object') {
          setCustomVideos(data.customVideos);
          try {
            localStorage.setItem('eduplan_custom_videos', JSON.stringify(data.customVideos));
          } catch {
            // Ignore storage error
          }
        }
      }
    } catch {
      // Keep local attached links when offline or server temporarily unreachable
    }
  };

  const handleSaveEvaluation = async (record: Omit<EvaluationRecord, 'id'>) => {
    const res = await fetch('/api/evaluations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
    });
    const saved = await res.json();
    if (!res.ok) throw new Error(saved.error || 'Lỗi lưu phiếu đánh giá.');
    setEvaluations((prev) => [saved, ...prev]);
  };

  const handleDeleteEvaluation = async (id: string) => {
    await fetch(`/api/evaluations/${encodeURIComponent(id)}`, { method: 'DELETE' });
    setEvaluations((prev) => prev.filter((e) => e.id !== id));
    notify('Đã xóa kết quả đánh giá.');
  };

  const handleSaveRubric = async (rubric: EvaluationRubric) => {
    const res = await fetch('/api/rubrics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(rubric),
    });
    const saved = await res.json();
    if (!res.ok) throw new Error(saved.error || 'Lỗi lưu biểu mẫu.');
    setRubrics((prev) => [saved, ...prev.filter((r) => r.id !== saved.id)]);
  };

  const handleUpdateWeek = async (week: number, patch: Partial<WeeklyProgressEntry>) => {
    const res = await fetch(`/api/weekly-progress/${week}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    });
    const updated = await res.json();
    if (!res.ok) throw new Error(updated.error || 'Lỗi cập nhật tiến độ.');
    setWeeklyProgress((prev) => prev.map((w) => (w.week === week ? updated : w)));
  };

  const handleSaveStudent = async (student: StudentProfile): Promise<StudentProfile> => {
    const res = await fetch('/api/students', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(student),
    });
    const saved = await res.json();
    if (!res.ok) throw new Error(saved.error || 'Lỗi lưu hồ sơ học sinh.');
    setStudents((prev) => {
      const idx = prev.findIndex((s) => s.id === saved.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = saved;
        return next;
      }
      return [saved, ...prev];
    });
    return saved;
  };

  const handleDeleteStudent = async (id: string) => {
    await fetch(`/api/students/${encodeURIComponent(id)}`, { method: 'DELETE' });
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  const handleCreateForumPost = async (post: {
    title: string;
    category: ForumPost['category'];
    authorName: string;
    authorSchool: string;
    content: string;
    attachedPlanId?: string;
    attachedPlanTitle?: string;
    attachedShareId?: string;
  }) => {
    const res = await fetch('/api/forum', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(post),
    });
    const created = await res.json();
    if (!res.ok) throw new Error(created.error || 'Lỗi đăng bài.');
    setForumPosts((prev) => [created, ...prev]);
  };

  const handleLikePost = async (postId: string) => {
    const res = await fetch(`/api/forum/${encodeURIComponent(postId)}/like`, {
      method: 'POST',
    });
    if (res.ok) {
      const updated = await res.json();
      setForumPosts((prev) => prev.map((p) => (p.id === postId ? updated : p)));
    }
  };

  const handleAddComment = async (
    postId: string,
    payload: { authorName: string; authorSchool: string; content: string }
  ) => {
    const res = await fetch(`/api/forum/${encodeURIComponent(postId)}/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      const updated = await res.json();
      setForumPosts((prev) => prev.map((p) => (p.id === postId ? updated : p)));
    }
  };

  const handleDownloadPdf = useCallback(async () => {
    if (exportingPdf) return;
    try {
      setExportingPdf(true);
      if (activeSection !== 'editor' && activeSection !== 'assessment' && activeSection !== 'personalized') {
        setActiveSection('editor');
        await new Promise((r) => setTimeout(r, 120));
      }

      if (activeSection === 'assessment') {
        const fileName = await exportElementToPdf(
          'evaluationPrintArea',
          'Bang_tong_hop_danh_gia_GDTC',
          { isA4Sheet: false }
        );
        notify(`Đã xuất và tải file PDF: ${fileName}`);
        return;
      }

      if (activeSection === 'personalized') {
        const targetEl = document.getElementById('learningPathPrintArea');
        if (!targetEl) {
          notify('Chưa có lộ trình AI để xuất PDF.', true);
          return;
        }
        const fileName = await exportElementToPdf(
          'learningPathPrintArea',
          'Lo_trinh_hoc_tap_AI_GDTC',
          { isA4Sheet: false }
        );
        notify(`Đã xuất và tải file PDF: ${fileName}`);
        return;
      }

      const periodTag = currentPlan.ppctPeriod ? `Tiet_${currentPlan.ppctPeriod}_` : '';
      const fileName = await exportElementToPdf(
        'previewPaper',
        `Giao_an_${periodTag}${currentPlan.lessonTitle}`,
        { isA4Sheet: true }
      );
      notify(`Đã xuất và tải file PDF: ${fileName}`);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Không thể xuất file PDF.', true);
    } finally {
      setExportingPdf(false);
    }
  }, [activeSection, currentPlan.lessonTitle, currentPlan.ppctPeriod, exportingPdf, notify]);

  const handleExportPdf = useCallback(() => {
    const runPrint = () => {
      const triggered = tryBrowserPrint();
      if (!triggered) {
        notify(
          'Khung xem trước đang chặn hộp thoại In — đang tự động xuất và tải file PDF về máy...'
        );
        void handleDownloadPdf();
      }
    };

    if (activeSection !== 'editor' && activeSection !== 'assessment' && activeSection !== 'personalized') {
      setActiveSection('editor');
      setTimeout(runPrint, 150);
      return;
    }
    runPrint();
  }, [activeSection, handleDownloadPdf, notify]);

  const handleSelectGrade = useCallback(
    (grade: '10' | '11' | '12') => {
      if (grade === '10') {
        const fresh = buildPlanFromPPCTPeriod(currentPlan.ppctPeriod || 1, {
          educationLevel: 'thpt',
          subjectName: 'Giáo dục thể chất (Bóng rổ 10)',
          layoutStyle: currentPlan.layoutStyle,
          schoolName: currentPlan.schoolName,
          teacherName: currentPlan.teacherName,
        });
        fresh.departmentName = currentPlan.departmentName;
        fresh.approverName = currentPlan.approverName;
        setCurrentPlan(fresh);
        notify('Đã chuyển sang Bóng rổ 10 (70 tiết PPCT).');
        return;
      }

      const fresh = buildStarterPlanForGradeTrack(grade, undefined, {
        layoutStyle: currentPlan.layoutStyle,
        schoolName: currentPlan.schoolName,
        teacherName: currentPlan.teacherName,
      });
      fresh.departmentName = currentPlan.departmentName;
      fresh.approverName = currentPlan.approverName;
      setCurrentPlan(fresh);
      notify(`Đã chuyển sang Bóng rổ ${grade} (Khung CV 5512 THPT).`);
    },
    [
      currentPlan.approverName,
      currentPlan.departmentName,
      currentPlan.layoutStyle,
      currentPlan.ppctPeriod,
      currentPlan.schoolName,
      currentPlan.teacherName,
      notify,
    ]
  );

  if (shareIdView) {
    return (
      <SharedPlanView
        plan={sharedPlan}
        loading={sharedLoading}
        error={sharedError}
        onBackToEditor={closeSharePreview}
        onDuplicateToEditor={(planToClone) => {
          setCurrentPlan({
            ...planToClone,
            id: `plan_${Date.now()}`,
            shareId: undefined,
            lessonTitle: `${planToClone.lessonTitle} (Bản sao)`,
          });
          closeSharePreview();
          setActiveSection('editor');
          notify('Đã sao chép bài giảng vào trình soạn thảo.');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <TopBar
        activeSection={activeSection}
        activeGrade={activeGrade}
        onSelectSection={setActiveSection}
        onSelectGrade={handleSelectGrade}
        onExportPdf={handleExportPdf}
        onDownloadPdf={handleDownloadPdf}
        exportingPdf={exportingPdf}
        cloudUser={cloudUser}
        cloudSyncStatus={cloudSyncStatus}
        onCloudSyncAction={handleTopBarCloudAction}
        onNotify={notify}
      />

      <main className="flex-1">
        {activeSection === 'editor' && (
          <LessonEditorWorkspace
            plan={currentPlan}
            savedPlans={savedPlans}
            onChangePlan={handleUserChangePlan}
            onSavePlan={handleSavePlan}
            onDeletePlan={handleDeletePlan}
            onSharePlan={handleSharePlan}
            onOpenSharePreview={openSharePreview}
            onExportPdf={handleExportPdf}
            onDownloadPdf={handleDownloadPdf}
            exportingPdf={exportingPdf}
            onExportFullBackup={handleExportFullBackup}
            onRestoreBackup={handleRestoreBackup}
            cloudUser={cloudUser}
            cloudPlans={cloudPlans}
            cloudSyncStatus={cloudSyncStatus}
            cloudLastSyncedAt={cloudLastSyncedAt}
            cloudSyncError={cloudSyncError}
            isSigningInCloud={isSigningInCloud}
            cloudModalRequestNonce={cloudModalRequestNonce}
            onCloudSignIn={handleCloudSignIn}
            onCloudSignOut={handleCloudSignOut}
            onForceCloudSync={handleForceCloudSync}
            onNotify={notify}
          />
        )}

        {activeSection === 'videos' && (
          <TechniqueVideoHub
            activeGrade={activeGrade}
            techniqueLinks={techniqueLinks}
            onSaveTechniqueLinks={handleSaveTechniqueLinks}
            onNotify={notify}
          />
        )}

        {activeSection === 'assessment' && (
          <EvaluationAndProgress
            activeGrade={activeGrade}
            rubrics={rubrics}
            evaluations={evaluations}
            weeklyProgress={weeklyProgress}
            onSaveEvaluation={handleSaveEvaluation}
            onDeleteEvaluation={handleDeleteEvaluation}
            onSaveRubric={handleSaveRubric}
            onUpdateWeek={handleUpdateWeek}
            onNotify={notify}
          />
        )}

        {activeSection === 'personalized' && (
          <PersonalizedLearningAI
            activeGrade={activeGrade}
            students={students}
            onSaveStudent={handleSaveStudent}
            onDeleteStudent={handleDeleteStudent}
            onNotify={notify}
          />
        )}

        {activeSection === 'forum' && (
          <TeacherForum
            activeGrade={activeGrade}
            posts={forumPosts}
            savedPlans={savedPlans}
            onCreatePost={handleCreateForumPost}
            onLikePost={handleLikePost}
            onAddComment={handleAddComment}
            onOpenSharedPlan={openSharePreview}
            onNotify={notify}
          />
        )}
      </main>

      <PWAInstallBanner onNotify={notify} />
      <OfflineIndicator />

      {toast && (
        <div
          role="status"
          className={`no-print fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl text-xs font-semibold shadow-lg border ${
            toast.isError
              ? 'bg-rose-950 text-white border-rose-800'
              : 'bg-slate-900 text-white border-slate-700'
          }`}
        >
          {toast.msg}
        </div>
      )}
    </div>
  );
}
