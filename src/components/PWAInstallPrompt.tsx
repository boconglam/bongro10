import React, { useEffect, useState } from 'react';
import { Download, MonitorSmartphone, Share, Smartphone, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallControlsProps {
  onNotify?: (msg: string, isError?: boolean) => void;
}

export const PWAInstallHeaderButton: React.FC<PWAInstallControlsProps> = ({ onNotify }) => {
  const { isInstallable, isInstalled, isIOS, isInIframe, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const ok = await install();
      if (ok && onNotify) {
        onNotify('Đã cài đặt EduPlan 5512 thành ứng dụng trên thiết bị.');
      }
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => void handleClick()}
        title="Cài đặt EduPlan 5512 thành ứng dụng"
        className="px-2.5 sm:px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer transition-colors"
      >
        <Download className="w-3.5 h-3.5 text-orange-600 shrink-0" />
        <span className="hidden sm:inline">Cài ứng dụng</span>
      </button>

      {showGuide && (
        <InstallGuideModal
          isIOS={isIOS}
          isInIframe={isInIframe}
          onClose={() => setShowGuide(false)}
        />
      )}
    </>
  );
};

export const PWAInstallBanner: React.FC<PWAInstallControlsProps> = ({ onNotify }) => {
  const {
    isInstallable,
    isInstalled,
    isIOS,
    isInIframe,
    bannerDismissed,
    install,
    dismissBanner,
  } = usePWAInstall();
  const [visible, setVisible] = useState(false);
  const [showGuide, setShowGuide] = useState(false);

  // Show welcome install suggestion shortly after opening the web app
  useEffect(() => {
    if (isInstalled || bannerDismissed) {
      setVisible(false);
      return;
    }
    const timer = setTimeout(() => {
      setVisible(true);
    }, 900);
    return () => clearTimeout(timer);
  }, [isInstalled, bannerDismissed]);

  if (isInstalled || (!visible && !showGuide)) {
    return null;
  }

  const handlePrimaryAction = async () => {
    if (isInstallable) {
      const ok = await install();
      if (ok) {
        setVisible(false);
        onNotify?.('Đã cài đặt EduPlan 5512 thành ứng dụng trên thiết bị.');
      }
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      {visible && !bannerDismissed && (
        <aside
          aria-label="Gợi ý cài đặt ứng dụng"
          className="no-print fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:w-[390px] z-40 bg-white border border-slate-200 rounded-2xl shadow-2xl p-4"
        >
          <div className="flex items-start gap-3">
            <img
              src="/pwa-192x192.png"
              alt="EduPlan 5512"
              className="w-11 h-11 rounded-xl border border-slate-200 shrink-0"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900 leading-snug">
                  Cài đặt EduPlan 5512 thành ứng dụng
                </h3>
                <button
                  type="button"
                  onClick={() => dismissBanner(false)}
                  aria-label="Đóng gợi ý cài đặt"
                  className="p-1 -mr-1 -mt-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Mở nhanh từ màn hình chính hoặc Desktop như phần mềm độc lập, gọn gàng và hỗ trợ xem giáo án ngoại tuyến.
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => void handlePrimaryAction()}
                  className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-orange-400" />
                  <span>
                    {isInstallable
                      ? 'Cài đặt ngay'
                      : isIOS
                        ? 'Hướng dẫn cài iOS'
                        : 'Hướng dẫn cài đặt'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => dismissBanner(false)}
                  className="px-2.5 py-2 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Để sau
                </button>

                <button
                  type="button"
                  onClick={() => dismissBanner(true)}
                  className="ml-auto px-2 py-2 rounded-lg text-[11px] font-medium text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  Không nhắc lại
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}

      {showGuide && (
        <InstallGuideModal
          isIOS={isIOS}
          isInIframe={isInIframe}
          onClose={() => setShowGuide(false)}
        />
      )}
    </>
  );
};

const InstallGuideModal: React.FC<{
  isIOS: boolean;
  isInIframe: boolean;
  onClose: () => void;
}> = ({ isIOS, isInIframe, onClose }) => {
  return (
    <div className="no-print fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-5 border border-slate-200 shadow-2xl space-y-4">
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <img
              src="/pwa-192x192.png"
              alt="EduPlan 5512"
              className="w-9 h-9 rounded-lg border border-slate-200 shrink-0"
            />
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Cài đặt EduPlan 5512 lên thiết bị
              </h3>
              <p className="text-[11px] text-slate-500">
                Chạy độc lập như ứng dụng trên máy tính &amp; điện thoại
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isIOS ? (
          <div className="space-y-2.5 text-xs text-slate-700 leading-relaxed">
            <div className="flex items-center gap-2 font-semibold text-slate-900">
              <Smartphone className="w-4 h-4 text-orange-600 shrink-0" />
              <span>Trên iPhone / iPad (trình duyệt Safari):</span>
            </div>
            <ol className="list-decimal pl-5 space-y-1.5">
              <li>
                Nhấn biểu tượng <strong>Chia sẻ</strong> (<Share className="w-3.5 h-3.5 inline text-sky-600" />) ở thanh công cụ dưới cùng hoặc góc trên Safari.
              </li>
              <li>
                Cuộn xuống và chọn <strong>Thêm vào MH chính (Add to Home Screen)</strong>.
              </li>
              <li>
                Nhấn <strong>Thêm (Add)</strong> để tạo biểu tượng EduPlan 5512 trên màn hình chính.
              </li>
            </ol>
          </div>
        ) : (
          <div className="space-y-3 text-xs text-slate-700 leading-relaxed">
            {isInIframe && (
              <div className="rounded-lg bg-amber-50 border border-amber-200 p-3 text-amber-900">
                Bạn đang xem ứng dụng trong khung nhúng (iframe). Để trình duyệt bật nút cài đặt trực tiếp, hãy mở trang ở <strong>tab trình duyệt độc lập</strong>.
              </div>
            )}
            <div className="flex items-center gap-2 font-semibold text-slate-900">
              <MonitorSmartphone className="w-4 h-4 text-orange-600 shrink-0" />
              <span>Trên Chrome / Edge (Máy tính &amp; Android):</span>
            </div>
            <ol className="list-decimal pl-5 space-y-1.5">
              <li>
                Trên máy tính: Nhấn biểu tượng <strong>Cài đặt ứng dụng</strong> ở góc phải thanh địa chỉ Chrome/Edge, hoặc vào <strong>Menu (⋮) → Lưu và chia sẻ → Cài đặt trang này dưới dạng ứng dụng</strong>.
              </li>
              <li>
                Trên điện thoại Android: Nhấn <strong>Menu (⋮) → Cài đặt ứng dụng / Thêm vào màn hình chính</strong>.
              </li>
            </ol>
          </div>
        )}

        <div className="flex justify-end pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
          >
            Đã hiểu
          </button>
        </div>
      </div>
    </div>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="no-print fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-lg bg-amber-600 px-3 py-2 text-xs font-semibold text-white shadow-lg">
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>Chế độ ngoại tuyến — Đang dùng dữ liệu đã lưu trên máy</span>
    </div>
  );
};
