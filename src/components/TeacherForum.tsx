import React, { useEffect, useMemo, useState } from 'react';
import {
  FileText,
  MessageSquare,
  Plus,
  Search,
  Send,
  ThumbsUp,
  X,
} from 'lucide-react';
import { ROLE_LABELS } from '../services/rbac';
import { ForumPost, LessonPlan, UserAccount } from '../types';

interface TeacherForumProps {
  activeGrade: '10' | '11' | '12';
  posts: ForumPost[];
  savedPlans: LessonPlan[];
  userAccount?: UserAccount | null;
  canPostForum?: boolean;
  onCreatePost: (post: {
    title: string;
    category: ForumPost['category'];
    authorName: string;
    authorSchool: string;
    content: string;
    attachedPlanId?: string;
    attachedPlanTitle?: string;
    attachedShareId?: string;
  }) => Promise<void>;
  onLikePost: (postId: string) => Promise<void>;
  onAddComment: (
    postId: string,
    payload: { authorName: string; authorSchool: string; content: string }
  ) => Promise<void>;
  onOpenSharedPlan: (shareId: string) => void;
  onNotify: (msg: string, isError?: boolean) => void;
}

const CATEGORIES: ('Tất cả' | ForumPost['category'])[] = [
  'Tất cả',
  'Hỏi đáp học sinh',
  'Phương pháp giảng dạy',
  'Sửa lỗi kỹ thuật',
  'Trò chơi & Tổ chức lớp',
  'Chia sẻ giáo án',
];

