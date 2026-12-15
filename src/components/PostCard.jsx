function PostCard({ post, onLike }) {
  console.log("Render PostCard:", post.id);

  // Lấy chữ cái đầu của tên để làm Avatar
  const initials = post.author
    .split(" ")
    .slice(-2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <article className="post-card">
      <div className="post-header">
        <div className="author-info">
          <div
            className="avatar"
            style={{ backgroundColor: post.avatarColor || "#2563eb" }}
          >
            {initials}
          </div>
          <div>
            <div className="author-name">{post.author}</div>
            <div className="post-meta">
              <span>{post.role}</span> • <span>{post.time}</span>
            </div>
          </div>
        </div>
        <span className="post-id-badge">#{post.id}</span>
      </div>

      <p className="post-content">{post.content}</p>

      <div className="post-actions">
        <div className="like-counter">
          <span className="heart-icon">❤️</span>
          <span>
            <strong>{post.likes}</strong> lượt thích
          </span>
        </div>

        <button className="like-btn" onClick={() => onLike(post.id)}>
          👍 Thích bài viết
        </button>
      </div>
    </article>
  );
}

export default PostCard;