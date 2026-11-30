import { useCallback, useEffect, useState } from 'react';
import { EvaluationAndProgress } from './components/EvaluationAndProgress';
import { LessonEditorWorkspace } from './components/LessonEditorWorkspace';
import { PersonalizedLearningAI } from './components/PersonalizedLearningAI';
import { SharedPlanView } from './components/SharedPlanView';
import { TeacherForum } from './components/TeacherForum';
import { TechniqueVideoHub } from './components/TechniqueVideoHub';
import { TopBar } from './components/TopBar';
import { buildPlanFromPPCTPeriod, DEFAULT_RUBRICS } from './data/basketball10Curriculum';
import {
  AppSection,
  EvaluationRecord,
  EvaluationRubric,
  ForumPost,
  LessonPlan,
  StudentProfile,
  WeeklyProgressEntry,
} from './types';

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
  const [customVideos, setCustomVideos] = useState<Record<string, string>>({});

  const [shareIdView, setShareIdView] = useState<string | null>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('share');
  });
  const [sharedPlan, setSharedPlan] = useState<LessonPlan | null>(null);
  const [sharedLoading, setSharedLoading] = useState(false);
  const [sharedError, setSharedError] = useState<string | null>(null);

  const [toast, setToast] = useState<{ msg: string; isError?: boolean } | null>(null);

  const notify = useCallback((msg: string, isError = false) => {
    setToast({ msg, isError });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  // Load initial data from Express server
  useEffect(() => {
    fetch('/api/bootstrap')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.plans)) {
          setSavedPlans(data.plans);
          if (data.plans[0]) {
            setCurrentPlan(data.plans[0]);
          }
        }
        if (Array.isArray(data.rubrics) && data.rubrics.length > 0) setRubrics(data.rubrics);
        if (Array.isArray(data.evaluations)) setEvaluations(data.evaluations);
        if (Array.isArray(data.weeklyProgress)) setWeeklyProgress(data.weeklyProgress);
        if (Array.isArray(data.students)) setStudents(data.students);
        if (Array.isArray(data.forumPosts)) setForumPosts(data.forumPosts);
        if (data.customVideos) setCustomVideos(data.customVideos);
      })
      .catch(() => {
        notify('Không thể tải dữ liệu từ máy chủ, đang dùng dữ liệu mặc định.', true);
      });
  }, [notify]);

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

  const handleSavePlan = async (planToSave: LessonPlan): Promise<LessonPlan> => {
    const res = await fetch('/api/plans', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(planToSave),
    });
    const saved = await res.json();
    if (!res.ok) throw new Error(saved.error || 'Lỗi lưu giáo án.');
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
    return saved;
  };

  const handleDeletePlan = async (id: string) => {
    await fetch(`/api/plans/${encodeURIComponent(id)}`, { method: 'DELETE' });
    setSavedPlans((prev) => prev.filter((p) => p.id !== id));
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

  const handleSaveVideoUrl = async (techId: string, url: string) => {
    const res = await fetch(`/api/videos/${encodeURIComponent(techId)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Lỗi lưu video.');
    setCustomVideos(data.customVideos || {});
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

  const handleExportPdf = () => {
    if (activeSection !== 'editor' && activeSection !== 'assessment' && activeSection !== 'personalized') {
      setActiveSection('editor');
      setTimeout(() => window.print(), 150);
      return;
    }
    window.print();
  };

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
        onSelectSection={setActiveSection}
        onExportPdf={handleExportPdf}
      />

      <main className="flex-1">
        {activeSection === 'editor' && (
          <LessonEditorWorkspace
            plan={currentPlan}
            savedPlans={savedPlans}
            onChangePlan={setCurrentPlan}
            onSavePlan={handleSavePlan}
            onDeletePlan={handleDeletePlan}
            onSharePlan={handleSharePlan}
            onOpenSharePreview={openSharePreview}
            onExportPdf={handleExportPdf}
            onNotify={notify}
          />
        )}

        {activeSection === 'videos' && (
          <TechniqueVideoHub
            customVideos={customVideos}
            onSaveVideoUrl={handleSaveVideoUrl}
            onNotify={notify}
          />
        )}

        {activeSection === 'assessment' && (
          <EvaluationAndProgress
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
            students={students}
            onSaveStudent={handleSaveStudent}
            onDeleteStudent={handleDeleteStudent}
            onNotify={notify}
          />
        )}

        {activeSection === 'forum' && (
          <TeacherForum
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
