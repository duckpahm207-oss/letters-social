import PostCard from "./PostCard";
import avatarImg from "../assets/avatar.jpg";

function ProfilePage({
  posts,
  totalLikes,
  totalFriends,
  onReact,
  onDelete,
  onEdit,
  onAddComment,
  onBackToFeed,
}) {
  const myPosts = posts.filter((p) => p.author === "Phạm Nguyễn Hoàng Đức");

  return (
    <section className="fb-profile-page">
      {/* Ảnh bìa & Avatar */}
      <div className="fb-profile-card">
        <div className="fb-profile-cover">
          <button
            type="button"
            className="fb-btn fb-btn-secondary fb-profile-back-btn"
            onClick={onBackToFeed}
          >
            ← Quay lại Bảng tin
          </button>
        </div>

        <div className="fb-profile-head">
          <img
  src={avatarImg}
  alt="Phạm Nguyễn Hoàng Đức"
  className="fb-profile-big-avatar-img"
/>
          <div className="fb-profile-title-wrap">
            <h2>Phạm Nguyễn Hoàng Đức</h2>
            <p>MSSV: 501250503 • Lớp CD25CT5</p>
          </div>
        </div>

        <div className="fb-modal-stats" style={{ margin: "16px 20px 20px" }}>
          <div className="fb-modal-stat-item">
            <strong>{myPosts.length}</strong>
            <span>Bài viết của bạn</span>
          </div>
          <div className="fb-modal-stat-item">
            <strong>{totalLikes}</strong>
            <span>Tổng lượt thích</span>
          </div>
          <div className="fb-modal-stat-item">
            <strong>{totalFriends}</strong>
            <span>Bạn bè</span>
          </div>
        </div>
      </div>

      <div className="fb-side-card" style={{ marginBottom: "16px" }}>
        <div className="fb-side-title" style={{ fontSize: "16px", color: "#050505" }}>
          Giới thiệu
        </div>
        <div className="fb-modal-info-list">
          <div className="fb-modal-info-row">
            <span>🏫</span>
            <span>Trường Cao đẳng Công nghệ Thông tin TP.HCM (ITC)</span>
          </div>
          <div className="fb-modal-info-row">
            <span>💻</span>
            <span>Ngành Công nghệ Thông tin • Lớp CD25CT.N2</span>
          </div>
          <div className="fb-modal-info-row">
            <span>✉️</span>
            <span>501250503@stu.itc.edu.vn</span>
          </div>
          <div className="fb-modal-info-row">
            <span>🎂</span>
            <span>27/12/2007</span>
          </div>
        </div>
      </div>

      {/* Danh sách bài viết của bạn */}
      <div className="feed-header">
        <h2>Bài viết của bạn ({myPosts.length})</h2>
      </div>

      {myPosts.length === 0 ? (
        <div className="fb-empty-state">
          <p>Bạn chưa đăng bài viết nào</p>
          <span>Quay lại Bảng tin để chia sẻ bài viết đầu tiên của bạn.</span>
        </div>
      ) : (
        myPosts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onReact={onReact}
            onDelete={onDelete}
            onEdit={onEdit}
            onAddComment={onAddComment}
            isTopPost={false}
          />
        ))
      )}
    </section>
  );
}

export default ProfilePage;