export const TeacherForum: React.FC<TeacherForumProps> = ({
  activeGrade,
  posts,
  savedPlans,
  userAccount = null,
  canPostForum = true,
  onCreatePost,
  onLikePost,
  onAddComment,
  onOpenSharedPlan,
  onNotify,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<'Tất cả' | ForumPost['category']>('Tất cả');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewModal, setShowNewModal] = useState(false);

  const isStudent = !userAccount || userAccount.role === 'student';

  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<ForumPost['category']>(
    isStudent ? 'Hỏi đáp học sinh' : 'Phương pháp giảng dạy'
  );
  const [newAuthor, setNewAuthor] = useState(userAccount?.displayName || 'Học sinh / Giáo viên');
  const [newSchool, setNewSchool] = useState(
    isStudent ? 'Học sinh THPT' : 'THPT Huỳnh Tấn Phát'
  );
  const [newContent, setNewContent] = useState('');
  const [attachedPlanId, setAttachedPlanId] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});
  const [commentAuthor, setCommentAuthor] = useState(
    userAccount?.displayName || 'Thành viên'
  );

  useEffect(() => {
    if (userAccount) {
      setNewAuthor(userAccount.displayName);
      setCommentAuthor(userAccount.displayName);
      setNewSchool(
        userAccount.role === 'student'
          ? 'Học sinh THPT'
          : `${ROLE_LABELS[userAccount.role]} · THPT Huỳnh Tấn Phát`
      );
      if (userAccount.role === 'student') {
        setNewCategory('Hỏi đáp học sinh');
      }
    }
  }, [userAccount]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((p) => {
      if (categoryFilter !== 'Tất cả' && p.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q) ||
        p.authorName.toLowerCase().includes(q)
      );
    });
  }, [posts, categoryFilter, searchQuery]);

  const handleSubmitPost = async () => {
    if (!newTitle.trim() || !newContent.trim() || !newAuthor.trim()) {
      onNotify('Vui lòng nhập đầy đủ tiêu đề, tên tác giả và nội dung trao đổi.', true);
      return;
    }
    const attached = savedPlans.find((p) => p.id === attachedPlanId);
    try {
      setSubmitting(true);
      await onCreatePost({
        title: newTitle.trim(),
        category: newCategory,
        authorName: newAuthor.trim(),
        authorSchool: newSchool.trim() || 'Tổ GDTC',
        content: newContent.trim(),
        attachedPlanId: attached?.id,
        attachedPlanTitle: attached?.lessonTitle,
        attachedShareId: attached?.shareId,
      });
      setNewTitle('');
      setNewContent('');
      setAttachedPlanId('');
      setShowNewModal(false);
      onNotify('Đã đăng bài thảo luận chuyên môn lên diễn đàn.');
    } catch (e) {
      onNotify(e instanceof Error ? e.message : 'Lỗi khi đăng bài.', true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSendComment = async (postId: string) => {
    const text = (commentDrafts[postId] || '').trim();
    if (!text) return;
    await onAddComment(postId, {
      authorName: commentAuthor.trim() || 'Giáo viên tham gia',
      authorSchool: 'Tổ chuyên môn',
      content: text,
    });
    setCommentDrafts((prev) => ({ ...prev, [postId]: '' }));
    onNotify('Đã gửi bình luận.');
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 lg:px-8 py-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 text-balance">
            Diễn đàn trao đổi chuyên môn & Hỏi đáp học sinh
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Nơi giáo viên chia sẻ kinh nghiệm giảng dạy Bóng rổ {activeGrade} và học sinh đặt câu hỏi, trao đổi bài tập kỹ thuật.
          </p>
        </div>

        {canPostForum && (
          <button
            type="button"
            onClick={() => setShowNewModal(true)}
            className="px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{isStudent ? 'Đặt câu hỏi mới' : 'Tạo chủ đề mới'}</span>
          </button>
        )}
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm bài viết, kỹ thuật..."
            className="w-full rounded-lg border border-slate-300 bg-white pl-8 pr-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
      </div>

      {/* Posts List */}
      <div className="space-y-4">
        {filteredPosts.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-500">
            Chưa có bài viết nào trong chuyên mục này.
          </div>
        ) : (
          filteredPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
            >
              <div className="space-y-1">
                <div className="text-xs text-slate-500">
                  <span>{post.category}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="font-medium text-slate-700">{post.authorName}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{post.authorSchool}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{new Date(post.createdAt).toLocaleDateString('vi-VN')}</span>
                </div>
                <h2 className="text-base font-bold text-slate-900">{post.title}</h2>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                {post.content}
              </p>

              {post.attachedPlanTitle && post.attachedShareId && (
                <div className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs text-slate-800">
                    <FileText className="w-4 h-4 text-orange-600 shrink-0" />
                    <span>
                      Giáo án đính kèm: <strong>{post.attachedPlanTitle}</strong>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenSharedPlan(post.attachedShareId!)}
                    className="text-xs font-semibold text-orange-700 hover:underline cursor-pointer"
                  >
                    Xem & Tải giáo án
                  </button>
                </div>
              )}

              <div className="flex items-center gap-5 pt-2 border-t border-slate-100 text-xs text-slate-600">
                <button
                  type="button"
                  onClick={() => onLikePost(post.id)}
                  className="flex items-center gap-1.5 hover:text-orange-700 font-medium cursor-pointer"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span className="font-mono tabular-nums">{post.likes}</span>
                  <span>Hữu ích</span>
                </button>
                <div className="flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span className="font-mono tabular-nums">{post.comments.length}</span>
                  <span>Bình luận</span>
                </div>
              </div>

              {/* Comments Section */}
              <div className="pt-2 space-y-2.5">
                {post.comments.map((cmt) => (
                  <div key={cmt.id} className="bg-slate-50 rounded-lg px-3.5 py-2.5 text-xs">
                    <div className="text-slate-500">
                      <strong className="text-slate-900">{cmt.authorName}</strong> ·{' '}
                      {cmt.authorSchool} · {new Date(cmt.createdAt).toLocaleDateString('vi-VN')}
                    </div>
                    <p className="text-slate-700 mt-1">{cmt.content}</p>
                  </div>
                ))}

                {canPostForum && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    <input
                      type="text"
                      value={commentAuthor}
                      onChange={(e) => setCommentAuthor(e.target.value)}
                      placeholder="Tên của bạn"
                      className="w-36 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
                    />
                    <input
                      type="text"
                      value={commentDrafts[post.id] || ''}
                      onChange={(e) =>
                        setCommentDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))
                      }
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleSendComment(post.id);
                      }}
                      placeholder="Nhập câu trả lời hoặc góp ý..."
                      className="flex-1 min-w-[200px] rounded-lg border border-slate-200 px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                    <button
                      type="button"
                      onClick={() => handleSendComment(post.id)}
                      className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <Send className="w-3 h-3" />
                      <span>Gửi</span>
                    </button>
                  </div>
                )}
              </div>
            </article>
          ))
        )}
      </div>

      {/* Modal: New Forum Post */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-lg w-full p-5 border border-slate-200 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                Đăng bài trao đổi kinh nghiệm
              </h3>
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Tiêu đề bài viết
                </label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="VD: Cách chia nhóm luyện tập ném rổ hiệu quả với lớp sĩ số 45 HS..."
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Chuyên mục
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as ForumPost['category'])}
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
                  >
                    <option value="Hỏi đáp học sinh">Hỏi đáp học sinh</option>
                    <option value="Phương pháp giảng dạy">Phương pháp giảng dạy</option>
                    <option value="Sửa lỗi kỹ thuật">Sửa lỗi kỹ thuật</option>
                    <option value="Trò chơi & Tổ chức lớp">Trò chơi & Tổ chức lớp</option>
                    <option value="Chia sẻ giáo án">Chia sẻ giáo án</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Tên người đăng
                  </label>
                  <input
                    type="text"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Đơn vị / Trường
                  </label>
                  <input
                    type="text"
                    value={newSchool}
                    onChange={(e) => setNewSchool(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Nội dung chia sẻ
                </label>
                <textarea
                  rows={4}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Chia sẻ kinh nghiệm thực tiễn, cách xử lí tình huống trên sân hoặc lưu ý về an toàn..."
                  className="w-full rounded-lg border border-slate-300 p-2.5 text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Đính kèm giáo án từ kho (tùy chọn)
                </label>
                <select
                  value={attachedPlanId}
                  onChange={(e) => setAttachedPlanId(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                >
                  <option value="">-- Không đính kèm --</option>
                  {savedPlans.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.lessonTitle} ({p.subjectName})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                className="px-4 py-2 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={handleSubmitPost}
                className="px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold cursor-pointer"
              >
                {submitting ? 'Đang đăng...' : 'Đăng bài'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
