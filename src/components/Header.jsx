function Header({ totalPosts, totalLikes }) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="brand">
          <div className="brand-logo">L</div>
          <div>
            <h1>Letters Social Mini</h1>
            <p>Bảng tin lớp Ứng dụng Web • Phiên bản 1.0</p>
          </div>
        </div>

        <div className="header-stats">
          <span className="stat-pill">📝 {totalPosts} bài viết</span>
          <span className="stat-pill">❤️ {totalLikes} lượt thích</span>
        </div>
      </div>
    </header>
  );
}

export default Header;