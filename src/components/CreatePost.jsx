import { useState } from "react";
import avatarImg from "../assets/avatar.jpg";

const CURRENT_USER = {
  name: "Phạm Nguyễn Hoàng Đức",
  initials: "HĐ",
  avatarColor: "#0866FF",
};

const TOPICS = ["Học tập", "Hỏi đáp", "Giải trí", "Thông báo"];

function CreatePost({ onAddPost }) {
  const [content, setContent] = useState("");
  const [topic, setTopic] = useState("Học tập");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!content.trim()) {
      setError("Bạn chưa nhập nội dung bài viết!");
      return;
    }

    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const year = now.getFullYear();
    const timeStr = `${hours}:${minutes} • ${day}/${month}/${year}`;

    const newPost = {
      id: Date.now(),
      author: CURRENT_USER.name,
      avatarColor: CURRENT_USER.avatarColor,
      time: timeStr,
      topic: topic,
      content: content.trim(),
      likes: 0,
      liked: false,
      userReaction: null,
      comments: [],
    };

    onAddPost(newPost);
    setContent("");
    setTopic("Học tập");
    setError("");
  }

  return (
    <form className="fb-create-card" onSubmit={handleSubmit}>
      <div className="fb-create-top" style={{ justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <img
            src={avatarImg}
            alt={CURRENT_USER.name}
            className="fb-avatar-img"
          />
          <div style={{ fontWeight: 600, fontSize: "15px", color: "#050505" }}>
            {CURRENT_USER.name}
          </div>
        </div>

        <select
          className="fb-topic-select"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          title="Chọn chủ đề bài viết"
        >
          {TOPICS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <textarea
        className="fb-textarea"
        rows="3"
        placeholder="Đức ơi, bạn đang nghĩ gì thế?"
        value={content}
        onChange={(e) => {
          setContent(e.target.value);
          if (error) setError("");
        }}
      />

      {error && <p className="fb-error-text">{error}</p>}

      <div className="fb-create-footer">
        <span className="fb-char-count">{content.length} ký tự</span>
        <button type="submit" className="fb-send-btn">
          <div className="svg-wrapper-1">
            <div className="svg-wrapper">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="18"
                height="18"
              >
                <path fill="none" d="M0 0h24v24H0z"></path>
                <path
                  fill="currentColor"
                  d="M1.946 9.315c-.522-.174-.527-.455.01-.634l19.087-6.362c.529-.176.832.12.684.638l-5.454 19.086c-.15.529-.455.547-.679.045L12 14l6-8-8 6-8.054-2.685z"
                ></path>
              </svg>
            </div>
          </div>
          <span>Đăng bài</span>
        </button>
      </div>
    </form>
  );
}

export default CreatePost;