import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  FileDown,
  Plus,
  Printer,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import {
  EvaluationRecord,
  EvaluationRubric,
  WeeklyProgressEntry,
} from '../types';
import { exportElementToPdf, tryBrowserPrint } from '../utils/pdfExport';

interface EvaluationAndProgressProps {
  activeGrade: '10' | '11' | '12';
  rubrics: EvaluationRubric[];
  evaluations: EvaluationRecord[];
  weeklyProgress: WeeklyProgressEntry[];
  onSaveEvaluation: (record: Omit<EvaluationRecord, 'id'>) => Promise<void>;
  onDeleteEvaluation: (id: string) => Promise<void>;
  onSaveRubric: (rubric: EvaluationRubric) => Promise<void>;
  onUpdateWeek: (week: number, patch: Partial<WeeklyProgressEntry>) => Promise<void>;
  canManageAssessments?: boolean;
  onNotify: (msg: string, isError?: boolean) => void;
}

const SCORE_LEVELS: { val: 1 | 2 | 3 | 4; label: string; key: 'fail' | 'pass' | 'good' | 'excellent' }[] = [
  { val: 4, label: 'Tốt (4)', key: 'excellent' },
  { val: 3, label: 'Khá (3)', key: 'good' },
  { val: 2, label: 'Đạt (2)', key: 'pass' },
  { val: 1, label: 'Chưa đạt (1)', key: 'fail' },
];

const STATUS_LABELS: Record<WeeklyProgressEntry['status'], string> = {
  hoan_thanh: 'Hoàn thành',
  dang_day: 'Đang giảng dạy',
  can_bo_sung: 'Cần bổ sung',
  chua_day: 'Chưa giảng dạy',
};

