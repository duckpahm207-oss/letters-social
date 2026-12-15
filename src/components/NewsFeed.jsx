import { useEffect } from "react";
import PostCard from "./PostCard";

function NewsFeed({ posts, onLike, maxLikes }) {
  console.log("Render NewsFeed");

  useEffect(() => {
    console.log("NewsFeed: effect setup");
    return () => console.log("NewsFeed: effect cleanup");
  }, []);

  return (
    <section className="feed">
      <div className="feed-header">
        <h2>Bảng tin lớp học ({posts.length} bài viết)</h2>
        <span className="live-dot">● Trực tuyến</span>
      </div>

      {posts.length === 0 ? (
        <div className="fb-empty-state">
          <p>Không tìm thấy bài viết nào phù hợp</p>
          <span>Thử nhập từ khóa khác trên thanh tìm kiếm nhé.</span>
        </div>
      ) : (
        posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onLike={onLike}
            isTopPost={post.likes === maxLikes && maxLikes > 0}
          />
        ))
      )}
    </section>
  );
}

export default NewsFeed;