function PostCard({ post, onLike, isTopPost }) {
  console.log("Render PostCard:", post.id);

  const initials = post.author
    .split(" ")
    .slice(-2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <article className="fb-post-card">
      <div className="fb-post-header">
        <div className="fb-author-wrap">
          <div className="fb-avatar-container">
            <div
              className="fb-avatar"
              style={{ backgroundColor: post.avatarColor || "#0866FF" }}
            >
              {initials}
            </div>
            <span className="fb-online-dot" title="Đang hoạt động" />
          </div>

          <div>
            <div className="fb-author-row">
              <span className="fb-author-name">{post.author}</span>
              <span className="fb-role-tag">{post.role}</span>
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

        <button className="fb-more-btn" type="button" aria-label="Tùy chọn">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="#65676B">
            <circle cx="5" cy="12" r="2" />
            <circle cx="12" cy="12" r="2" />
            <circle cx="19" cy="12" r="2" />
          </svg>
        </button>
      </div>

      <p className="fb-post-content">{post.content}</p>

      <div className="fb-reaction-bar">
        <div className="fb-reaction-count">
          <span className="fb-like-circle">
            <svg viewBox="0 0 24 24" width="11" height="11" fill="#FFFFFF">
              <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" />
            </svg>
          </span>
          <span>{post.likes} lượt thích</span>
        </div>
        <span className="fb-post-num">Bài viết #{post.id}</span>
      </div>

      <div className="fb-action-row">
        <button
          type="button"
          className={`fb-action-btn ${post.liked ? "liked" : ""}`}
          onClick={() => onLike(post.id)}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
            <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" />
          </svg>
          <span>{post.liked ? "Đã thích (+1)" : "Thích"}</span>
        </button>

        <button
          type="button"
          className="fb-action-btn"
          onClick={() => alert("Chức năng Bình luận chưa hoạt động")}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
            <path d="M21 6h-2v9H6v2c0 .55.45 1 1 1h11l4 4V7c0-.55-.45-1-1-1zm-4 6V3c0-.55-.45-1-1-1H3c-.55 0-1 .45-1 1v14l4-4h10c.55 0 1-.45 1-1z" />
          </svg>
          <span>Bình luận</span>
        </button>

        <button
          type="button"
          className="fb-action-btn"
          onClick={() => navigator.clipboard?.writeText(window.location.href)}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
            <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z" />
          </svg>
          <span>Chia sẻ</span>
        </button>
      </div>
    </article>
  );
}

export default PostCard;