import React from 'react';
import { AppSection } from '../types';

interface TopBarProps {
  activeSection: AppSection;
  onSelectSection: (section: AppSection) => void;
  onExportPdf: () => void;
}

const NAV_ITEMS: { id: AppSection; label: string }[] = [
  { id: 'editor', label: 'Soạn giáo án' },
  { id: 'videos', label: 'Kỹ thuật & Video' },
  { id: 'assessment', label: 'Đánh giá & Tiến độ' },
  { id: 'personalized', label: 'Lộ trình AI' },
  { id: 'forum', label: 'Diễn đàn' },
];

export const TopBar: React.FC<TopBarProps> = ({
  activeSection,
  onSelectSection,
  onExportPdf,
}) => {
  return (
    <header className="no-print sticky top-0 z-30 bg-white border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 h-14 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onSelectSection('editor')}
          className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer hover:text-orange-700 transition-colors"
        >
          <img
            src="/favicon.svg"
            alt="EduPlan 5512"
            className="w-7 h-7 rounded-md shrink-0"
          />
          <span>EduPlan 5512</span>
        </button>

        <nav className="hidden md:flex items-center gap-6 overflow-x-auto">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-orange-700 border-orange-600 font-semibold'
                    : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onExportPdf}
            className="px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            Xuất PDF / In
          </button>
        </div>
      </div>

      <nav className="flex md:hidden items-center gap-4 px-4 py-2 border-t border-slate-100 overflow-x-auto bg-slate-50">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              className={`text-xs font-medium whitespace-nowrap shrink-0 py-1 px-2 rounded-md transition-colors cursor-pointer ${
                isActive
                  ? 'bg-white text-orange-700 font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
