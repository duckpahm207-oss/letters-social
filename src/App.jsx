import { useEffect, useState } from "react";
import Header from "./components/Header";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import { initialPosts } from "./data/posts";

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);
  const [sortByLikes, setSortByLikes] = useState(false);

  console.log("Render App");

  function handleLike(id) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, likes: post.likes + 1 } : post
      )
    );
  }

  useEffect(() => {
    document.title = `Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);

  const totalLikes = posts.reduce((sum, post) => sum + post.likes, 0);

  const displayedPosts = sortByLikes
    ? [...posts].sort((a, b) => b.likes - a.likes)
    : posts;

  return (
    <div className="app-wrapper">
      <Header totalPosts={posts.length} totalLikes={totalLikes} />

      <main className="page">
        <div className="control-bar">
          <button
            className={`toggle-btn ${showFeed ? "active" : "hidden"}`}
            onClick={() => setShowFeed((prev) => !prev)}
          >
            {showFeed ? "👁️ Ẩn bảng tin (Unmount)" : "✨ Hiện bảng tin (Mount)"}
          </button>

          {showFeed && (
            <button
              className="sort-btn"
              onClick={() => setSortByLikes((prev) => !prev)}
            >
              {sortByLikes ? "🕒 Sắp xếp: Mặc định" : "🔥 Sắp xếp: Nhiều tim nhất"}
            </button>
          )}
        </div>

        {showFeed ? (
          <NewsFeed posts={displayedPosts} onLike={handleLike} />
        ) : (
          <div className="empty-state">
            <p>Bảng tin đang được ẩn (NewsFeed đã Unmount khỏi DOM).</p>
            <span>Mở F12 → Console để xem log cleanup!</span>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;