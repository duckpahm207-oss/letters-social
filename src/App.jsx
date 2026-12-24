import { useEffect, useState } from "react";
import Header from "./components/Header";
import CreatePost from "./components/CreatePost";
import NewsFeed from "./components/NewsFeed";
import FriendsPage from "./components/FriendsPage";
import ProfilePage from "./components/ProfilePage";
import Footer from "./components/Footer";
import { initialPosts } from "./data/posts";
import { getPosts, sendPost } from "./services/postService";
import avatarImg from "./assets/avatar.jpg";

const STORAGE_KEY = "letters_social_posts_v4";
const FRIENDS_KEY = "letters_social_friends_v2";
const TOPICS_FILTER = ["Tất cả", "Học tập", "Công nghệ", "Chia sẻ", "Hỏi đáp", "Giải trí", "Thông báo"];

const initialFriends = [
  { name: "Nguyễn Minh Anh", avatarColor: "#2563eb", isFriend: true },
  { name: "Trần Quốc Bảo", avatarColor: "#7c3aed", isFriend: true },
  { name: "Lê Hoài Nam", avatarColor: "#059669", isFriend: true },
  { name: "Phạm Thu Hà", avatarColor: "#db2777", isFriend: true },
  { name: "Võ Gia Huy", avatarColor: "#ea580c", isFriend: true },
];

