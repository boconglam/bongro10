import React, { useEffect, useRef, useState } from 'react';
import { User } from 'firebase/auth';
import { ChevronDown, Cloud, CloudOff, FileDown, Printer, RefreshCw } from 'lucide-react';
import { AppSection } from '../types';
import { PWAInstallHeaderButton } from './PWAInstallPrompt';

export type CloudSyncStatus = 'idle' | 'syncing' | 'synced' | 'error';

interface TopBarProps {
  activeSection: AppSection;
  activeGrade: '10' | '11' | '12';
  onSelectSection: (section: AppSection) => void;
  onSelectGrade: (grade: '10' | '11' | '12') => void;
  onExportPdf: () => void;
  onDownloadPdf: () => void;
  exportingPdf?: boolean;
  cloudUser?: User | null;
  cloudSyncStatus?: CloudSyncStatus;
  onCloudSyncAction?: () => void;
  onNotify?: (msg: string, isError?: boolean) => void;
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
  activeGrade,
  onSelectSection,
  onSelectGrade,
  onExportPdf,
  onDownloadPdf,
  exportingPdf = false,
  cloudUser = null,
  cloudSyncStatus = 'idle',
  onCloudSyncAction,
  onNotify,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  return (
    <header className="no-print sticky top-0 z-30 bg-white border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 h-14 flex items-center justify-between gap-4 lg:gap-6">
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onSelectSection('editor')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer group"
          >
            <img
              src="/favicon.svg"
              alt="EduPlan 5512"
              className="w-7 h-7 rounded-md shrink-0"
            />
            <div className="leading-tight">
              <div className="text-base font-extrabold tracking-tight text-slate-900 group-hover:text-orange-700 transition-colors">
                EduPlan 5512
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                GDTC THPT · Bóng rổ {activeGrade}
              </div>
            </div>
          </button>

          <select
            aria-label="Chọn khối lớp Bóng rổ THPT"
            value={activeGrade}
            onChange={(e) => onSelectGrade(e.target.value as '10' | '11' | '12')}
            className="rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 focus:outline-none focus:ring-2 focus:ring-orange-500 cursor-pointer"
          >
            <option value="10">Bóng rổ 10</option>
            <option value="11">Bóng rổ 11</option>
            <option value="12">Bóng rổ 12</option>
          </select>
        </div>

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

        <div className="flex items-center gap-2 shrink-0">
          {onCloudSyncAction && (
            <button
              type="button"
              onClick={onCloudSyncAction}
              title={
                cloudUser
                  ? `Đồng bộ đám mây (${cloudUser.email || cloudUser.displayName})`
                  : 'Đăng nhập Google để đồng bộ kế hoạch bài dạy lên đám mây'
              }
              className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                cloudUser
                  ? cloudSyncStatus === 'error'
                    ? 'border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100'
                    : 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                  : 'border-sky-200 bg-sky-50 text-sky-800 hover:bg-sky-100'
              }`}
            >
              {cloudSyncStatus === 'syncing' ? (
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              ) : cloudUser ? (
                <Cloud className="w-3.5 h-3.5" />
              ) : (
                <CloudOff className="w-3.5 h-3.5" />
              )}
              <span className="hidden sm:inline">
                {!cloudUser
                  ? 'Đồng bộ Cloud'
                  : cloudSyncStatus === 'syncing'
                    ? 'Đang đồng bộ...'
                    : cloudSyncStatus === 'error'
                      ? 'Lỗi đồng bộ'
                      : 'Đã đồng bộ Cloud'}
              </span>
            </button>
          )}

          <PWAInstallHeaderButton onNotify={onNotify} />

          <div ref={menuRef} className="relative flex items-center shrink-0">
          <button
            type="button"
            disabled={exportingPdf}
            onClick={onDownloadPdf}
            className="px-3.5 py-2 rounded-l-lg bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white text-xs font-semibold whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>{exportingPdf ? 'Đang xuất PDF...' : 'Lưu PDF / In'}</span>
          </button>
          <button
            type="button"
            disabled={exportingPdf}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Chọn xuất PDF hoặc in trực tiếp"
            className="px-2 py-2 rounded-r-lg border-l border-orange-500 bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white flex items-center cursor-pointer transition-colors"
          >
            <ChevronDown className="w-3.5 h-3.5" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-full mt-1.5 w-60 bg-white border border-slate-200 rounded-xl shadow-xl z-40 py-1.5 text-xs">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onDownloadPdf();
                }}
                className="w-full px-3.5 py-2 text-left hover:bg-slate-50 flex items-center gap-2 text-slate-800 font-medium cursor-pointer"
              >
                <FileDown className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                <span>Tải xuống file PDF (.pdf)</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onExportPdf();
                }}
                className="w-full px-3.5 py-2 text-left hover:bg-slate-50 flex items-center gap-2 text-slate-800 font-medium cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                <span>In qua trình duyệt (Ctrl+P)</span>
              </button>
            </div>
          )}
          </div>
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