export const EvaluationAndProgress: React.FC<EvaluationAndProgressProps> = ({
  activeGrade,
  rubrics,
  evaluations,
  weeklyProgress,
  onSaveEvaluation,
  onDeleteEvaluation,
  onSaveRubric,
  onUpdateWeek,
  canManageAssessments = true,
  onNotify,
}) => {
  const [activeTab, setActiveTab] = useState<'rubric' | 'weekly'>('rubric');

  // Rubric grading state
  const [selectedRubricId, setSelectedRubricId] = useState<string>(rubrics[0]?.id || '');
  const [studentName, setStudentName] = useState('');
  const [className, setClassName] = useState(`${activeGrade}A1`);
  const [scores, setScores] = useState<Record<string, 1 | 2 | 3 | 4>>({
    c1: 3,
    c2: 3,
    c3: 3,
  });
  const [teacherComment, setTeacherComment] = useState('');
  const [savingEval, setSavingEval] = useState(false);

  // Custom rubric creation modal/panel
  const [showNewRubric, setShowNewRubric] = useState(false);
  const [newRubricTitle, setNewRubricTitle] = useState('');
  const [newRubricSubject, setNewRubricSubject] = useState(`Giáo dục thể chất (Bóng rổ ${activeGrade})`);
  const [newCrit1, setNewCrit1] = useState('Thực hiện đúng kĩ thuật động tác');
  const [newCrit2, setNewCrit2] = useState('Hiệu quả và độ chính xác');
  const [newCrit3, setNewCrit3] = useState('Thái độ, an toàn và hợp tác');

  useEffect(() => {
    setClassName((prev) =>
      prev === '10A1' || prev === '11A1' || prev === '12A1' || !prev.trim()
        ? `${activeGrade}A1`
        : prev
    );
    setNewRubricSubject((prev) =>
      /^Giáo dục thể chất \(Bóng rổ (10|11|12)\)$/.test(prev)
        ? `Giáo dục thể chất (Bóng rổ ${activeGrade})`
        : prev
    );
  }, [activeGrade]);

  // Weekly Progress state
  const [editingWeek, setEditingWeek] = useState<WeeklyProgressEntry | null>(null);
  const [semesterFilter, setSemesterFilter] = useState<'all' | 'hk1' | 'hk2'>('all');

  const currentRubric =
    rubrics.find((r) => r.id === selectedRubricId) || rubrics[0];

  const computedResult = useMemo(() => {
    if (!currentRubric) return { pct: 0, label: 'Đạt' as const };
    let weightedSum = 0;
    let totalWeight = 0;
    currentRubric.criteria.forEach((c) => {
      const s = scores[c.id] || 2;
      weightedSum += (s / 4) * c.weight;
      totalWeight += c.weight;
    });
    const pct = totalWeight > 0 ? Math.round((weightedSum / totalWeight) * 100) : 0;
    const label: EvaluationRecord['resultLabel'] =
      pct >= 85
        ? 'Đạt (Tốt)'
        : pct >= 70
          ? 'Đạt (Khá)'
          : pct >= 50
            ? 'Đạt'
            : 'Chưa đạt';
    return { pct, label };
  }, [currentRubric, scores]);

  const handleSaveGrade = async () => {
    if (!studentName.trim()) {
      onNotify('Vui lòng nhập họ và tên học sinh trước khi lưu.', true);
      return;
    }
    if (!currentRubric) return;
    try {
      setSavingEval(true);
      await onSaveEvaluation({
        rubricId: currentRubric.id,
        rubricTitle: currentRubric.title,
        studentName: studentName.trim(),
        className: className.trim() || `${activeGrade}A1`,
        date: new Date().toISOString().slice(0, 10),
        scores: { ...scores },
        totalPercent: computedResult.pct,
        resultLabel: computedResult.label,
        teacherComment: teacherComment.trim(),
      });
      setStudentName('');
      setTeacherComment('');
      onNotify('Đã lưu phiếu đánh giá học sinh.');
    } catch (e) {
      onNotify(e instanceof Error ? e.message : 'Lỗi khi lưu phiếu đánh giá.', true);
    } finally {
      setSavingEval(false);
    }
  };

  const handleCreateCustomRubric = async () => {
    if (!newRubricTitle.trim()) {
      onNotify('Vui lòng nhập tên biểu mẫu đánh giá.', true);
      return;
    }
    const created: EvaluationRubric = {
      id: `rubric_${Date.now()}`,
      title: newRubricTitle.trim(),
      subject: newRubricSubject.trim() || 'Tùy chỉnh',
      techniqueTag: 'Biểu mẫu tùy chỉnh',
      criteria: [
        {
          id: 'c1',
          name: newCrit1.trim() || 'Tiêu chí 1',
          weight: 40,
          levels: {
            excellent: 'Hoàn thành xuất sắc, chuẩn xác và ổn định.',
            good: 'Thực hiện đúng yêu cầu, còn sai sót nhỏ.',
            pass: 'Đạt mức cơ bản theo yêu cầu cần đạt.',
            fail: 'Chưa đạt yêu cầu cơ bản, cần hướng dẫn lại.',
          },
        },
        {
          id: 'c2',
          name: newCrit2.trim() || 'Tiêu chí 2',
          weight: 35,
          levels: {
            excellent: 'Đạt hiệu quả cao (≥ 80% mục tiêu).',
            good: 'Đạt hiệu quả khá (60%–79%).',
            pass: 'Đạt mức trung bình (40%–59%).',
            fail: 'Hiệu quả dưới mức đạt (< 40%).',
          },
        },
        {
          id: 'c3',
          name: newCrit3.trim() || 'Tiêu chí 3',
          weight: 25,
          levels: {
            excellent: 'Tự giác, hợp tác tốt và hỗ trợ bạn học.',
            good: 'Nghiêm túc, tham gia đầy đủ hoạt động.',
            pass: 'Tham gia ở mức chấp nhận được.',
            fail: 'Thiếu hợp tác hoặc chưa đảm bảo an toàn.',
          },
        },
      ],
    };
    await onSaveRubric(created);
    setSelectedRubricId(created.id);
    setShowNewRubric(false);
    setNewRubricTitle('');
    onNotify('Đã tạo biểu mẫu đánh giá mới.');
  };

  const filteredWeeks = useMemo(() => {
    if (semesterFilter === 'hk1') return weeklyProgress.filter((w) => w.week <= 18);
    if (semesterFilter === 'hk2') return weeklyProgress.filter((w) => w.week > 18);
    return weeklyProgress;
  }, [weeklyProgress, semesterFilter]);

  const weeklyStats = useMemo(() => {
    const active = weeklyProgress.filter((w) => w.status !== 'chua_day');
    const completedCount = weeklyProgress.filter((w) => w.status === 'hoan_thanh').length;
    const avgCompletion =
      active.length > 0
        ? Math.round(active.reduce((s, w) => s + w.completionRate, 0) / active.length)
        : 0;
    const avgQuizPass =
      active.length > 0
        ? Math.round(active.reduce((s, w) => s + w.weeklyQuizPassRate, 0) / active.length)
        : 0;
    return { completedCount, activeCount: active.length, avgCompletion, avgQuizPass };
  }, [weeklyProgress]);

  const chartWeeks = filteredWeeks;

  return (
    <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-6 space-y-6">
      {/* Header & Segmented View Tabs */}
      <div className="no-print flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 text-balance">
            Biểu mẫu đánh giá & Kiểm tra tiến độ hàng tuần
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Đánh giá học sinh THPT theo Rubric GDPT 2018 (Thông tư 22/2021) và theo dõi tiến độ 35 tuần học Bóng rổ {activeGrade}.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
          <button
            type="button"
            onClick={() => setActiveTab('rubric')}
            className={`px-4 py-2 text-xs font-semibold rounded-md flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'rubric'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ClipboardCheck className="w-3.5 h-3.5 text-orange-600" />
            <span>Biểu mẫu đánh giá (Rubric)</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('weekly')}
            className={`px-4 py-2 text-xs font-semibold rounded-md flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'weekly'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5 text-orange-600" />
            <span>Tiến độ hàng tuần (35 tuần)</span>
          </button>
        </div>
      </div>

      {activeTab === 'rubric' ? (
        <div className="print-grid-reset grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Rubric Selector & Grading Form */}
          <div className="no-print lg:col-span-7 space-y-4">
            <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <h2 className="text-sm font-bold text-slate-900">
                  {canManageAssessments
                    ? 'Phiếu chấm thực hành theo Rubric'
                    : 'Tiêu chí bài tập & Rubric tự kiểm tra'}
                </h2>
                {canManageAssessments && (
                  <button
                    type="button"
                    onClick={() => setShowNewRubric((v) => !v)}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tạo biểu mẫu mới</span>
                  </button>
                )}
              </div>

              {canManageAssessments && showNewRubric && (
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-3">
                  <p className="text-xs font-bold text-slate-900">
                    Tạo biểu mẫu đánh giá tùy chỉnh
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      value={newRubricTitle}
                      onChange={(e) => setNewRubricTitle(e.target.value)}
                      placeholder="Tên biểu mẫu (VD: Kiểm tra giữa kỳ II)"
                      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
                    />
                    <select
                      value={newRubricSubject}
                      onChange={(e) => setNewRubricSubject(e.target.value)}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
                    >
                      <option value="Giáo dục thể chất (Bóng rổ 10)">
                        Giáo dục thể chất (Bóng rổ 10)
                      </option>
                      <option value="Giáo dục thể chất (Bóng rổ 11)">
                        Giáo dục thể chất (Bóng rổ 11)
                      </option>
                      <option value="Giáo dục thể chất (Bóng rổ 12)">
                        Giáo dục thể chất (Bóng rổ 12)
                      </option>
                      <option value="Giáo dục thể chất (Thể thao tự chọn THPT)">
                        Giáo dục thể chất (Thể thao tự chọn THPT)
                      </option>
                    </select>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={newCrit1}
                      onChange={(e) => setNewCrit1(e.target.value)}
                      placeholder="Tiêu chí 1 (40%)"
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                    />
                    <input
                      type="text"
                      value={newCrit2}
                      onChange={(e) => setNewCrit2(e.target.value)}
                      placeholder="Tiêu chí 2 (35%)"
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                    />
                    <input
                      type="text"
                      value={newCrit3}
                      onChange={(e) => setNewCrit3(e.target.value)}
                      placeholder="Tiêu chí 3 (25%)"
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowNewRubric(false)}
                      className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-600 cursor-pointer"
                    >
                      Hủy
                    </button>
                    <button
                      type="button"
                      onClick={handleCreateCustomRubric}
                      className="px-3.5 py-1.5 rounded-lg bg-orange-600 text-white text-xs font-semibold cursor-pointer"
                    >
                      Lưu biểu mẫu
                    </button>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Chọn biểu mẫu đánh giá
                </label>
                <select
                  value={currentRubric?.id || ''}
                  onChange={(e) => setSelectedRubricId(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900"
                >
                  {rubrics.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.title} ({r.subject})
                    </option>
                  ))}
                </select>
              </div>

              {canManageAssessments && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Họ và tên học sinh
                    </label>
                    <input
                      type="text"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Nhập họ tên học sinh..."
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Lớp
                    </label>
                    <input
                      type="text"
                      value={className}
                      onChange={(e) => setClassName(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                    />
                  </div>
                </div>
              )}

              {/* Criteria Matrix */}
              {currentRubric && (
                <div className="space-y-4 pt-2">
                  {currentRubric.criteria.map((crit) => {
                    const selectedScore = scores[crit.id] || 3;
                    return (
                      <div
                        key={crit.id}
                        className="border border-slate-200 rounded-lg p-3.5 space-y-2.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-900">
                            {crit.name}
                          </span>
                          <span className="text-xs font-mono text-slate-500 tabular-nums">
                            Trọng số: {crit.weight}%
                          </span>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {SCORE_LEVELS.map((lvl) => {
                            const active = selectedScore === lvl.val;
                            return (
                              <button
                                key={lvl.val}
                                type="button"
                                onClick={() =>
                                  setScores((prev) => ({ ...prev, [crit.id]: lvl.val }))
                                }
                                className={`p-2 rounded-lg border text-left transition-colors cursor-pointer ${
                                  active
                                    ? 'border-orange-600 bg-orange-50 text-slate-900'
                                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                                }`}
                              >
                                <div className="text-xs font-bold">{lvl.label}</div>
                                <div className="text-[11px] leading-snug mt-1 text-slate-600">
                                  {crit.levels[lvl.key]}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {canManageAssessments && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Nhận xét & Gợi ý sửa lỗi của giáo viên
                    </label>
                    <textarea
                      rows={2}
                      value={teacherComment}
                      onChange={(e) => setTeacherComment(e.target.value)}
                      placeholder="Ghi chú ngắn về kỹ thuật tay, chân trụ, hoặc bài tập cần rèn thêm..."
                      className="w-full rounded-lg border border-slate-300 p-2.5 text-xs"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                    <div className="text-xs">
                      <span className="text-slate-500">Kết quả quy đổi: </span>
                      <strong className="font-mono text-sm tabular-nums text-slate-900">
                        {computedResult.pct}%
                      </strong>
                      <span className="mx-1.5 text-slate-300">·</span>
                      <strong
                        className={
                          computedResult.label === 'Chưa đạt'
                            ? 'text-rose-700'
                            : 'text-emerald-700'
                        }
                      >
                        {computedResult.label}
                      </strong>
                    </div>

                    <button
                      type="button"
                      disabled={savingEval}
                      onClick={handleSaveGrade}
                      className="px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{savingEval ? 'Đang lưu...' : 'Lưu kết quả đánh giá'}</span>
                    </button>
                  </div>
                </>
              )}
              {!canManageAssessments && (
                <div className="pt-2 border-t border-slate-100 text-xs text-slate-600 flex items-center justify-between gap-2">
                  <span>
                    Điểm tự đánh giá thử:{' '}
                    <strong className="font-mono tabular-nums text-slate-900">
                      {computedResult.pct}% ({computedResult.label})
                    </strong>
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Chế độ xem bài tập & tự đánh giá
                  </span>
                </div>
              )}
            </section>
          </div>

          {/* Right: Recorded Evaluations Table */}
          <div
            id="evaluationPrintArea"
            className="print-only-container lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  Bảng tổng hợp đánh giá ({evaluations.length})
                </h2>
                <p className="text-xs text-slate-500">
                  Theo dõi xếp loại Đạt / Chưa đạt theo Thông tư 22
                </p>
              </div>
              <div className="no-print flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      const file = await exportElementToPdf(
                        'evaluationPrintArea',
                        'Bang_tong_hop_danh_gia_GDTC',
                        { isA4Sheet: false }
                      );
                      onNotify(`Đã xuất file PDF: ${file}`);
                    } catch (e) {
                      onNotify(e instanceof Error ? e.message : 'Lỗi xuất PDF.', true);
                    }
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  <span>Lưu PDF</span>
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    if (!tryBrowserPrint()) {
                      try {
                        const file = await exportElementToPdf(
                          'evaluationPrintArea',
                          'Bang_tong_hop_danh_gia_GDTC',
                          { isA4Sheet: false }
                        );
                        onNotify(
                          `Khung xem trước chặn hộp thoại In — đã tự động tải PDF: ${file}`
                        );
                      } catch (e) {
                        onNotify(e instanceof Error ? e.message : 'Lỗi xuất PDF.', true);
                      }
                    }
                  }}
                  className="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-1 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>In</span>
                </button>
              </div>
            </div>

            {evaluations.length === 0 ? (
              <p className="py-10 text-center text-xs text-slate-500">
                Chưa có kết quả đánh giá nào. Hãy chọn học sinh và chấm ở khung bên trái.
              </p>
            ) : (
              <div className="divide-y divide-slate-100">
                {evaluations.map((ev) => (
                  <div key={ev.id} className="py-3 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-sm font-semibold text-slate-900">
                        {ev.studentName}{' '}
                        <span className="text-xs font-normal text-slate-500">
                          · Lớp {ev.className}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold tabular-nums text-slate-700">
                          {ev.totalPercent}%
                        </span>
                        <span
                          className={`text-xs font-semibold ${
                            ev.resultLabel === 'Chưa đạt'
                              ? 'text-rose-700'
                              : 'text-emerald-700'
                          }`}
                        >
                          {ev.resultLabel}
                        </span>
                        {canManageAssessments && (
                          <button
                            type="button"
                            onClick={() => onDeleteEvaluation(ev.id)}
                            className="no-print p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                            title="Xóa phiếu"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-slate-500">
                      {ev.rubricTitle} · {ev.date}
                    </p>
                    {ev.teacherComment && (
                      <p className="text-xs text-slate-700">{ev.teacherComment}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Weekly Progress Tracker Tab */
        <div className="space-y-5">
          {/* Summary Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-xs text-slate-500">Số tuần đã hoàn thành</p>
              <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1">
                {weeklyStats.completedCount} / 35
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-xs text-slate-500">Tỉ lệ hoàn thành bài tập TB</p>
              <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1">
                {weeklyStats.avgCompletion}%
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-xs text-slate-500">Đạt kiểm tra kỹ thuật tuần</p>
              <p className="text-2xl font-bold font-mono tabular-nums text-emerald-700 mt-1">
                {weeklyStats.avgQuizPass}%
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-xs text-slate-500">Tổng phân phối (2 tiết/tuần)</p>
              <p className="text-2xl font-bold font-mono tabular-nums text-orange-700 mt-1">
                70 tiết / 35 tuần
              </p>
            </div>
          </div>

          {/* Weekly Progress Bar Chart (SVG) */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  Biểu đồ tiến độ hoàn thành & tỉ lệ đạt kiểm tra hàng tuần (
                  {semesterFilter === 'hk1'
                    ? 'HK I: Tuần 1–18 · 36 tiết'
                    : semesterFilter === 'hk2'
                      ? 'HK II: Tuần 19–35 · 34 tiết'
                      : 'Cả năm: Tuần 1–35 · 70 tiết'}
                  )
                </h2>
                <p className="text-xs text-slate-500">
                  Cột cam: % hoàn thành giáo án thực tế · Đường xanh: % học sinh đạt chuẩn kiểm tra tuần (2 tiết/tuần)
                </p>
              </div>
            </div>

            {(() => {
              const svgWidth = Math.max(820, 64 + chartWeeks.length * 32);
              const step = (svgWidth - 68) / Math.max(1, chartWeeks.length);
              const barW = Math.min(22, Math.max(12, step - 8));
              return (
                <div className="overflow-x-auto">
                  <svg
                    viewBox={`0 0 ${svgWidth} 180`}
                    style={{ minWidth: `${Math.min(svgWidth, 980)}px` }}
                    className="w-full h-44"
                  >
                    {[0, 25, 50, 75, 100].map((val) => {
                      const y = 145 - (val / 100) * 120;
                      return (
                        <g key={val}>
                          <line
                            x1={38}
                            y1={y}
                            x2={svgWidth - 15}
                            y2={y}
                            stroke="#e2e8f0"
                            strokeWidth={1}
                          />
                          <text
                            x={32}
                            y={y + 3}
                            textAnchor="end"
                            fontSize="10"
                            fill="#64748b"
                            fontFamily="JetBrains Mono, monospace"
                          >
                            {val}%
                          </text>
                        </g>
                      );
                    })}
                    {chartWeeks.map((w, idx) => {
                      const x = 48 + idx * step;
                      const barH = (w.completionRate / 100) * 120;
                      const barY = 145 - barH;
                      return (
                        <g key={w.week}>
                          <rect
                            x={x}
                            y={barY}
                            width={barW}
                            height={barH}
                            rx={3}
                            fill={w.status === 'dang_day' ? '#f59e0b' : '#ea580c'}
                            opacity={w.completionRate > 0 ? 0.88 : 0.15}
                          />
                          <text
                            x={x + barW / 2}
                            y={162}
                            textAnchor="middle"
                            fontSize={chartWeeks.length > 20 ? '9' : '10'}
                            fill="#475569"
                            fontFamily="JetBrains Mono, monospace"
                          >
                            T{w.week}
                          </text>
                        </g>
                      );
                    })}
                    <polyline
                      fill="none"
                      stroke="#0284c7"
                      strokeWidth={2.2}
                      points={chartWeeks
                        .filter((w) => w.weeklyQuizPassRate > 0)
                        .map((w) => {
                          const idx = chartWeeks.findIndex((c) => c.week === w.week);
                          const x = 48 + idx * step + barW / 2;
                          const y = 145 - (w.weeklyQuizPassRate / 100) * 120;
                          return `${x},${y}`;
                        })
                        .join(' ')}
                    />
                    {chartWeeks
                      .filter((w) => w.weeklyQuizPassRate > 0)
                      .map((w) => {
                        const idx = chartWeeks.findIndex((c) => c.week === w.week);
                        const x = 48 + idx * step + barW / 2;
                        const y = 145 - (w.weeklyQuizPassRate / 100) * 120;
                        return (
                          <circle
                            key={w.week}
                            cx={x}
                            cy={y}
                            r={3.5}
                            fill="#0284c7"
                            stroke="#ffffff"
                            strokeWidth={1.5}
                          />
                        );
                      })}
                  </svg>
                </div>
              );
            })()}
          </section>

          {/* Filter & Table */}
          <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-sm font-bold text-slate-900">
                Bảng theo dõi chi tiết theo 35 tuần học (70 tiết · 2 tiết/tuần)
              </h2>
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                {(
                  [
                    { id: 'all', label: 'Cả năm (35 tuần)' },
                    { id: 'hk1', label: 'Học kỳ I (Tuần 1–18)' },
                    { id: 'hk2', label: 'Học kỳ II (Tuần 19–35)' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSemesterFilter(tab.id)}
                    className={`px-3 py-1 text-xs font-medium rounded-md cursor-pointer ${
                      semesterFilter === tab.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                    <th className="py-2.5 px-4 whitespace-nowrap">Tuần / Tiết</th>
                    <th className="py-2.5 px-4">Nội dung trọng tâm</th>
                    <th className="py-2.5 px-4 whitespace-nowrap">Trạng thái</th>
                    <th className="py-2.5 px-4 text-right whitespace-nowrap">Hoàn thành</th>
                    <th className="py-2.5 px-4 text-right whitespace-nowrap">Đạt kiểm tra</th>
                    <th className="py-2.5 px-4">Ghi nhận lỗi phổ biến</th>
                    {canManageAssessments && (
                      <th className="py-2.5 px-4 text-right whitespace-nowrap">Cập nhật</th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredWeeks.map((w) => (
                    <tr key={w.week} className="hover:bg-slate-50/80">
                      <td className="py-2.5 px-4 font-mono tabular-nums whitespace-nowrap text-slate-900 font-semibold">
                        Tuần {w.week} · {w.periodsLabel}
                      </td>
                      <td className="py-2.5 px-4 text-slate-800 min-w-[280px] max-w-md leading-relaxed">
                        {w.topicSummary.includes(' | ') ? (
                          <div className="space-y-1">
                            {w.topicSummary.split(' | ').map((part, idx) => (
                              <div key={idx}>{part}</div>
                            ))}
                          </div>
                        ) : (
                          w.topicSummary
                        )}
                      </td>
                      <td className="py-2.5 px-4 whitespace-nowrap">
                        <span
                          className={`font-semibold ${
                            w.status === 'hoan_thanh'
                              ? 'text-emerald-700'
                              : w.status === 'dang_day'
                                ? 'text-orange-700'
                                : w.status === 'can_bo_sung'
                                  ? 'text-rose-700'
                                  : 'text-slate-400'
                          }`}
                        >
                          {STATUS_LABELS[w.status]}
                        </span>
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono tabular-nums text-slate-700">
                        {w.completionRate}%
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono tabular-nums text-slate-700">
                        {w.weeklyQuizPassRate}%
                      </td>
                      <td className="py-2.5 px-4 text-slate-600 max-w-sm">
                        {w.commonIssues || '—'}
                      </td>
                      {canManageAssessments && (
                        <td className="py-2.5 px-4 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => setEditingWeek({ ...w })}
                            className="text-orange-700 hover:underline font-semibold cursor-pointer"
                          >
                            Cập nhật
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* Modal: Update Weekly Progress */}
      {canManageAssessments && editingWeek && (
        <div className="no-print fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-5 border border-slate-200 shadow-xl space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                Cập nhật tiến độ Tuần {editingWeek.week} ({editingWeek.periodsLabel})
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">{editingWeek.topicSummary}</p>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Trạng thái giảng dạy
                </label>
                <select
                  value={editingWeek.status}
                  onChange={(e) =>
                    setEditingWeek({
                      ...editingWeek,
                      status: e.target.value as WeeklyProgressEntry['status'],
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                >
                  <option value="hoan_thanh">Hoàn thành</option>
                  <option value="dang_day">Đang giảng dạy</option>
                  <option value="can_bo_sung">Cần bổ sung / Ôn lại</option>
                  <option value="chua_day">Chưa giảng dạy</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    % Hoàn thành bài tập
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={editingWeek.completionRate}
                    onChange={(e) =>
                      setEditingWeek({
                        ...editingWeek,
                        completionRate: Math.min(100, Math.max(0, Number(e.target.value) || 0)),
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    % Đạt kiểm tra tuần
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={editingWeek.weeklyQuizPassRate}
                    onChange={(e) =>
                      setEditingWeek({
                        ...editingWeek,
                        weeklyQuizPassRate: Math.min(100, Math.max(0, Number(e.target.value) || 0)),
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Ghi nhận lỗi phổ biến & Điều chỉnh
                </label>
                <textarea
                  rows={3}
                  value={editingWeek.commonIssues}
                  onChange={(e) =>
                    setEditingWeek({ ...editingWeek, commonIssues: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 p-2.5 text-xs"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setEditingWeek(null)}
                className="px-4 py-2 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={async () => {
                  const target = editingWeek;
                  await onUpdateWeek(target.week, {
                    status: target.status,
                    completionRate: target.completionRate,
                    weeklyQuizPassRate: target.weeklyQuizPassRate,
                    commonIssues: target.commonIssues,
                  });
                  setEditingWeek(null);
                  onNotify(`Đã cập nhật tiến độ Tuần ${target.week}.`);
                }}
                className="px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold cursor-pointer"
              >
                Lưu cập nhật
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