function App() {
  const [posts, setPosts] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialPosts;
  });

  const [friendsList, setFriendsList] = useState(() => {
    const saved = localStorage.getItem(FRIENDS_KEY);
    return saved ? JSON.parse(saved) : initialFriends;
  });

  const [activeTab, setActiveTab] = useState("feed");
  const [showFeed, setShowFeed] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [sortByLikes, setSortByLikes] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("Tất cả");
  const [likedOnly, setLikedOnly] = useState(false);

  // State REST API (Buổi 8)
  const [loading, setLoading] = useState(true);
  const [reloading, setReloading] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");

  // Hàm gộp bài API không trùng id
  function mergeUniqueApiPosts(currentPosts, apiPosts) {
    const existingIds = new Set(currentPosts.map((p) => p.id));
    const uniqueNew = apiPosts.filter((p) => !existingIds.has(p.id));
    return [...currentPosts, ...uniqueNew];
  }

  // GET bài viết từ API khi mở ứng dụng
  useEffect(() => {
    const controller = new AbortController();
    async function loadPosts() {
      try {
        setLoading(true);
        setError("");
        const apiPosts = await getPosts(controller.signal);
        setPosts((current) => mergeUniqueApiPosts(current, apiPosts));
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    loadPosts();
    return () => controller.abort();
  }, []);

  // Nút Tải lại từ API (Nâng cao A)
  async function handleReloadApi() {
    try {
      setReloading(true);
      setError("");
      const apiPosts = await getPosts();
      setPosts((current) => mergeUniqueApiPosts(current, apiPosts));
    } catch (err) {
      setError(err.message);
    } finally {
      setReloading(false);
    }
  }

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem(FRIENDS_KEY, JSON.stringify(friendsList));
  }, [friendsList]);

  useEffect(() => {
    const count = friendsList.filter((f) => f.isFriend).length;
    document.title =
      activeTab === "friends"
        ? `Bạn bè (${count}) - Letters Social`
        : activeTab === "profile"
        ? "Trang cá nhân - Letters Social"
        : `Letters Social - ${posts.length} bài viết`;
  }, [posts.length, activeTab, friendsList]);

  // POST bài viết mới qua API (Buổi 8)
  async function handleAddPost(newPost) {
    try {
      setSending(true);
      setSendError("");
      await sendPost(newPost);
      const localPost = {
        id: `local-${Date.now()}`,
        ...newPost,
        likes: 0,
        liked: false,
        userReaction: null,
        comments: [],
        source: "local",
      };
      setPosts((current) => [localPost, ...current]);
      setShowForm(false);
      setShowFeed(true);
      setSelectedTopic("Tất cả");
      setLikedOnly(false);
    } catch (err) {
      setSendError(err.message);
      throw err; // Ném lỗi để CreatePost giữ nguyên nội dung Form
    } finally {
      setSending(false);
    }
  }

  function handleReact(id, reactionKey) {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== id) return post;
        const currentReaction = post.userReaction;
        if (currentReaction === reactionKey) {
          return {
            ...post,
            userReaction: null,
            liked: false,
            likes: Math.max(0, post.likes - 1),
          };
        }
        return {
          ...post,
          userReaction: reactionKey,
          liked: true,
          likes: currentReaction ? post.likes : post.likes + 1,
        };
      })
    );
  }

  function handleDelete(id) {
    setPosts((prev) => prev.filter((post) => post.id !== id));
  }

  function handleEdit(id, newContent) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, content: newContent } : post
      )
    );
  }

  function handleAddComment(postId, text) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: [
                ...(post.comments || []),
                { id: Date.now(), author: "Phạm Nguyễn Hoàng Đức", text },
              ],
            }
          : post
      )
    );
  }

  function handleToggleFriend(name) {
    setFriendsList((prev) =>
      prev.map((f) => (f.name === name ? { ...f, isFriend: !f.isFriend } : f))
    );
  }

  function handleRemoveFriend(name) {
    if (window.confirm(`Xóa ${name} khỏi danh sách bạn bè?`)) {
      setFriendsList((prev) => prev.filter((f) => f.name !== name));
    }
  }

  function handleResetData() {
    if (window.confirm("Khôi phục lại dữ liệu bài viết và bạn bè mẫu ban đầu?")) {
      setPosts(initialPosts);
      setFriendsList(initialFriends);
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(FRIENDS_KEY);
    }
  }

  const hasActiveFilter = selectedTopic !== "Tất cả" || likedOnly;
  function handleClearFilters() {
    setSelectedTopic("Tất cả");
    setLikedOnly(false);
  }

  const totalLikes = posts.reduce((sum, post) => sum + post.likes, 0);
  const maxLikes = Math.max(...posts.map((p) => p.likes), 0);
  const onlineFriends = friendsList.filter((f) => f.isFriend);

  // Thống kê bài API vs Cục bộ (Nâng cao C)
  const apiCount = posts.filter((p) => String(p.id).startsWith("api-")).length;
  const localCount = posts.length - apiCount;

  const filteredPosts = posts.filter((post) => {
    const matchSearch =
      post.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchTopic =
      selectedTopic === "Tất cả" || post.topic === selectedTopic;
    const matchLiked = !likedOnly || Boolean(post.userReaction || post.liked);
    return matchSearch && matchTopic && matchLiked;
  });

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
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onOpenProfile={() => setActiveTab("profile")}
        onResetData={handleResetData}
      />

      <div className="fb-layout-3col">
        <aside className="fb-sidebar-left">
          <div className="fb-side-card">
            <div
              className="fb-profile-mini fb-profile-clickable"
              onClick={() => setActiveTab("profile")}
              title="Xem trang cá nhân"
            >
              <img src={avatarImg} alt="HĐ" className="fb-avatar-img" />
              <div>
                <div className="fb-author-name">Phạm Nguyễn Hoàng Đức</div>
                <div className="fb-post-time">MSSV: 501250503</div>
              </div>
            </div>
            <hr className="fb-divider" />
            <div className="fb-source-stats">
              <div>
                <span>Bài cục bộ</span>
                <strong>{localCount}</strong>
              </div>
              <div>
                <span>Bài từ API</span>
                <strong>{apiCount}</strong>
              </div>
            </div>
            <hr className="fb-divider" />
            <button
              type="button"
              className="fb-btn fb-btn-secondary"
              style={{ width: "100%", justifyContent: "center" }}
              onClick={handleResetData}
            >
              Khôi phục dữ liệu mẫu
            </button>
          </div>
        </aside>

        <main className="page">
          {activeTab === "profile" ? (
            <ProfilePage
              posts={posts}
              totalLikes={totalLikes}
              totalFriends={onlineFriends.length}
              onReact={handleReact}
              onDelete={handleDelete}
              onEdit={handleEdit}
              onAddComment={handleAddComment}
              onBackToFeed={() => setActiveTab("feed")}
            />
          ) : activeTab === "friends" ? (
            <FriendsPage
              friendsList={friendsList}
              onToggleFriend={handleToggleFriend}
              onRemoveFriend={handleRemoveFriend}
              posts={posts}
            />
          ) : (
            <>
              {/* Nút mở nhanh kiểu Facebook + Nút Tải lại API */}
              <div className="fb-quick-create-card">
                <img
                  src={avatarImg}
                  alt="Avatar"
                  className="fb-avatar-img"
                  onClick={() => setActiveTab("profile")}
                  style={{ cursor: "pointer" }}
                />
                <button
                  type="button"
                  className="fb-quick-input-btn"
                  onClick={() => setShowForm((v) => !v)}
                >
                  {showForm
                    ? "Đóng biểu mẫu đăng bài"
                    : "Đức ơi, bạn đang nghĩ gì thế?"}
                </button>
                <button
                  type="button"
                  className="fb-btn fb-btn-secondary fb-reload-btn"
                  onClick={handleReloadApi}
                  disabled={reloading || loading}
                  title="Tải lại bài viết từ REST API"
                >
                  {reloading ? "Đang tải..." : "↻ Tải API"}
                </button>
              </div>

              {showForm && (
                <div>
                  {sendError && (
                    <div className="fb-alert fb-alert-error" role="alert">
                      ⚠️ {sendError}
                    </div>
                  )}
                  <CreatePost onAddPost={handleAddPost} sending={sending} />
                </div>
              )}

              <div className="fb-control-card">
                <button
                  type="button"
                  className={`fb-btn ${
                    showFeed ? "fb-btn-primary" : "fb-btn-success"
                  }`}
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
                    {sortByLikes
                      ? "Sắp xếp: Mới nhất"
                      : "Sắp xếp: Nhiều tim nhất"}
                  </button>
                )}
              </div>

              <div className="fb-topic-filter">
                {TOPICS_FILTER.map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`fb-topic-chip ${
                      selectedTopic === t ? "active" : ""
                    }`}
                    onClick={() => setSelectedTopic(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div className="fb-filter-bar">
                <label className="fb-liked-checkbox">
                  <input
                    type="checkbox"
                    checked={likedOnly}
                    onChange={(e) => setLikedOnly(e.target.checked)}
                  />
                  <span>Chỉ xem bài đã thích</span>
                </label>

                <div className="fb-filter-right">
                  <span className="fb-filter-count">
                    Hiển thị {displayedPosts.length}/{posts.length} bài viết
                  </span>
                  {hasActiveFilter && (
                    <button
                      type="button"
                      className="fb-clear-filter-btn"
                      onClick={handleClearFilters}
                    >
                      Xóa bộ lọc
                    </button>
                  )}
                </div>
              </div>

              {error && (
                <div className="fb-alert fb-alert-error" role="alert">
                  ⚠️ {error}. Ứng dụng đang tiếp tục hiển thị dữ liệu cục bộ.
                </div>
              )}

              {loading && (
                <div className="fb-skeleton-card" role="status">
                  <div className="fb-skeleton-head">
                    <div className="fb-skeleton-avatar" />
                    <div className="fb-skeleton-lines">
                      <div className="fb-skeleton-line short" />
                      <div className="fb-skeleton-line tiny" />
                    </div>
                  </div>
                  <div className="fb-skeleton-line" />
                  <div className="fb-skeleton-line medium" />
                </div>
              )}

              {showFeed ? (
                <NewsFeed
                  posts={displayedPosts}
                  onReact={handleReact}
                  onDelete={handleDelete}
                  onEdit={handleEdit}
                  onAddComment={handleAddComment}
                  maxLikes={maxLikes}
                />
              ) : (
                <div className="fb-empty-state">
                  <p>Bảng tin đang được ẩn (NewsFeed đã Unmount)</p>
                  <span>Nhấn "Hiện bảng tin" để hiển thị lại danh sách bài viết.</span>
                </div>
              )}
            </>
          )}
        </main>

        <aside className="fb-sidebar-right">
          <div className="fb-side-card">
            <div className="fb-side-title">
              Bạn bè trực tuyến ({onlineFriends.length})
            </div>

            {onlineFriends.length === 0 ? (
              <p style={{ fontSize: "13px", color: "#65676b", margin: 0 }}>
                Không có bạn bè nào đang trực tuyến.
              </p>
            ) : (
              <ul className="fb-contact-list">
                {onlineFriends.map((f) => (
                  <li key={f.name} className="fb-contact-item">
                    <div className="fb-avatar-container">
                      <div
                        className="fb-avatar-sm"
                        style={{ backgroundColor: f.avatarColor }}
                      >
                        {f.name.split(" ").slice(-1)[0][0]}
                      </div>
                      <span className="fb-online-dot-sm" />
                    </div>
                    <div className="fb-contact-info">
                      <span className="fb-contact-name">{f.name}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>
      </div>

      <Footer />
    </div>
  );
}

export default App;
