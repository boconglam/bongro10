import React from 'react';
import { ArrowLeft, CopyPlus, Download, Printer } from 'lucide-react';
import { LessonPlan } from '../types';
import { exportLessonPlanToDocx } from '../utils/docxExport';
import { LessonPreviewSheet } from './LessonPreviewSheet';

interface SharedPlanViewProps {
  plan: LessonPlan | null;
  loading: boolean;
  error: string | null;
  onBackToEditor: () => void;
  onDuplicateToEditor: (plan: LessonPlan) => void;
}

export const SharedPlanView: React.FC<SharedPlanViewProps> = ({
  plan,
  loading,
  error,
  onBackToEditor,
  onDuplicateToEditor,
}) => {
  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center text-sm text-slate-600">
        Đang tải bài giảng được chia sẻ...
      </div>
    );
  }

  if (error || !plan) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center space-y-4">
        <p className="text-base font-bold text-slate-900">
          {error || 'Không tìm thấy bài giảng chia sẻ.'}
        </p>
        <button
          type="button"
          onClick={onBackToEditor}
          className="px-4 py-2 rounded-lg bg-orange-600 text-white text-xs font-semibold cursor-pointer"
        >
          Quay về trình soạn thảo
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="no-print sticky top-0 z-20 bg-white border-b border-slate-200 px-4 lg:px-8 py-3">
        <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToEditor}
              className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Về ứng dụng</span>
            </button>
            <div className="text-xs text-slate-600 truncate max-w-md">
              Bài giảng chia sẻ: <strong className="text-slate-900">{plan.lessonTitle}</strong>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onDuplicateToEditor(plan)}
              className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <CopyPlus className="w-3.5 h-3.5 text-orange-600" />
              <span>Sao chép về chỉnh sửa</span>
            </button>
            <button
              type="button"
              onClick={() => exportLessonPlanToDocx(plan)}
              className="px-3 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Tải .docx</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-3.5 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>In / Lưu PDF</span>
            </button>
          </div>
        </div>
      </div>

      <div className="print-only-container max-w-[960px] mx-auto px-4 py-6">
        <LessonPreviewSheet plan={plan} paperId="sharedPreviewPaper" />
      </div>
    </div>
  );
};
