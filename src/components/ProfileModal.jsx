function ProfileModal({ onClose, totalPosts, totalLikes, totalFriends }) {
  return (
    <div className="fb-modal-overlay" onClick={onClose}>
      <div
        className="fb-modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="fb-modal-cover">
          <button
            type="button"
            className="fb-modal-close"
            onClick={onClose}
            title="Đóng"
          >
            ×
          </button>
        </div>

        <div className="fb-modal-body">
          <div className="fb-modal-avatar">HĐ</div>

          <h2 className="fb-modal-name">Phạm Nguyễn Hoàng Đức</h2>
          <p className="fb-modal-sub">MSSV: 501250503</p>

          <div className="fb-modal-stats">
            <div className="fb-modal-stat-item">
              <strong>{totalPosts}</strong>
              <span>Bài viết</span>
            </div>
            <div className="fb-modal-stat-item">
              <strong>{totalLikes}</strong>
              <span>Lượt thích</span>
            </div>
            <div className="fb-modal-stat-item">
              <strong>{totalFriends}</strong>
              <span>Bạn bè</span>
            </div>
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

          <button
            type="button"
            className="fb-btn fb-btn-primary"
            style={{ width: "100%", justifyContent: "center", marginTop: "14px" }}
            onClick={onClose}
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProfileModal;