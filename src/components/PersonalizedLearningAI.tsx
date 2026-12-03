import React, { useMemo, useState } from 'react';
import {
  FileDown,
  Plus,
  Printer,
  Save,
  Sparkles,
  Trash2,
  UserPlus,
} from 'lucide-react';
import {
  GeneratedLearningPath,
  StudentProfile,
  StudentSkillRatings,
} from '../types';
import { exportElementToPdf, tryBrowserPrint } from '../utils/pdfExport';

interface PersonalizedLearningAIProps {
  activeGrade: '10' | '11' | '12';
  students: StudentProfile[];
  onSaveStudent: (student: StudentProfile) => Promise<StudentProfile>;
  onDeleteStudent: (id: string) => Promise<void>;
  canManageLearningPaths?: boolean;
  onNotify: (msg: string, isError?: boolean) => void;
}

const SKILL_LABELS: { key: keyof StudentSkillRatings; label: string }[] = [
  { key: 'footwork', label: 'Di chuyển' },
  { key: 'dribbling', label: 'Dẫn bóng' },
  { key: 'chestPass', label: 'Chuyền ngực' },
  { key: 'setShot', label: 'Ném tại chỗ' },
  { key: 'layup', label: 'Hai bước ném' },
];

export const PersonalizedLearningAI: React.FC<PersonalizedLearningAIProps> = ({
  activeGrade,
  students,
  onSaveStudent,
  onDeleteStudent,
  canManageLearningPaths = true,
  onNotify,
}) => {
  const [selectedId, setSelectedId] = useState<string>(students[0]?.id || '');
  const [tierFilter, setTierFilter] = useState<string>('all');
  const [weeksHorizon, setWeeksHorizon] = useState<number>(4);
  const [generatingAi, setGeneratingAi] = useState(false);
  const [savingStu, setSavingStu] = useState(false);

  const selectedStudent = useMemo(
    () => students.find((s) => s.id === selectedId) || students[0] || null,
    [students, selectedId]
  );

  const [draft, setDraft] = useState<StudentProfile | null>(selectedStudent);

  React.useEffect(() => {
    setDraft(selectedStudent);
  }, [selectedStudent]);

  const filteredStudents = useMemo(() => {
    if (tierFilter === 'all') return students;
    return students.filter((s) => s.fitnessTier === tierFilter);
  }, [students, tierFilter]);

  const handleCreateNewStudent = () => {
    const newStu: StudentProfile = {
      id: `stu_${Date.now()}`,
      fullName: 'Học sinh mới',
      className: `${activeGrade}A1`,
      gender: 'Nam',
      heightCm: 165,
      dominantHand: 'Tay phải',
      fitnessTier: 'Trung bình',
      skills: { footwork: 3, dribbling: 3, chestPass: 3, setShot: 2, layup: 2 },
      shotAccuracyPct: 40,
      commonErrors: 'Cần quan sát và rèn thêm độ ổn định cổ tay khi ném rổ.',
      teacherGoal: `Đạt chuẩn kĩ thuật Bóng rổ ${activeGrade} và tăng tỉ lệ ném trúng đích lên 55%.`,
      customNotes: '',
    };
    setDraft(newStu);
    setSelectedId(newStu.id);
  };

  const handleSaveProfile = async () => {
    if (!draft) return;
    try {
      setSavingStu(true);
      const saved = await onSaveStudent(draft);
      setSelectedId(saved.id);
      onNotify(`Đã lưu hồ sơ năng lực em ${saved.fullName}.`);
    } catch (e) {
      onNotify(e instanceof Error ? e.message : 'Lỗi khi lưu hồ sơ học sinh.', true);
    } finally {
      setSavingStu(false);
    }
  };

  const handleGenerateAiPath = async () => {
    if (!draft) return;
    try {
      setGeneratingAi(true);
      const savedStu = await onSaveStudent(draft);
      const res = await fetch('/api/ai/learning-path', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          student: savedStu,
          weeksHorizon,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'AI không thể phân tích lộ trình.');
      }
      const updated: StudentProfile = {
        ...savedStu,
        aiLearningPath: data as GeneratedLearningPath,
      };
      await onSaveStudent(updated);
      setDraft(updated);
      setSelectedId(updated.id);
      onNotify(`AI đã thiết kế xong lộ trình ${weeksHorizon} tuần cho em ${updated.fullName}.`);
    } catch (e) {
      onNotify(e instanceof Error ? e.message : 'Lỗi khi tạo lộ trình AI.', true);
    } finally {
      setGeneratingAi(false);
    }
  };

  const radarPoints = useMemo(() => {
    if (!draft) return '';
    const cx = 110;
    const cy = 105;
    const maxR = 72;
    return SKILL_LABELS.map((item, idx) => {
      const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / SKILL_LABELS.length;
      const val = draft.skills[item.key] || 1;
      const r = (val / 5) * maxR;
      return `${cx + Math.cos(angle) * r},${cy + Math.sin(angle) * r}`;
    }).join(' ');
  }, [draft]);

  return (
    <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-6 space-y-6">
      <div className="no-print flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 text-balance">
            Kế hoạch cá nhân hóa & Lộ trình học tập AI
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Phân tích năng lực, thể trạng, tay thuận và lỗi sai của học sinh THPT (Bóng rổ {activeGrade}) để lập lộ trình rèn luyện riêng biệt.
          </p>
        </div>

        {canManageLearningPaths && (
          <button
            type="button"
            onClick={handleCreateNewStudent}
            className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Thêm hồ sơ học sinh</span>
          </button>
        )}
      </div>

      <div className="print-grid-reset grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar: Student Roster */}
        <aside className="no-print lg:col-span-4 bg-white border border-slate-200 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">
              Danh sách học sinh ({filteredStudents.length})
            </h2>
          </div>

          <select
            value={tierFilter}
            onChange={(e) => setTierFilter(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800"
          >
            <option value="all">Tất cả nhóm thể lực</option>
            <option value="Tốt / Năng khiếu">Tốt / Năng khiếu</option>
            <option value="Trung bình">Trung bình</option>
            <option value="Cần hỗ trợ thể lực">Cần hỗ trợ thể lực</option>
            <option value="Điều chỉnh vận động">Điều chỉnh vận động</option>
          </select>

          <div className="divide-y divide-slate-100 max-h-[540px] overflow-y-auto">
            {filteredStudents.map((stu) => {
              const active = draft?.id === stu.id;
              return (
                <button
                  key={stu.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(stu.id);
                    setDraft(stu);
                  }}
                  className={`w-full text-left py-3 px-2.5 rounded-lg transition-colors cursor-pointer ${
                    active ? 'bg-orange-50' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-900">
                      {stu.fullName}
                    </span>
                    <span className="text-xs font-mono tabular-nums text-slate-600">
                      {stu.shotAccuracyPct}% rổ
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    Lớp {stu.className} · {stu.dominantHand} · {stu.fitnessTier}
                  </div>
                  {stu.aiLearningPath && (
                    <div className="text-[11px] font-medium text-emerald-700 mt-1">
                      Đã có lộ trình AI ({stu.aiLearningPath.weeklyStages.length} chặng)
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right: Individual Student Profile + AI Learning Path */}
        <div className="print-grid-reset lg:col-span-8 space-y-5">
          {!draft ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-500">
              Chọn một học sinh bên trái hoặc bấm "Thêm hồ sơ học sinh" để bắt đầu lập lộ trình.
            </div>
          ) : (
            <>
              {/* Profile Editor & Skill Radar */}
              <section className="no-print bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <h2 className="text-base font-bold text-slate-900">
                      Hồ sơ năng lực: {draft.fullName}
                    </h2>
                    <p className="text-xs text-slate-500">
                      Điều chỉnh thông số thực tế trước khi bấm gợi ý lộ trình AI
                    </p>
                  </div>
                  {canManageLearningPaths && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleSaveProfile}
                        disabled={savingStu}
                        className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-800 flex items-center gap-1.5 cursor-pointer"
                      >
                        <Save className="w-3.5 h-3.5 text-orange-600" />
                        <span>{savingStu ? 'Đang lưu...' : 'Lưu hồ sơ'}</span>
                      </button>
                      {students.some((s) => s.id === draft.id) && (
                        <button
                          type="button"
                          onClick={async () => {
                            await onDeleteStudent(draft.id);
                            onNotify('Đã xóa hồ sơ học sinh.');
                          }}
                          className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                          title="Xóa hồ sơ"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                  {/* Form Fields */}
                  <div className="md:col-span-8 space-y-3 text-xs">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">
                          Họ và tên
                        </label>
                        <input
                          type="text"
                          value={draft.fullName}
                          onChange={(e) => setDraft({ ...draft, fullName: e.target.value })}
                          className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">
                          Lớp
                        </label>
                        <input
                          type="text"
                          value={draft.className}
                          onChange={(e) => setDraft({ ...draft, className: e.target.value })}
                          className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">
                          Giới tính
                        </label>
                        <select
                          value={draft.gender}
                          onChange={(e) =>
                            setDraft({ ...draft, gender: e.target.value as 'Nam' | 'Nữ' })
                          }
                          className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                        >
                          <option value="Nam">Nam</option>
                          <option value="Nữ">Nữ</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">
                          Chiều cao (cm)
                        </label>
                        <input
                          type="number"
                          value={draft.heightCm}
                          onChange={(e) =>
                            setDraft({ ...draft, heightCm: Number(e.target.value) || 160 })
                          }
                          className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-mono tabular-nums"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">
                          Tay thuận
                        </label>
                        <select
                          value={draft.dominantHand}
                          onChange={(e) =>
                            setDraft({
                              ...draft,
                              dominantHand: e.target.value as 'Tay phải' | 'Tay trái',
                            })
                          }
                          className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                        >
                          <option value="Tay phải">Tay phải</option>
                          <option value="Tay trái">Tay trái</option>
                        </select>
                      </div>
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">
                          Trúng rổ (%)
                        </label>
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={draft.shotAccuracyPct}
                          onChange={(e) =>
                            setDraft({
                              ...draft,
                              shotAccuracyPct: Math.min(100, Math.max(0, Number(e.target.value) || 0)),
                            })
                          }
                          className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-mono tabular-nums"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">
                          Nhóm thể lực
                        </label>
                        <select
                          value={draft.fitnessTier}
                          onChange={(e) =>
                            setDraft({
                              ...draft,
                              fitnessTier: e.target.value as StudentProfile['fitnessTier'],
                            })
                          }
                          className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                        >
                          <option value="Tốt / Năng khiếu">Tốt / Năng khiếu</option>
                          <option value="Trung bình">Trung bình</option>
                          <option value="Cần hỗ trợ thể lực">Cần hỗ trợ thể lực</option>
                          <option value="Điều chỉnh vận động">Điều chỉnh vận động</option>
                        </select>
                      </div>
                    </div>

                    {/* 5 Skill Sliders */}
                    <div className="bg-slate-50 rounded-lg p-3 space-y-2">
                      <p className="font-semibold text-slate-800">
                        Đánh giá 5 nhóm kĩ năng (thang 1–5)
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                        {SKILL_LABELS.map((sk) => (
                          <div key={sk.key} className="space-y-0.5">
                            <div className="flex justify-between text-[11px]">
                              <span className="text-slate-700">{sk.label}</span>
                              <span className="font-mono font-semibold tabular-nums text-orange-700">
                                {draft.skills[sk.key]} / 5
                              </span>
                            </div>
                            <input
                              type="range"
                              min={1}
                              max={5}
                              value={draft.skills[sk.key]}
                              onChange={(e) =>
                                setDraft({
                                  ...draft,
                                  skills: {
                                    ...draft.skills,
                                    [sk.key]: Number(e.target.value),
                                  },
                                })
                              }
                              className="w-full accent-orange-600 cursor-pointer"
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        Lỗi kỹ thuật thường gặp của học sinh
                      </label>
                      <textarea
                        rows={2}
                        value={draft.commonErrors}
                        onChange={(e) => setDraft({ ...draft, commonErrors: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 p-2 text-xs"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">
                          Mục tiêu cá nhân hóa
                        </label>
                        <textarea
                          rows={2}
                          value={draft.teacherGoal}
                          onChange={(e) => setDraft({ ...draft, teacherGoal: e.target.value })}
                          className="w-full rounded-lg border border-slate-300 p-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">
                          Ghi chú tâm lí / Sức khỏe
                        </label>
                        <textarea
                          rows={2}
                          value={draft.customNotes}
                          onChange={(e) => setDraft({ ...draft, customNotes: e.target.value })}
                          className="w-full rounded-lg border border-slate-300 p-2 text-xs"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Skill Radar Visualization */}
                  <div className="md:col-span-4 flex flex-col items-center justify-center bg-slate-50 rounded-xl p-3 border border-slate-200">
                    <p className="text-xs font-bold text-slate-800 mb-1">
                      Biểu đồ năng lực 5 kĩ thuật
                    </p>
                    <svg viewBox="0 0 220 215" className="w-52 h-52">
                      {[1, 2, 3, 4, 5].map((ring) => {
                        const r = (ring / 5) * 72;
                        const pts = SKILL_LABELS.map((_, idx) => {
                          const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / 5;
                          return `${110 + Math.cos(angle) * r},${105 + Math.sin(angle) * r}`;
                        }).join(' ');
                        return (
                          <polygon
                            key={ring}
                            points={pts}
                            fill="none"
                            stroke="#cbd5e1"
                            strokeWidth={1}
                          />
                        );
                      })}
                      {SKILL_LABELS.map((item, idx) => {
                        const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / 5;
                        const x2 = 110 + Math.cos(angle) * 72;
                        const y2 = 105 + Math.sin(angle) * 72;
                        const lx = 110 + Math.cos(angle) * 90;
                        const ly = 105 + Math.sin(angle) * 90;
                        return (
                          <g key={item.key}>
                            <line x1={110} y1={105} x2={x2} y2={y2} stroke="#cbd5e1" strokeWidth={1} />
                            <text
                              x={lx}
                              y={ly + 3}
                              textAnchor="middle"
                              fontSize="9.5"
                              fontWeight="600"
                              fill="#334155"
                            >
                              {item.label}
                            </text>
                          </g>
                        );
                      })}
                      <polygon
                        points={radarPoints}
                        fill="rgba(234, 88, 12, 0.24)"
                        stroke="#ea580c"
                        strokeWidth={2}
                      />
                    </svg>

                    {canManageLearningPaths ? (
                      <div className="w-full pt-2 border-t border-slate-200 space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-600">Chu kỳ lộ trình:</span>
                          <select
                            value={weeksHorizon}
                            onChange={(e) => setWeeksHorizon(Number(e.target.value))}
                            className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-semibold"
                          >
                            <option value={2}>2 tuần</option>
                            <option value={4}>4 tuần</option>
                            <option value={8}>8 tuần</option>
                          </select>
                        </div>
                        <button
                          type="button"
                          disabled={generatingAi}
                          onClick={handleGenerateAiPath}
                          className="w-full py-2.5 px-3 rounded-lg bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>
                            {generatingAi ? 'AI đang phân tích hồ sơ...' : 'AI Gợi ý lộ trình chi tiết'}
                          </span>
                        </button>
                      </div>
                    ) : (
                      <p className="text-[11px] text-slate-500 text-center pt-2 border-t border-slate-200">
                        Chế độ xem lộ trình tập luyện (Giáo viên cập nhật)
                      </p>
                    )}
                  </div>
                </div>
              </section>

              {/* AI Generated Personalized Learning Path Result (Print-ready) */}
              <section
                id="learningPathPrintArea"
                className="print-only-container bg-white border border-slate-200 rounded-xl p-5 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      Lộ trình học tập cá nhân hóa — {draft.fullName} (Lớp {draft.className})
                    </h3>
                    <p className="text-xs text-slate-500">
                      Thể trạng: {draft.heightCm}cm · {draft.dominantHand} · Nhóm: {draft.fitnessTier}
                    </p>
                  </div>
                  {draft.aiLearningPath && (
                    <div className="no-print flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            const file = await exportElementToPdf(
                              'learningPathPrintArea',
                              `Lo_trinh_AI_${draft.fullName}`,
                              { isA4Sheet: false }
                            );
                            onNotify(`Đã xuất file PDF: ${file}`);
                          } catch (e) {
                            onNotify(e instanceof Error ? e.message : 'Lỗi xuất PDF.', true);
                          }
                        }}
                        className="px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                      >
                        <FileDown className="w-3.5 h-3.5" />
                        <span>Lưu PDF lộ trình</span>
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          if (!tryBrowserPrint()) {
                            try {
                              const file = await exportElementToPdf(
                                'learningPathPrintArea',
                                `Lo_trinh_AI_${draft.fullName}`,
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
                        className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-800 flex items-center gap-1.5 cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        <span>In</span>
                      </button>
                    </div>
                  )}
                </div>

                {!draft.aiLearningPath ? (
                  <div className="py-10 text-center space-y-2">
                    <p className="text-sm font-medium text-slate-700">
                      Học sinh {draft.fullName} chưa có lộ trình AI cá nhân hóa.
                    </p>
                    <p className="text-xs text-slate-500">
                      Kiểm tra thông số năng lực phía trên và nhấn nút "AI Gợi ý lộ trình chi tiết".
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="bg-slate-50 rounded-lg p-4 space-y-2 text-xs">
                      <p className="font-bold text-slate-900">1. Chẩn đoán năng lực tổng quan</p>
                      <p className="text-slate-700 leading-relaxed">
                        {draft.aiLearningPath.summaryDiagnosis}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                        <div>
                          <p className="font-semibold text-emerald-800 mb-1">Điểm mạnh:</p>
                          <ul className="space-y-0.5 text-slate-700">
                            {draft.aiLearningPath.strengths.map((s, i) => (
                              <li key={i}>• {s}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="font-semibold text-orange-800 mb-1">Ưu tiên cải thiện:</p>
                          <ul className="space-y-0.5 text-slate-700">
                            {draft.aiLearningPath.priorities.map((p, i) => (
                              <li key={i}>• {p}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <p className="text-xs font-bold text-slate-900">
                        2. Kế hoạch rèn luyện từng chặng theo tuần
                      </p>
                      {draft.aiLearningPath.weeklyStages.map((st, idx) => (
                        <div
                          key={idx}
                          className="border border-slate-200 rounded-lg p-4 space-y-2 text-xs"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-bold text-slate-900">
                              {st.weekRange}: {st.focusTitle}
                            </span>
                            <span className="text-orange-700 font-semibold">
                              Mục tiêu: {st.targetGoal}
                            </span>
                          </div>
                          <div>
                            <span className="font-semibold text-slate-800">
                              Bài tập trên lớp (điều chỉnh phân hóa):
                            </span>
                            <ul className="mt-1 space-y-0.5 text-slate-700">
                              {st.classDrills.map((d, i) => (
                                <li key={i}>• {d}</li>
                              ))}
                            </ul>
                          </div>
                          <p className="text-slate-700">
                            <strong className="text-slate-900">Tự tập tại nhà:</strong>{' '}
                            {st.homePractice}
                          </p>
                          <p className="text-slate-700">
                            <strong className="text-slate-900">Mẹo sửa lỗi trọng tâm:</strong>{' '}
                            {st.errorCorrection}
                          </p>
                          <p className="text-emerald-800 font-medium">
                            Kiểm tra cuối chặng: {st.assessmentCheck}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-slate-200 pt-3 text-xs text-slate-700">
                      <strong className="text-slate-900">Lưu ý an toàn & Động viên: </strong>
                      {draft.aiLearningPath.safetyAndMotivationNote}
                    </div>
                  </div>
                )}
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
