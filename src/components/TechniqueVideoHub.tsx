import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  ExternalLink,
  Link2,
  ListVideo,
  Pause,
  Pencil,
  Play,
  Plus,
  RotateCcw,
  Trash2,
  Video,
  X,
} from 'lucide-react';
import { TECHNIQUE_GUIDES } from '../data/basketball10Curriculum';
import { TechniqueGuide, TechniqueVideoLink } from '../types';

interface TechniqueVideoHubProps {
  activeGrade: '10' | '11' | '12';
  techniqueLinks: Record<string, TechniqueVideoLink[]>;
  onSaveTechniqueLinks: (techId: string, links: TechniqueVideoLink[]) => Promise<void>;
  canManageVideos?: boolean;
  onNotify: (msg: string, isError?: boolean) => void;
}

function normalizeVideoUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  if (/^(https?:\/\/|\/)/i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function getSourceLabel(url: string): string {
  const normalized = normalizeVideoUrl(url).toLowerCase();
  if (normalized.includes('youtube.com') || normalized.includes('youtu.be')) return 'YouTube';
  if (normalized.includes('drive.google.com')) return 'Google Drive';
  if (normalized.includes('vimeo.com')) return 'Vimeo';
  if (/\.(mp4|webm|ogg|ogv|mov|m4v)(?:$|[?#])/i.test(normalized)) return 'Video MP4';
  return 'Liên kết web';
}

function getEmbedUrl(
  rawUrl: string
): { kind: 'youtube' | 'iframe' | 'mp4' | 'external'; src: string; originalUrl: string } | null {
  const url = normalizeVideoUrl(rawUrl);
  if (!url) return null;

  try {
    const parsed = new URL(url, window.location.origin);
    const host = parsed.hostname.toLowerCase();

    // YouTube (watch, shorts, live, embed, youtu.be)
    if (
      host.includes('youtube.com') ||
      host.includes('youtu.be') ||
      host.includes('youtube-nocookie.com')
    ) {
      let videoId = '';
      if (host.includes('youtu.be')) {
        videoId = parsed.pathname.split('/').filter(Boolean)[0] || '';
      } else {
        videoId = parsed.searchParams.get('v') || '';
        if (!videoId) {
          const match = parsed.pathname.match(/\/(?:embed|shorts|live|v)\/([a-zA-Z0-9_-]{6,})/);
          if (match?.[1]) videoId = match[1];
        }
      }
      if (videoId) {
        return {
          kind: 'youtube',
          src: `https://www.youtube.com/embed/${videoId}?rel=0`,
          originalUrl: url,
        };
      }
    }

    // Google Drive video preview
    if (host.includes('drive.google.com')) {
      const fileMatch = parsed.pathname.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
      const idParam = parsed.searchParams.get('id');
      const fileId = fileMatch?.[1] || idParam;
      if (fileId) {
        return {
          kind: 'iframe',
          src: `https://drive.google.com/file/d/${fileId}/preview`,
          originalUrl: url,
        };
      }
    }

    // Vimeo
    if (host.includes('vimeo.com')) {
      const vimeoMatch = parsed.pathname.match(/\/(?:video\/)?(\d{5,})/);
      if (vimeoMatch?.[1]) {
        return {
          kind: 'iframe',
          src: `https://player.vimeo.com/video/${vimeoMatch[1]}`,
          originalUrl: url,
        };
      }
    }

    // Direct HTML5 video file
    if (/\.(mp4|webm|ogg|ogv|mov|m4v)(?:$|\?)/i.test(parsed.pathname)) {
      return { kind: 'mp4', src: url, originalUrl: url };
    }
  } catch {
    // Fall through to regex/external fallback
  }

  const fallbackYt = url.match(
    /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([a-zA-Z0-9_-]{6,})/
  );
  if (fallbackYt?.[1]) {
    return {
      kind: 'youtube',
      src: `https://www.youtube.com/embed/${fallbackYt[1]}?rel=0`,
      originalUrl: url,
    };
  }

  if (/\.(mp4|webm|ogg|ogv|mov|m4v)(?:$|[?#])/i.test(url)) {
    return { kind: 'mp4', src: url, originalUrl: url };
  }

  return { kind: 'external', src: url, originalUrl: url };
}

function drawBasketball(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rotation = 0
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fillStyle = '#ea580c';
  ctx.fill();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = '#7c2d12';
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-r, 0);
  ctx.lineTo(r, 0);
  ctx.moveTo(0, -r);
  ctx.lineTo(0, r);
  ctx.strokeStyle = '#431407';
  ctx.lineWidth = 1.1;
  ctx.stroke();
  ctx.restore();
}

function drawStickAthlete(
  ctx: CanvasRenderingContext2D,
  opts: {
    hipX: number;
    hipY: number;
    kneeBend: number;
    torsoLean: number;
    armAngle: number;
    arm2Angle?: number;
    stride: number;
    jerseyColor?: string;
    label?: string;
  }
) {
  const {
    hipX,
    hipY,
    kneeBend,
    torsoLean,
    armAngle,
    arm2Angle,
    stride,
    jerseyColor = '#dc2626',
    label,
  } = opts;

  const shoulderX = hipX + Math.sin(torsoLean) * 44;
  const shoulderY = hipY - Math.cos(torsoLean) * 44;
  const headX = shoulderX + Math.sin(torsoLean * 0.6) * 15;
  const headY = shoulderY - 17;

  const knee1X = hipX + stride * 0.55 + kneeBend * 0.45;
  const knee1Y = hipY + 28 - kneeBend * 0.2;
  const foot1X = hipX + stride;
  const foot1Y = hipY + 58 - kneeBend * 0.35;

  const knee2X = hipX - stride * 0.45 + kneeBend * 0.25;
  const knee2Y = hipY + 29 - kneeBend * 0.15;
  const foot2X = hipX - stride * 0.85;
  const foot2Y = hipY + 58 - kneeBend * 0.35;

  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Legs
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(hipX, hipY);
  ctx.lineTo(knee2X, knee2Y);
  ctx.lineTo(foot2X, foot2Y);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(hipX, hipY);
  ctx.lineTo(knee1X, knee1Y);
  ctx.lineTo(foot1X, foot1Y);
  ctx.stroke();

  // Shoes
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(foot1X - 4, foot1Y - 2, 13, 5);
  ctx.fillRect(foot2X - 4, foot2Y - 2, 13, 5);

  // Torso
  ctx.strokeStyle = jerseyColor;
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(hipX, hipY);
  ctx.lineTo(shoulderX, shoulderY);
  ctx.stroke();

  // Head
  ctx.fillStyle = '#fde68a';
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(headX, headY, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Primary Arm
  const hand1X = shoulderX + Math.cos(armAngle) * 34;
  const hand1Y = shoulderY + Math.sin(armAngle) * 34;
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(shoulderX, shoulderY + 3);
  ctx.lineTo(hand1X, hand1Y);
  ctx.stroke();

  // Secondary Arm
  if (typeof arm2Angle === 'number') {
    const hand2X = shoulderX + Math.cos(arm2Angle) * 30;
    const hand2Y = shoulderY + Math.sin(arm2Angle) * 30;
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(shoulderX, shoulderY + 3);
    ctx.lineTo(hand2X, hand2Y);
    ctx.stroke();
  }

  if (label) {
    ctx.fillStyle = '#334155';
    ctx.font = '600 11px "DM Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, hipX, foot1Y + 18);
  }

  return { hand1X, hand1Y, shoulderX, shoulderY, foot1X, foot1Y };
}

export const TechniqueVideoHub: React.FC<TechniqueVideoHubProps> = ({
  activeGrade,
  techniqueLinks,
  onSaveTechniqueLinks,
  canManageVideos = true,
  onNotify,
}) => {
  const [selectedId, setSelectedId] = useState<string>(TECHNIQUE_GUIDES[0].id);
  const [viewMode, setViewMode] = useState<'simulation' | 'video'>('simulation');
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState<0.25 | 0.5 | 1>(1);
  const [progress, setProgress] = useState(0); // 0..1

  const [activeLinkId, setActiveLinkId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingLinkId, setEditingLinkId] = useState<string | null>(null);
  const [linkTitleDraft, setLinkTitleDraft] = useState('');
  const [linkUrlDraft, setLinkUrlDraft] = useState('');
  const [savingLink, setSavingLink] = useState(false);
  const [mp4LoadError, setMp4LoadError] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef(0);

  const currentGuide: TechniqueGuide =
    TECHNIQUE_GUIDES.find((t) => t.id === selectedId) || TECHNIQUE_GUIDES[0];

  const currentPhase =
    progress < 0.3
      ? currentGuide.phases[0]
      : progress < 0.72
        ? currentGuide.phases[1]
        : currentGuide.phases[2];

  const currentLinks = techniqueLinks[selectedId] || [];
  const activeLink =
    currentLinks.find((l) => l.id === activeLinkId) || currentLinks[0] || null;
  const attachedUrl = activeLink?.url || '';

  useEffect(() => {
    setMp4LoadError(false);
    setShowAddForm(false);
    setEditingLinkId(null);
    setLinkTitleDraft('');
    setLinkUrlDraft('');
    progressRef.current = 0;
    setProgress(0);
    const list = techniqueLinks[selectedId] || [];
    setActiveLinkId(list[0]?.id || null);
    setViewMode(list.length > 0 ? 'video' : 'simulation');
  }, [selectedId]);

  useEffect(() => {
    if (currentLinks.length === 0) {
      setActiveLinkId(null);
      if (viewMode === 'video') setViewMode('simulation');
      return;
    }
    if (!activeLinkId || !currentLinks.some((l) => l.id === activeLinkId)) {
      setActiveLinkId(currentLinks[0].id);
    }
  }, [currentLinks, activeLinkId, viewMode]);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    if (viewMode !== 'simulation') return;

    let rafId = 0;
    let lastTime = performance.now();

    const drawFrame = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (isPlaying) {
        const next = (progressRef.current + (dt * speed) / currentGuide.durationSec) % 1;
        progressRef.current = next;
        setProgress(next);
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          renderTechniqueCanvas(ctx, canvas.width, canvas.height, selectedId, progressRef.current);
        }
      }
      rafId = requestAnimationFrame(drawFrame);
    };

    rafId = requestAnimationFrame(drawFrame);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, speed, selectedId, viewMode, currentGuide.durationSec]);

  const jumpToPhase = (phaseId: 'prep' | 'action' | 'finish') => {
    const p = phaseId === 'prep' ? 0.12 : phaseId === 'action' ? 0.52 : 0.86;
    progressRef.current = p;
    setProgress(p);
    setIsPlaying(false);
  };

  const openNewLinkForm = (presetTitle?: unknown) => {
    setEditingLinkId(null);
    setLinkTitleDraft(typeof presetTitle === 'string' ? presetTitle : '');
    setLinkUrlDraft('');
    setShowAddForm(true);
  };

  const openEditLinkForm = (link: TechniqueVideoLink) => {
    setEditingLinkId(link.id);
    setLinkTitleDraft(link.title);
    setLinkUrlDraft(link.url);
    setShowAddForm(true);
  };

  const handleSubmitLinkForm = async (e: React.FormEvent) => {
    e.preventDefault();
    const normalizedUrl = normalizeVideoUrl(linkUrlDraft);
    if (!normalizedUrl) {
      onNotify('Vui lòng nhập đường dẫn video hoặc liên kết bài tập.', true);
      return;
    }

    try {
      setSavingLink(true);
      setMp4LoadError(false);

      if (editingLinkId) {
        const updated = currentLinks.map((item, idx) =>
          item.id === editingLinkId
            ? {
                ...item,
                title: linkTitleDraft.trim() || `Bài tập ${idx + 1}`,
                url: normalizedUrl,
              }
            : item
        );
        await onSaveTechniqueLinks(selectedId, updated);
        setActiveLinkId(editingLinkId);
        setViewMode('video');
        onNotify('Đã cập nhật liên kết bài tập.');
      } else {
        const newId = `vid_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
        const newItem: TechniqueVideoLink = {
          id: newId,
          title: linkTitleDraft.trim() || `Bài tập ${currentLinks.length + 1}`,
          url: normalizedUrl,
          addedAt: new Date().toISOString(),
        };
        const updated = [...currentLinks, newItem];
        await onSaveTechniqueLinks(selectedId, updated);
        setActiveLinkId(newId);
        setViewMode('video');
        onNotify(`Đã thêm liên kết "${newItem.title}" (${updated.length} liên kết trong chủ đề này).`);
      }

      setShowAddForm(false);
      setEditingLinkId(null);
      setLinkTitleDraft('');
      setLinkUrlDraft('');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Lỗi khi lưu liên kết.', true);
    } finally {
      setSavingLink(false);
    }
  };

  const handleRemoveSingleLink = async (linkId: string) => {
    try {
      setSavingLink(true);
      const target = currentLinks.find((l) => l.id === linkId);
      const updated = currentLinks.filter((l) => l.id !== linkId);
      await onSaveTechniqueLinks(selectedId, updated);
      if (editingLinkId === linkId) {
        setShowAddForm(false);
        setEditingLinkId(null);
      }
      if (activeLinkId === linkId) {
        setActiveLinkId(updated[0]?.id || null);
      }
      if (updated.length === 0) {
        setViewMode('simulation');
      }
      onNotify(
        target
          ? `Đã xóa liên kết "${target.title}".`
          : 'Đã xóa liên kết bài tập.'
      );
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Không thể xóa liên kết.', true);
    } finally {
      setSavingLink(false);
    }
  };

  const embeddedVideo = getEmbedUrl(attachedUrl);

  return (
    <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-6 space-y-6">
      {/* Header strip */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 text-balance">
            Thư viện video &amp; Mô phỏng kỹ thuật GDTC THPT — Bóng rổ {activeGrade}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {activeGrade === '10'
              ? 'Minh họa trực quan 7 kỹ thuật trọng tâm Bóng rổ 10 (SGK Kết nối tri thức, tách riêng Trượt ngang phòng thủ & Chạy đổi hướng ziczac tấn công), hỗ trợ thêm nhiều liên kết bài tập trong mỗi chủ đề.'
              : `Đang chọn Bóng rổ ${activeGrade}: sử dụng 7 mô phỏng kỹ thuật nền tảng và kho liên kết bài tập tùy chỉnh để ôn tập, chỉnh lỗi trước khi tập Khối ${activeGrade}.`}
          </p>
        </div>

        {canManageVideos && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (showAddForm && !editingLinkId) {
                  setShowAddForm(false);
                } else {
                  openNewLinkForm();
                }
              }}
              className="px-3.5 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Thêm link liên kết bài tập</span>
            </button>
          </div>
        )}
      </div>

      {/* Technique Selector Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-2.5">
        {TECHNIQUE_GUIDES.map((tech) => {
          const active = tech.id === selectedId;
          const linkCount = (techniqueLinks[tech.id] || []).length;
          return (
            <button
              key={tech.id}
              type="button"
              onClick={() => setSelectedId(tech.id)}
              className={`text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                active
                  ? 'bg-slate-900 border-slate-900 text-white'
                  : 'bg-white border-slate-200 text-slate-800 hover:border-slate-300'
              }`}
            >
              <div
                className={`text-[11px] font-mono ${
                  active ? 'text-orange-400' : 'text-slate-500'
                }`}
              >
                {tech.topic} · {tech.periodsRange}
                {linkCount > 0 ? ` · ${linkCount} link` : ''}
              </div>
              <div className="text-xs font-semibold mt-1 line-clamp-2">{tech.title}</div>
            </button>
          );
        })}
      </div>

      {canManageVideos && showAddForm && (
        <form
          onSubmit={handleSubmitLinkForm}
          className="bg-white border border-orange-200 rounded-xl p-4 space-y-3 shadow-xs"
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
              <Link2 className="w-3.5 h-3.5 text-orange-600" />
              <span>
                {editingLinkId
                  ? `Chỉnh sửa liên kết trong "${currentGuide.title}"`
                  : `Thêm liên kết bài tập mới cho "${currentGuide.title}"`}
              </span>
            </h3>
            <button
              type="button"
              onClick={() => {
                setShowAddForm(false);
                setEditingLinkId(null);
              }}
              className="text-slate-400 hover:text-slate-700 cursor-pointer"
              title="Đóng"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
            <div className="md:col-span-4">
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Tên bài tập / kỹ thuật
              </label>
              <input
                type="text"
                value={linkTitleDraft}
                onChange={(e) => setLinkTitleDraft(e.target.value)}
                placeholder={`VD: Bài tập ${currentLinks.length + 1} - Kỹ thuật bổ trợ...`}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div className="md:col-span-6">
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Đường dẫn video / trang bài tập
              </label>
              <input
                type="text"
                value={linkUrlDraft}
                onChange={(e) => setLinkUrlDraft(e.target.value)}
                placeholder="Dán link YouTube, Shorts, Google Drive, Vimeo, MP4 hoặc link web..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div className="md:col-span-2 flex items-end gap-2">
              <button
                type="submit"
                disabled={savingLink}
                className="w-full px-3.5 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>{savingLink ? 'Đang lưu...' : editingLinkId ? 'Cập nhật' : 'Thêm link'}</span>
              </button>
            </div>
          </div>
          <p className="text-[11px] text-slate-500">
            Mỗi chủ đề/bài có thể thêm nhiều liên kết bài tập khác nhau (YouTube, Shorts, Google Drive, Vimeo, MP4 hoặc trang tài liệu). Các link đã thêm sẽ lưu thành danh sách bên dưới khung phát.
          </p>
        </form>
      )}

      {/* Two-Zone Sandbox Layout (60% Stage / 40% Concept Deck) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive Stage + Drill Links List */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-bold text-slate-900">{currentGuide.title}</h2>
                <p className="text-xs text-slate-500">
                  {currentGuide.keyMetrics.join(' · ')}
                </p>
              </div>
              {currentLinks.length > 0 && (
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setViewMode('simulation')}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer ${
                      viewMode === 'simulation'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600'
                    }`}
                  >
                    Mô phỏng 2D
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('video')}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md flex items-center gap-1 cursor-pointer ${
                      viewMode === 'video'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600'
                    }`}
                  >
                    <Video className="w-3 h-3" />
                    <span>Video bài tập ({currentLinks.length})</span>
                  </button>
                </div>
              )}
            </div>

            {viewMode === 'video' && embeddedVideo && activeLink ? (
              <div>
                {embeddedVideo.kind === 'youtube' || embeddedVideo.kind === 'iframe' ? (
                  <div className="aspect-video bg-slate-950">
                    <iframe
                      key={activeLink.id}
                      title={activeLink.title || currentGuide.title}
                      src={embeddedVideo.src}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                      allowFullScreen
                    />
                  </div>
                ) : embeddedVideo.kind === 'mp4' && !mp4LoadError ? (
                  <div className="aspect-video bg-slate-950">
                    <video
                      key={activeLink.id}
                      src={embeddedVideo.src}
                      controls
                      playsInline
                      onError={() => setMp4LoadError(true)}
                      className="w-full h-full object-contain"
                    />
                  </div>
                ) : (
                  <div className="p-8 bg-slate-50 border-b border-slate-200 text-center space-y-3">
                    <div className="w-11 h-11 rounded-full bg-orange-100 text-orange-700 flex items-center justify-center mx-auto">
                      <Link2 className="w-5 h-5" />
                    </div>
                    <div className="space-y-1 max-w-md mx-auto">
                      <h3 className="text-sm font-bold text-slate-900">
                        {mp4LoadError
                          ? 'Không thể phát trực tiếp tệp video trong trình duyệt'
                          : activeLink.title}
                      </h3>
                      <p className="text-xs text-slate-600 break-all">
                        {embeddedVideo.originalUrl}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                      <a
                        href={embeddedVideo.originalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold inline-flex items-center gap-1.5"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Mở liên kết bài tập trong tab mới</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setViewMode('simulation')}
                        className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold cursor-pointer"
                      >
                        Xem mô phỏng 2D
                      </button>
                    </div>
                  </div>
                )}

                <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-semibold text-slate-900 truncate max-w-[260px]">
                      {activeLink.title}
                    </span>
                    <span className="text-slate-300">•</span>
                    <a
                      href={embeddedVideo.originalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sky-700 hover:underline font-medium inline-flex items-center gap-1 shrink-0"
                      title={embeddedVideo.originalUrl}
                    >
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      <span>Mở liên kết gốc</span>
                    </a>
                  </div>
                  {canManageVideos && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEditLinkForm(activeLink)}
                        className="text-slate-700 hover:text-slate-900 font-semibold cursor-pointer"
                      >
                        Sửa link này
                      </button>
                      <span className="text-slate-300">|</span>
                      <button
                        type="button"
                        onClick={() => void handleRemoveSingleLink(activeLink.id)}
                        className="text-rose-600 hover:text-rose-800 font-semibold cursor-pointer"
                      >
                        Xóa link này
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div>
                <div className="bg-slate-50 border-b border-slate-200">
                  <canvas
                    ref={canvasRef}
                    width={760}
                    height={400}
                    className="w-full h-auto block"
                  />
                </div>

                {/* Playback & Slow-Motion Controls */}
                <div className="p-4 space-y-3 bg-white">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setIsPlaying((p) => !p)}
                        className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                      >
                        {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                        <span>{isPlaying ? 'Tạm dừng' : 'Phát động tác'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          progressRef.current = 0;
                          setProgress(0);
                        }}
                        className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 cursor-pointer"
                        title="Xem lại từ đầu"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs">
                      <span className="text-slate-500 mr-1">Tốc độ quay chậm:</span>
                      {([0.25, 0.5, 1] as const).map((spd) => (
                        <button
                          key={spd}
                          type="button"
                          onClick={() => setSpeed(spd)}
                          className={`px-2.5 py-1 rounded-md font-mono font-semibold tabular-nums cursor-pointer ${
                            speed === spd
                              ? 'bg-orange-600 text-white'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          {spd}x
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Scrubber */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-slate-600">
                      <span>Pha hiện tại: <strong className="text-slate-900">{currentPhase.label}</strong></span>
                      <span className="font-mono tabular-nums">{Math.round(progress * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={Math.round(progress * 100)}
                      onChange={(e) => {
                        const val = Number(e.target.value) / 100;
                        setIsPlaying(false);
                        progressRef.current = val;
                        setProgress(val);
                      }}
                      className="w-full accent-orange-600 cursor-pointer"
                    />
                  </div>

                  {/* Phase Jump Buttons */}
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    {currentGuide.phases.map((ph) => (
                      <button
                        key={ph.id}
                        type="button"
                        onClick={() => jumpToPhase(ph.id)}
                        className={`px-2.5 py-2 rounded-lg border text-xs font-semibold text-left cursor-pointer transition-colors ${
                          currentPhase.id === ph.id
                            ? 'border-orange-500 bg-orange-50 text-orange-900'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {ph.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Exercise / Video Links Playlist for Current Topic */}
          <section className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
              <div>
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  <ListVideo className="w-4 h-4 text-orange-600" />
                  <span>Danh sách liên kết bài tập kỹ thuật ({currentLinks.length})</span>
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Chủ đề: {currentGuide.topic} — Nhấp vào từng bài tập để phát hoặc mở liên kết minh họa.
                </p>
              </div>
              {canManageVideos && (
                <button
                  type="button"
                  onClick={() => openNewLinkForm()}
                  className="px-3 py-1.5 rounded-lg border border-orange-200 bg-orange-50 hover:bg-orange-100 text-orange-700 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Thêm link</span>
                </button>
              )}
            </div>

            {currentLinks.length === 0 ? (
              <div className="p-4 rounded-lg bg-slate-50 border border-dashed border-slate-200 text-center space-y-2">
                <p className="text-xs text-slate-600">
                  Chưa có liên kết bài tập nào cho <strong>{currentGuide.title}</strong>.
                </p>
                {canManageVideos && (
                  <button
                    type="button"
                    onClick={() => openNewLinkForm()}
                    className="px-3.5 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5 text-orange-600" />
                    <span>Thêm liên kết bài tập đầu tiên</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-2">
                {currentLinks.map((item, idx) => {
                  const isActiveItem = viewMode === 'video' && activeLink?.id === item.id;
                  const sourceLabel = getSourceLabel(item.url);
                  return (
                    <div
                      key={item.id}
                      className={`flex items-center justify-between gap-2.5 p-2.5 rounded-lg border transition-colors ${
                        isActiveItem
                          ? 'border-orange-400 bg-orange-50/70'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setMp4LoadError(false);
                          setActiveLinkId(item.id);
                          setViewMode('video');
                        }}
                        className="flex-1 min-w-0 text-left flex items-center gap-2.5 cursor-pointer"
                      >
                        <span
                          className={`w-6 h-6 rounded-md text-[11px] font-bold flex items-center justify-center shrink-0 ${
                            isActiveItem
                              ? 'bg-orange-600 text-white'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-slate-900 truncate">
                              {item.title}
                            </span>
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 shrink-0">
                              {sourceLabel}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 truncate mt-0.5">{item.url}</p>
                        </div>
                      </button>

                      <div className="flex items-center gap-1 shrink-0">
                        <a
                          href={normalizeVideoUrl(item.url)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-md text-slate-500 hover:text-sky-700 hover:bg-sky-50"
                          title="Mở liên kết trong tab mới"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        {canManageVideos && (
                          <>
                            <button
                              type="button"
                              onClick={() => openEditLinkForm(item)}
                              className="p-1.5 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
                              title="Chỉnh sửa tên hoặc đường dẫn"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={savingLink}
                              onClick={() => void handleRemoveSingleLink(item.id)}
                              className="p-1.5 rounded-md text-slate-500 hover:text-rose-700 hover:bg-rose-50 cursor-pointer"
                              title="Xóa liên kết này"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>

        {/* Right: Concept & Error Correction Deck */}
        <div className="lg:col-span-5 space-y-4">
          <section className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
              Phân tích 3 giai đoạn động tác
            </h3>
            <div className="space-y-3">
              {currentGuide.phases.map((ph) => {
                const isNow = currentPhase.id === ph.id;
                return (
                  <div
                    key={ph.id}
                    className={`p-3 rounded-lg border transition-colors ${
                      isNow
                        ? 'border-orange-300 bg-orange-50/50'
                        : 'border-slate-100 bg-slate-50/60'
                    }`}
                  >
                    <p className="text-xs font-bold text-slate-900">{ph.label}</p>
                    <p className="text-xs text-slate-700 leading-relaxed mt-1">
                      {ph.description}
                    </p>
                    <ul className="mt-1.5 space-y-0.5">
                      {ph.cuePoints.map((cue, i) => (
                        <li key={i} className="text-[11px] text-slate-600">
                          • {cue}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
              Lỗi sai thường gặp &amp; Cách tự sửa theo SGK
            </h3>
            <div className="divide-y divide-slate-100">
              {currentGuide.commonErrors.map((item, idx) => (
                <div key={idx} className="py-2.5 first:pt-0 last:pb-0 space-y-1 text-xs">
                  <p className="font-semibold text-rose-700">Lỗi: {item.error}</p>
                  <p className="text-slate-600">Nguyên nhân: {item.cause}</p>
                  <p className="text-emerald-800 font-medium">Khắc phục: {item.fix}</p>
                </div>
              ))}
            </div>
          </section>

          {currentGuide.sgkDrills && currentGuide.sgkDrills.length > 0 && (
            <section className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
                <h3 className="text-sm font-bold text-slate-900">
                  Bài tập cơ bản theo chỉ dẫn SGK ({currentGuide.sgkDrills.length})
                </h3>
                <span className="text-[11px] font-mono text-slate-500">{currentGuide.topic}</span>
              </div>
              <div className="space-y-1.5">
                {currentGuide.sgkDrills.map((drill, idx) => {
                  const hasAttached = currentLinks.some(
                    (l) => l.title.trim().toLowerCase() === drill.trim().toLowerCase()
                  );
                  return (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-2 p-2 rounded-lg bg-slate-50 border border-slate-100 text-xs"
                    >
                      <span className="text-slate-800 leading-snug">{drill}</span>
                      {canManageVideos && (
                        <button
                          type="button"
                          onClick={() => {
                            openNewLinkForm(drill);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className={`shrink-0 px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer ${
                            hasAttached
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-white text-orange-700 border border-orange-200 hover:bg-orange-50'
                          }`}
                        >
                          {hasAttached ? '+ Thêm nữa' : '+ Gắn link'}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

function renderTechniqueCanvas(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  techId: string,
  t: number
) {
  ctx.clearRect(0, 0, w, h);

  // Clean Basketball Court Backdrop
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, w, h);

  const floorY = 320;
  // Wood/court floor
  ctx.fillStyle = '#fef3c7';
  ctx.fillRect(0, floorY, w, h - floorY);
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, floorY);
  ctx.lineTo(w, floorY);
  ctx.stroke();

  // Court sideline ticks
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  for (let gx = 40; gx < w; gx += 60) {
    ctx.beginPath();
    ctx.moveTo(gx, 24);
    ctx.lineTo(gx, floorY);
    ctx.stroke();
  }

  // Draw Rim & Backboard on right for shooting techniques
  if (
    techId === 'tech_setshot' ||
    techId === 'tech_dribble_shot' ||
    techId === 'tech_layup'
  ) {
    const rimX = 635;
    const rimY = 128;
    // Pole & backboard
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(695, floorY);
    ctx.lineTo(695, 70);
    ctx.lineTo(662, 70);
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.5;
    ctx.fillRect(656, 52, 10, 88);
    ctx.strokeRect(656, 52, 10, 88);

    // Rim
    ctx.strokeStyle = '#ea580c';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(618, rimY);
    ctx.lineTo(656, rimY);
    ctx.stroke();

    // Net
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.5;
    for (let nx = 621; nx <= 653; nx += 8) {
      ctx.beginPath();
      ctx.moveTo(nx, rimY);
      ctx.lineTo(nx + (637 - nx) * 0.3, rimY + 26);
      ctx.stroke();
    }

    // 3.05m label
    ctx.fillStyle = '#64748b';
    ctx.font = '500 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('Rổ cao 3,05m', 610, 44);
  }

  // Technique-specific motion choreography
  if (techId === 'tech_move') {
    // Lateral defensive slide + change of direction
    const xPos = 170 + Math.sin(t * Math.PI * 2 - Math.PI / 2) * 180 + 180;
    const kneeBend = 18 + Math.sin(t * Math.PI * 8) * 3;
    const stride = 22 + Math.abs(Math.sin(t * Math.PI * 4)) * 18;

    // Footwork guides on floor
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('T (Chân trái)', 210, floorY + 28);
    ctx.fillText('P (Chân phải)', 510, floorY + 28);

    // Center of gravity stability line
    ctx.strokeStyle = '#0ea5e9';
    ctx.setLineDash([5, 5]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(100, 212);
    ctx.lineTo(650, 212);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#0284c7';
    ctx.textAlign = 'left';
    ctx.fillText('Trọng tâm thấp ổn định (không nhấp nhô)', 105, 202);

    drawStickAthlete(ctx, {
      hipX: xPos,
      hipY: 266,
      kneeBend,
      torsoLean: 0.14,
      armAngle: -0.35,
      arm2Angle: Math.PI + 0.35,
      stride,
      label: 'Trượt ngang phòng thủ',
    });
  } else if (techId === 'tech_zigzag') {
    // Attacking Zigzag change-of-direction through 3 training cones
    const waypoints = [
      { x: 95, y: 245, plantLabel: 'Xuất phát tăng tốc' },
      { x: 240, y: 298, plantLabel: 'Đạp trụ chân PHẢI (rẽ lên)' },
      { x: 425, y: 236, plantLabel: 'Đạp trụ chân TRÁI (rẽ xuống)' },
      { x: 595, y: 296, plantLabel: 'Đạp trụ chân PHẢI (cắt rổ)' },
      { x: 690, y: 248, plantLabel: 'Bứt tốc tấn công' },
    ];

    // Court perspective floor highlight
    ctx.fillStyle = '#fde68a';
    ctx.fillRect(0, 220, w, floorY - 220);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, 220);
    ctx.lineTo(w, 220);
    ctx.stroke();

    // Dashed zigzag attack route
    ctx.strokeStyle = '#0284c7';
    ctx.setLineDash([6, 5]);
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    waypoints.forEach((wp, idx) => {
      if (idx === 0) ctx.moveTo(wp.x, wp.y + 40);
      else ctx.lineTo(wp.x, wp.y + 40);
    });
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw 3 cones at pivot vertices (indices 1, 2, 3)
    const cones = [
      { x: 240, y: 344, side: 'Chân ngoài: PHẢI' },
      { x: 425, y: 270, side: 'Chân ngoài: TRÁI' },
      { x: 595, y: 342, side: 'Chân ngoài: PHẢI' },
    ];
    cones.forEach((c) => {
      ctx.fillStyle = '#ea580c';
      ctx.beginPath();
      ctx.moveTo(c.x - 11, c.y);
      ctx.lineTo(c.x + 11, c.y);
      ctx.lineTo(c.x + 3, c.y - 24);
      ctx.lineTo(c.x - 3, c.y - 24);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#9a3412';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.fillStyle = '#0369a1';
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(c.side, c.x, c.y + 15);
    });

    // Compute segmented progress across the 4 segments
    const segCount = waypoints.length - 1;
    const scaled = t * segCount;
    const segIdx = Math.min(segCount - 1, Math.floor(scaled));
    const localT = scaled - segIdx;
    const pStart = waypoints[segIdx];
    const pEnd = waypoints[segIdx + 1];

    const hipX = pStart.x + (pEnd.x - pStart.x) * localT;
    const hipY = pStart.y + (pEnd.y - pStart.y) * localT;

    // Detect proximity to pivot points (1, 2, 3) to emphasize knee bend & plant foot
    const distToPivot = Math.min(
      segIdx > 0 ? localT : 1,
      segIdx < segCount - 1 ? 1 - localT : 1
    );
    const isPivoting = distToPivot < 0.22;
    const kneeBend = isPivoting ? 24 : 13;
    const dy = pEnd.y - pStart.y;
    const torsoLean = dy > 0 ? 0.22 : 0.16;

    if (isPivoting) {
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(hipX, hipY + 56, 16, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.fillStyle = '#0f172a';
    ctx.font = '600 11px "DM Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Chạy đổi hướng ziczac (Trái 3 bước – Đạp trụ phải · Phải 3 bước – Đạp trụ trái)', 85, 202);

    drawStickAthlete(ctx, {
      hipX,
      hipY,
      kneeBend,
      torsoLean,
      armAngle: -0.2 + Math.sin(t * Math.PI * 10) * 0.45,
      arm2Angle: 2.35 - Math.sin(t * Math.PI * 10) * 0.45,
      stride: isPivoting ? 24 : 18 + Math.abs(Math.sin(t * Math.PI * 8)) * 10,
      jerseyColor: '#2563eb',
      label: isPivoting ? 'Hạ trọng tâm – Đạp trụ ngoài!' : 'Chạy đổi hướng ziczac',
    });
  } else if (techId === 'tech_dribble') {
    const xPos = 150 + t * 440;
    const bouncePhase = (t * 5) % 1;
    const ballOffset = Math.abs(Math.sin(bouncePhase * Math.PI));
    const ballY = floorY - 14 - ballOffset * 76;
    const handAngle = 0.72 - ballOffset * 0.45;

    // Waist & knee boundary guides
    ctx.strokeStyle = '#cbd5e1';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(80, 232);
    ctx.lineTo(680, 232);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#64748b';
    ctx.font = '500 11px "DM Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Độ nảy tối đa ngang thắt lưng', 85, 224);

    // Forward gaze arrow
    const res = drawStickAthlete(ctx, {
      hipX: xPos,
      hipY: 264,
      kneeBend: 14,
      torsoLean: 0.2,
      armAngle: handAngle,
      arm2Angle: 2.3,
      stride: 16 + Math.sin(t * Math.PI * 6) * 8,
      label: 'Dẫn bóng di chuyển',
    });

    ctx.strokeStyle = '#059669';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(xPos + 22, 198);
    ctx.lineTo(xPos + 92, 198);
    ctx.stroke();
    ctx.fillStyle = '#059669';
    ctx.fillText('Mắt nhìn trước', xPos + 24, 190);

    drawBasketball(ctx, res.hand1X + 8, ballY, 13, t * 14);
  } else if (techId === 'tech_pass') {
    const pushPhase = t < 0.35 ? 0 : t < 0.75 ? (t - 0.35) / 0.4 : 1;
    const passerArm = 0.25 - pushPhase * 0.35;
    const receiverArm = Math.PI - 0.15 + (1 - pushPhase) * 0.1;

    drawStickAthlete(ctx, {
      hipX: 190,
      hipY: 264,
      kneeBend: 14,
      torsoLean: 0.18 * pushPhase,
      armAngle: passerArm,
      arm2Angle: passerArm + 0.12,
      stride: 18,
      label: 'Người chuyền',
    });

    drawStickAthlete(ctx, {
      hipX: 560,
      hipY: 264,
      kneeBend: 16,
      torsoLean: -0.1,
      armAngle: receiverArm,
      arm2Angle: receiverArm - 0.12,
      stride: 16,
      jerseyColor: '#2563eb',
      label: 'Người bắt (Hình phễu)',
    });

    const ballX = 232 + pushPhase * 288;
    const ballY = 226 - Math.sin(pushPhase * Math.PI) * 16;
    ctx.strokeStyle = '#94a3b8';
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(232, 226);
    ctx.lineTo(520, 226);
    ctx.stroke();
    ctx.setLineDash([]);
    drawBasketball(ctx, ballX, ballY, 13, t * 8);
  } else if (techId === 'tech_setshot') {
    // Phase: 0-0.3 prep, 0.3-0.55 lift & release, 0.55-1.0 ball arc
    const lift = Math.min(1, Math.max(0, (t - 0.2) / 0.3));
    const kneeBend = t < 0.35 ? 18 : 18 * (1 - Math.min(1, (t - 0.35) / 0.2));
    const armAngle = 0.4 - lift * 1.35; // up to ~ -55 deg

    const res = drawStickAthlete(ctx, {
      hipX: 245,
      hipY: 264 - lift * 10,
      kneeBend,
      torsoLean: 0.08,
      armAngle,
      arm2Angle: armAngle + 0.25,
      stride: 16,
      label: 'Tại chỗ ném rổ',
    });

    // Angle indicator 45-60 deg
    if (lift > 0.6) {
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(res.shoulderX, res.shoulderY, 26, -1.1, 0);
      ctx.stroke();
      ctx.fillStyle = '#0284c7';
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillText('45°–60°', res.shoulderX + 28, res.shoulderY - 12);
    }

    if (t < 0.48) {
      drawBasketball(ctx, res.hand1X + 4, res.hand1Y - 6, 13, 0);
    } else {
      const fly = (t - 0.48) / 0.52;
      const sx = res.hand1X + 4;
      const sy = res.hand1Y - 6;
      const ex = 636;
      const ey = 126;
      const bx = sx + (ex - sx) * fly;
      const by = sy + (ey - sy) * fly - Math.sin(fly * Math.PI) * 135;

      // Arc guide
      ctx.strokeStyle = '#fdba74';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      for (let k = 0; k <= 20; k++) {
        const fk = k / 20;
        const px = sx + (ex - sx) * fk;
        const py = sy + (ey - sy) * fk - Math.sin(fk * Math.PI) * 135;
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      drawBasketball(ctx, bx, by, 13, -fly * 12);
    }
  } else if (techId === 'tech_dribble_shot') {
    if (t < 0.45) {
      const b = (t / 0.45) * 2;
      const bounce = Math.abs(Math.sin((b % 1) * Math.PI));
      const res = drawStickAthlete(ctx, {
        hipX: 250,
        hipY: 266,
        kneeBend: 15,
        torsoLean: 0.14,
        armAngle: 0.65 - bounce * 0.4,
        arm2Angle: 1.9,
        stride: 16,
        label: 'Dẫn bóng 1–2 nhịp tại chỗ',
      });
      drawBasketball(ctx, res.hand1X + 6, floorY - 14 - bounce * 72, 13, t * 10);
    } else {
      const shotT = (t - 0.45) / 0.55;
      const lift = Math.min(1, shotT / 0.35);
      const res = drawStickAthlete(ctx, {
        hipX: 250,
        hipY: 266 - lift * 10,
        kneeBend: 16 * (1 - lift * 0.8),
        torsoLean: 0.08,
        armAngle: 0.3 - lift * 1.25,
        arm2Angle: 0.4 - lift * 1.0,
        stride: 16,
        label: 'Thu bóng ném rổ',
      });
      if (shotT < 0.35) {
        drawBasketball(ctx, res.hand1X + 4, res.hand1Y - 6, 13, 0);
      } else {
        const fly = (shotT - 0.35) / 0.65;
        const sx = res.hand1X + 4;
        const sy = res.hand1Y - 6;
        const bx = sx + (636 - sx) * fly;
        const by = sy + (126 - sy) * fly - Math.sin(fly * Math.PI) * 130;
        drawBasketball(ctx, bx, by, 13, -fly * 10);
      }
    }
  } else if (techId === 'tech_layup') {
    // 0-0.35 Step 1 (Right long), 0.35-0.6 Step 2 (Left short & jump), 0.6-1.0 Release & land
    const xPos = 170 + Math.min(1, t / 0.72) * 320;
    const jumpArc = t > 0.45 && t < 0.88 ? Math.sin(((t - 0.45) / 0.43) * Math.PI) * 68 : 0;
    const lift = Math.min(1, Math.max(0, (t - 0.35) / 0.3));

    ctx.fillStyle = '#64748b';
    ctx.font = '600 11px "DM Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Bước 1 (Phải dài)', 270, floorY + 26);
    ctx.fillText('Bước 2 (Trái ngắn - Giậm nhảy)', 455, floorY + 26);

    const res = drawStickAthlete(ctx, {
      hipX: xPos,
      hipY: 264 - jumpArc,
      kneeBend: t > 0.85 ? 20 : 12,
      torsoLean: 0.14,
      armAngle: 0.25 - lift * 1.4,
      arm2Angle: 0.4 - lift * 0.9,
      stride: t < 0.45 ? 26 : 12,
      label: t < 0.45 ? 'Bắt bước 1' : t < 0.75 ? 'Bật cao điểm cao nhất' : 'Tiếp đất hoãn xung',
    });

    if (t < 0.65) {
      drawBasketball(ctx, res.hand1X + 6, res.hand1Y - 4, 13, 0);
    } else {
      const fly = Math.min(1, (t - 0.65) / 0.35);
      const sx = res.hand1X + 6;
      const sy = res.hand1Y - 4;
      const bx = sx + (636 - sx) * fly;
      const by = sy + (124 - sy) * fly - Math.sin(fly * Math.PI) * 58;
      drawBasketball(ctx, bx, by, 13, -fly * 8);
    }
  }
}
