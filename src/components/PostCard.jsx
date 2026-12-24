import { useRef, useState } from "react";
import avatarImg from "../assets/avatar.jpg";

const REACTIONS = [
  { key: "like", label: "Thích", emoji: "👍", color: "#0866ff" },
  { key: "love", label: "Yêu thích", emoji: "❤️", color: "#f33e58" },
  { key: "haha", label: "Haha", emoji: "😂", color: "#f7b125" },
  { key: "wow", label: "Wow", emoji: "😮", color: "#f7b125" },
  { key: "sad", label: "Buồn", emoji: "😢", color: "#f7b125" },
  { key: "angry", label: "Phẫn nộ", emoji: "😡", color: "#e9710f" },
];

function PostCard({
  post,
  onReact,
  onDelete,
  onEdit,
  onAddComment,
  isTopPost,
}) {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(post.content);
  const [showReactions, setShowReactions] = useState(false);
  const [expanded, setExpanded] = useState(false); // Bài 3: Xem thêm / Thu gọn
  const closeTimerRef = useRef(null);

  const initials = post.author
    .split(" ")
    .slice(-2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const activeReaction = REACTIONS.find((r) => r.key === post.userReaction);
  const isMyPost = post.author === "Phạm Nguyễn Hoàng Đức";
  const isLongPost = post.content.length > 120;

  function handleMouseEnter() {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setShowReactions(true);
  }

  function handleMouseLeave() {
    closeTimerRef.current = setTimeout(() => {
      setShowReactions(false);
    }, 250);
  }

  function handleSelectReaction(e, reactionKey) {
    e.stopPropagation();
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    if (typeof onReact === "function") {
      onReact(post.id, reactionKey);
    }
    setShowReactions(false);
  }

  function handleSaveEdit() {
    if (!editText.trim()) return;
    onEdit(post.id, editText.trim());
    setIsEditing(false);
  }

  function handleSubmitComment(e) {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(post.id, commentText.trim());
    setCommentText("");
  }

  return (
    <article className="fb-post-card">
      <div className="fb-post-header">
        <div className="fb-author-wrap">
          <div className="fb-avatar-container">
            {isMyPost ? (
              <img
                src={avatarImg}
                alt={post.author}
                className="fb-avatar-img"
              />
            ) : (
              <div
                className="fb-avatar"
                style={{ backgroundColor: post.avatarColor || "#0866FF" }}
              >
                {initials}
              </div>
            )}
            <span className="fb-online-dot" />
          </div>

          <div>
            <div className="fb-author-row">
              <span className="fb-author-name">{post.author}</span>
              {post.topic && (
                <span className="fb-topic-badge">{post.topic}</span>
              )}
              {isTopPost && <span className="fb-top-tag">🔥 Nổi bật</span>}
            </div>
            <div className="fb-post-time">
              <span>{post.time}</span>
              <span>•</span>
              <svg viewBox="0 0 16 16" width="12" height="12" fill="#65676B">
                <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zm5.93 7h-2.06a12.6 12.6 0 0 0-1.18-4.43A6.01 6.01 0 0 1 13.93 7zM8 1.5c.83 0 1.87 1.86 2.33 5.5H5.67C6.13 3.36 7.17 1.5 8 1.5zM2.07 9h2.06c.22 1.66.66 3.21 1.18 4.43A6.01 6.01 0 0 1 2.07 9zm2.06-2H2.07a6.01 6.01 0 0 1 3.24-4.43A12.6 12.6 0 0 0 4.13 7zM8 14.5c-.83 0-1.87-1.86-2.33-5.5h4.66c-.46 3.64-1.5 5.5-2.33 5.5zm2.69-1.07c.52-1.22.96-2.77 1.18-4.43h2.06a6.01 6.01 0 0 1-3.24 4.43z" />
              </svg>
            </div>
          </div>
        </div>

        {isMyPost && (
          <div className="fb-post-tools">
            <button
              type="button"
              className="fb-tool-btn"
              onClick={() => {
                setIsEditing((prev) => !prev);
                setEditText(post.content);
              }}
              title="Sửa bài viết"
            >
              Sửa
            </button>
            <button
              type="button"
              className="fb-tool-btn danger"
              onClick={() => {
                if (window.confirm("Bạn chắc chắn muốn xóa bài viết này?")) {
                  onDelete(post.id);
                }
              }}
              title="Xóa bài viết"
            >
              Xóa
            </button>
          </div>
        )}
      </div>

      {isEditing ? (
        <div className="fb-edit-box">
          <textarea
            className="fb-textarea"
            rows="3"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />
          <div className="fb-edit-actions">
            <button
              type="button"
              className="fb-btn fb-btn-secondary"
              onClick={() => setIsEditing(false)}
            >
              Hủy
            </button>
            <button
              type="button"
              className="fb-btn fb-btn-primary"
              onClick={handleSaveEdit}
            >
              Lưu thay đổi
            </button>
          </div>
        </div>
      ) : (
        <div className="fb-post-content-wrap">
          {post.content && (
            <p className="fb-post-content">
              {expanded || !isLongPost
                ? post.content
                : post.content.slice(0, 120) + "..."}
            </p>
          )}
          {isLongPost && (
            <button
              type="button"
              className="fb-see-more-btn"
              onClick={() => setExpanded((v) => !v)}
            >
              {expanded ? "Thu gọn" : "Xem thêm"}
            </button>
          )}
          {post.image && (
            <div className="fb-post-image-wrap">
              <img
                src={post.image}
                alt="Ảnh bài viết"
                className="fb-post-image"
              />
            </div>
          )}
        </div>
      )}

      <div className="fb-reaction-bar">
        <div className="fb-reaction-count">
          {post.likes > 0 ? (
            <span className="fb-reaction-stack">
              <span className="fb-like-circle">👍</span>
              <span className="fb-like-circle love">❤️</span>
              {activeReaction &&
                activeReaction.key !== "like" &&
                activeReaction.key !== "love" && (
                  <span className="fb-like-circle extra">
                    {activeReaction.emoji}
                  </span>
                )}
            </span>
          ) : (
            <span className="fb-like-circle empty">
              <svg viewBox="0 0 24 24" width="11" height="11" fill="#8A8D91">
                <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" />
              </svg>
            </span>
          )}
          <span>{post.likes} lượt tương tác</span>
        </div>
        <span
          className="fb-comment-count-link"
          onClick={() => setShowComments((prev) => !prev)}
        >
          {(post.comments || []).length} bình luận
        </span>
      </div>

      <div className="fb-action-row">
        <div
          className="fb-react-wrapper"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {showReactions && (
            <div
              className="fb-reaction-popup"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              {REACTIONS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  className="fb-reaction-emoji-btn"
                  title={item.label}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onReact(post.id, item.key);
                    setShowReactions(false);
                  }}
                >
                  {item.emoji}
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            className={`fb-action-btn ${activeReaction ? "reacted" : ""}`}
            style={
              activeReaction
                ? { color: activeReaction.color, fontWeight: 700 }
                : { color: "#65676B" }
            }
            onClick={(e) =>
              handleSelectReaction(
                e,
                activeReaction ? activeReaction.key : "like",
              )
            }
          >
            {activeReaction ? (
              <span style={{ fontSize: "17px" }}>{activeReaction.emoji}</span>
            ) : (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="#65676B">
                <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" />
              </svg>
            )}
            <span>{activeReaction ? activeReaction.label : "Thích"}</span>
          </button>
        </div>

        <button
          type="button"
          className="fb-action-btn"
          onClick={() => setShowComments((prev) => !prev)}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
            <path d="M21 6h-2v9H6v2c0 .55.45 1 1 1h11l4 4V7c0-.55-.45-1-1-1zm-4 6V3c0-.55-.45-1-1-1H3c-.55 0-1 .45-1 1v14l4-4h10c.55 0 1-.45 1-1z" />
          </svg>
          <span>Bình luận</span>
        </button>

        <button
          type="button"
          className="fb-action-btn"
          onClick={() => {
            navigator.clipboard?.writeText(window.location.href);
            alert("Đã sao chép liên kết bài viết!");
          }}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
            <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z" />
          </svg>
          <span>Chia sẻ</span>
        </button>
      </div>

      {showComments && (
        <div className="fb-comments-section">
          {(post.comments || []).map((c) => (
            <div key={c.id} className="fb-comment-item">
              <div className="fb-comment-bubble">
                <strong>{c.author}</strong>
                <span>{c.text}</span>
              </div>
            </div>
          ))}

          <form className="fb-comment-form" onSubmit={handleSubmitComment}>
            <input
              type="text"
              className="fb-comment-input"
              placeholder="Viết bình luận..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <button type="submit" className="fb-comment-send">
              Gửi
            </button>
          </form>
        </div>
      )}
    </article>
  );
}

export default PostCard;
