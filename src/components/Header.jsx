function Header({ totalPosts, totalLikes, searchTerm, onSearchChange }) {
  return (
    <header className="fb-header">
      <div className="fb-header-left">
        <div className="fb-logo">L</div>
        <div className="fb-search-box">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="#65676B">
            <path d="M10.5 3a7.5 7.5 0 0 1 5.96 12.06l4.24 4.24a1 1 0 0 1-1.42 1.42l-4.24-4.24A7.5 7.5 0 1 1 10.5 3zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11z" />
          </svg>
          <input
            type="text"
            className="fb-search-input"
            placeholder="Tìm trên Letters Social..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {searchTerm && (
            <button
              type="button"
              className="fb-clear-search"
              onClick={() => onSearchChange("")}
              title="Xóa tìm kiếm"
            >
              ×
            </button>
          )}
        </div>
      </div>

      <div className="fb-header-center">
        <div className="fb-nav-tab active" title="Bảng tin">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="#0866FF">
            <path d="M12 2.1L1 12h3v9h7v-6h2v6h7v-9h3L12 2.1z" />
          </svg>
        </div>
        <div className="fb-nav-tab" title="Lớp Ứng dụng Web">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="#65676B">
            <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
          </svg>
        </div>
      </div>

      <div className="fb-header-right">
        <div className="fb-stat-badge" title="Tổng số bài viết">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="#0866FF">
            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
          </svg>
          <span>{totalPosts} bài</span>
        </div>

        <div className="fb-stat-badge" title="Tổng lượt thích">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="#0866FF">
            <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" />
          </svg>
          <span>{totalLikes}</span>
        </div>
      </div>
    </header>
  );
}

export default Header;