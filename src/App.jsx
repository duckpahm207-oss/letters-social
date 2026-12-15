import { useEffect, useState } from "react";
import Header from "./components/Header";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import { initialPosts } from "./data/posts";

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);
  const [sortByLikes, setSortByLikes] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  console.log("Render App");

  function handleLike(id) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? { ...post, likes: post.likes + 1, liked: true }
          : post
      )
    );
  }

  useEffect(() => {
    document.title = `Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);

  const totalLikes = posts.reduce((sum, post) => sum + post.likes, 0);
  const maxLikes = Math.max(...posts.map((p) => p.likes), 0);

  const filteredPosts = posts.filter(
    (post) =>
      post.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const displayedPosts = sortByLikes
    ? [...filteredPosts].sort((a, b) => b.likes - a.likes)
    : filteredPosts;

  return (
    <div className="app-wrapper">
      <Header
        totalPosts={posts.length}
        totalLikes={totalLikes}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      <div className="fb-layout-3col">
        <aside className="fb-sidebar-left">
          <div className="fb-side-card">
            <div className="fb-profile-mini">
              <div className="fb-avatar" style={{ backgroundColor: "#0866FF" }}>
                HĐ
              </div>
              <div>
                <div className="fb-author-name">Phạm Nguyễn Hoàng Đức</div>
                <div className="fb-post-time">MSSV: 501250503</div>
              </div>
            </div>
          </div>
        </aside>

        <main className="page">
          <div className="fb-control-card">
            <button
              type="button"
              className={`fb-btn ${showFeed ? "fb-btn-primary" : "fb-btn-success"}`}
              onClick={() => setShowFeed((prev) => !prev)}
            >
              {showFeed ? "Ẩn bảng tin (Unmount)" : "Hiện bảng tin (Mount)"}
            </button>

            {showFeed && (
              <button
                type="button"
                className="fb-btn fb-btn-secondary"
                onClick={() => setSortByLikes((prev) => !prev)}
              >
                {sortByLikes ? "Sắp xếp: Mới nhất" : "Sắp xếp: Nhiều tim nhất"}
              </button>
            )}
          </div>

          {showFeed ? (
            <NewsFeed
              posts={displayedPosts}
              onLike={handleLike}
              maxLikes={maxLikes}
            />
          ) : (
            <div className="fb-empty-state">
              <p>Bảng tin đang được ẩn (NewsFeed đã Unmount)</p>
              <span>Mở F12 → Console để xem log cleanup của useEffect.</span>
            </div>
          )}
        </main>

        <aside className="fb-sidebar-right">
          <div className="fb-side-card">
            <div className="fb-side-title">Thành viên trực tuyến ({posts.length})</div>
            <ul className="fb-contact-list">
              {posts.map((p) => (
                <li key={p.id} className="fb-contact-item">
                  <div className="fb-avatar-container">
                    <div
                      className="fb-avatar-sm"
                      style={{ backgroundColor: p.avatarColor }}
                    >
                      {p.author.split(" ").slice(-1)[0][0]}
                    </div>
                    <span className="fb-online-dot-sm" />
                  </div>
                  <div className="fb-contact-info">
                    <span className="fb-contact-name">{p.author}</span>
                    <span className="fb-contact-likes">❤️ {p.likes}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <Footer />
    </div>
  );
}

export default App;