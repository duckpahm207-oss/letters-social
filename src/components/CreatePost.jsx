import { useRef, useState } from "react";
import avatarImg from "../assets/avatar.jpg";

const CURRENT_USER = {
  name: "Phạm Nguyễn Hoàng Đức",
  initials: "HĐ",
  avatarColor: "#0866FF",
};

const TOPICS = ["Học tập", "Công nghệ", "Chia sẻ", "Hỏi đáp", "Giải trí", "Thông báo"];

function CreatePost({ onAddPost, sending }) {
  const [content, setContent] = useState("");
  const [topic, setTopic] = useState("Học tập");
  const [imagePreview, setImagePreview] = useState(null);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  function handleImageChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Vui lòng chọn đúng file hình ảnh (JPG, PNG, GIF, WEBP...)!");
      return;
    }

    // Giới hạn dung lượng ~2MB để tránh đầy bộ nhớ localStorage
    if (file.size > 2 * 1024 * 1024) {
      setError("Ảnh quá lớn! Vui lòng chọn ảnh dưới 2MB.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
      if (error) setError("");
    };
    reader.readAsDataURL(file);
  }

  function handleRemoveImage() {
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!content.trim() && !imagePreview) {
      setError("Bạn chưa nhập nội dung hoặc chọn hình ảnh!");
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
      author: CURRENT_USER.name,
      avatarColor: CURRENT_USER.avatarColor,
      time: timeStr,
      topic,
      content: content.trim(),
      image: imagePreview, // Lưu chuỗi ảnh Base64 vào bài viết
      source: "local",
    };

    try {
      await onAddPost(newPost);
      setContent("");
      setTopic("Học tập");
      handleRemoveImage();
      setError("");
    } catch {
      // Giữ nguyên nội dung và ảnh nếu gửi API lỗi
    }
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
          <div>
            <div style={{ fontWeight: 600, fontSize: "15px", color: "#050505" }}>
              {CURRENT_USER.name}
            </div>
            <div style={{ fontSize: "12px", color: "#65676b" }}>Công khai</div>
          </div>
        </div>

        <select
          className="fb-topic-select"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          disabled={sending}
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
        disabled={sending}
        onChange={(e) => {
          setContent(e.target.value);
          if (error) setError("");
        }}
      />

      {/* Xem trước hình ảnh đã chọn */}
      {imagePreview && (
        <div className="fb-image-preview-wrap">
          <img
            src={imagePreview}
            alt="Xem trước"
            className="fb-image-preview"
          />
          <button
            type="button"
            className="fb-remove-img-btn"
            onClick={handleRemoveImage}
            title="Gỡ ảnh"
          >
            ×
          </button>
        </div>
      )}

      {error && <p className="fb-error-text">{error}</p>}

      <div className="fb-create-footer">
        <div className="fb-create-tools-left">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={handleImageChange}
          />
          <button
            type="button"
            className="fb-add-photo-btn"
            onClick={() => fileInputRef.current?.click()}
            disabled={sending}
          >
            <span>🖼️</span>
            <span>Ảnh</span>
          </button>
          <span className="fb-char-count">{content.length} ký tự</span>
        </div>

        <button type="submit" className="fb-send-btn" disabled={sending}>
          {sending ? (
            <>
              <span className="fb-spinner" />
              <span>Đang gửi...</span>
            </>
          ) : (
            <>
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
            </>
          )}
        </button>
      </div>
    </form>
  );
}

export default CreatePost;
