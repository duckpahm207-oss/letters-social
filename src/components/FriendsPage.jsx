function FriendsPage({ friendsList, onToggleFriend, onRemoveFriend, posts }) {
  const statsMap = {};
  posts.forEach((post) => {
    if (!statsMap[post.author]) {
      statsMap[post.author] = { postCount: 0, totalLikes: 0 };
    }
    statsMap[post.author].postCount += 1;
    statsMap[post.author].totalLikes += post.likes;
  });

  return (
    <section className="fb-friends-page">
      <div className="feed-header">
        <h2>Bạn bè ({friendsList.length})</h2>
        <span className="live-dot">
          ● {friendsList.filter((f) => f.isFriend).length} đang kết bạn
        </span>
      </div>

      {friendsList.length === 0 ? (
        <div className="fb-empty-state">
          <p>Danh sách bạn bè đang trống</p>
          <span>Bạn đã xóa hết bạn bè hoặc chưa có ai trong danh sách.</span>
        </div>
      ) : (
        <div className="fb-friends-grid">
          {friendsList.map((friend) => {
            const initials = friend.name
              .split(" ")
              .slice(-2)
              .map((word) => word[0])
              .join("")
              .toUpperCase();
            const stats = statsMap[friend.name] || { postCount: 0, totalLikes: 0 };

            return (
              <div key={friend.name} className="fb-friend-card">
                <div className="fb-avatar-container">
                  <div
                    className="fb-friend-avatar"
                    style={{ backgroundColor: friend.avatarColor || "#0866ff" }}
                  >
                    {initials}
                  </div>
                  {friend.isFriend && <span className="fb-online-dot" />}
                </div>

                <div className="fb-friend-info">
                  <h3>{friend.name}</h3>
                  <span className="fb-role-tag">{friend.role}</span>
                  <p className="fb-friend-stats">
                    {stats.postCount} bài viết • {stats.totalLikes} lượt thích
                  </p>
                </div>

                <div className="fb-friend-actions">
                  <button
                    type="button"
                    className={`fb-btn ${
                      friend.isFriend ? "fb-btn-secondary" : "fb-btn-primary"
                    }`}
                    style={{ width: "100%", justifyContent: "center" }}
                    onClick={() => onToggleFriend(friend.name)}
                  >
                    {friend.isFriend ? "Hủy kết bạn" : "+ Kết bạn"}
                  </button>

                  <button
                    type="button"
                    className="fb-btn"
                    style={{
                      width: "100%",
                      justifyContent: "center",
                      backgroundColor: "#fee2e2",
                      color: "#dc2626",
                    }}
                    onClick={() => onRemoveFriend(friend.name)}
                  >
                    Xóa
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default FriendsPage;