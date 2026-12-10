import React, { useEffect, useRef, useState } from 'react';
import { User } from 'firebase/auth';
import {
  ChevronDown,
  FileDown,
  LogIn,
  Printer,
  RefreshCw,
  Send,
} from 'lucide-react';
import { resolveFirebaseUserEmail } from '../services/lessonCloudSync';
import { isSuperAdminEmail, ROLE_LABELS } from '../services/rbac';
import { AppSection, UserAccount } from '../types';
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
  userAccount?: UserAccount | null;
  isSigningIn?: boolean;
  cloudSyncStatus?: CloudSyncStatus;
  onAccountButtonClick?: () => void;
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
  userAccount = null,
  isSigningIn = false,
  cloudSyncStatus = 'idle',
  onAccountButtonClick,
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

  const resolvedEmail = userAccount?.email || resolveFirebaseUserEmail(cloudUser);
  const accountDisplayName =
    userAccount?.displayName || cloudUser?.displayName || resolvedEmail || '';
  const roleLabel = isSuperAdminEmail(resolvedEmail)
    ? ROLE_LABELS.super_admin
    : userAccount
      ? ROLE_LABELS[userAccount.role]
      : '';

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
          <PWAInstallHeaderButton onNotify={onNotify} />

          <a
            href="https://forms.gle/pqq8REwtdq7BsMGY6"
            target="_blank"
            rel="noopener noreferrer"
            title="Gửi duyệt giáo án qua Google Forms"
            className="h-9 px-2.5 lg:px-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors"
          >
            <Send className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden lg:inline">Gửi duyệt giáo án</span>
          </a>

          <div ref={menuRef} className="relative flex items-center shrink-0">
            <button
              type="button"
              disabled={exportingPdf}
              onClick={onDownloadPdf}
              className="h-9 px-3 sm:px-3.5 rounded-l-lg bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white text-xs font-semibold whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <FileDown className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">
                {exportingPdf ? 'Đang xuất PDF...' : 'Lưu PDF / In'}
              </span>
            </button>
            <button
              type="button"
              disabled={exportingPdf}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Chọn xuất PDF hoặc in trực tiếp"
              className="h-9 px-2 rounded-r-lg border-l border-orange-500 bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white flex items-center cursor-pointer transition-colors"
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

          {onAccountButtonClick && (
            <>
              <div
                className="h-5 w-px bg-slate-200 mx-0.5 hidden sm:block shrink-0"
                aria-hidden="true"
              />
              <button
                type="button"
                disabled={isSigningIn}
                onClick={onAccountButtonClick}
                title={
                  cloudUser
                    ? `Mở bảng điều khiển tài khoản (${accountDisplayName}${roleLabel ? ` · ${roleLabel}` : ''})`
                    : 'Đăng nhập bằng tài khoản Google'
                }
                className={`h-9 rounded-lg border text-xs font-semibold flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  cloudUser
                    ? cloudSyncStatus === 'error'
                      ? 'pl-2 pr-3 border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 max-w-[190px]'
                      : 'pl-2 pr-3 border-slate-200 bg-slate-50/90 text-slate-900 hover:bg-slate-100 hover:border-slate-300 max-w-[190px]'
                    : 'px-3.5 border-slate-300 bg-white text-slate-900 hover:bg-slate-50 hover:border-slate-400'
                }`}
              >
                {isSigningIn || (cloudUser && cloudSyncStatus === 'syncing') ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-orange-600 shrink-0" />
                ) : cloudUser ? (
                  cloudUser.photoURL ? (
                    <img
                      src={cloudUser.photoURL}
                      alt={accountDisplayName}
                      className="w-5 h-5 rounded-full object-cover border border-slate-200 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <span className="w-5 h-5 rounded-full bg-orange-600 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                      {accountDisplayName.slice(0, 1).toUpperCase()}
                    </span>
                  )
                ) : (
                  <LogIn className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                )}
                <span className="truncate">
                  {cloudUser ? accountDisplayName : isSigningIn ? 'Đang đăng nhập...' : 'Đăng nhập'}
                </span>
              </button>
            </>
          )}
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
