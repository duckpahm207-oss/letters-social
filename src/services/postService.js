const API_URL = "https://jsonplaceholder.typicode.com/posts";

export async function getPosts(signal) {
  const response = await fetch(`${API_URL}?_limit=5`, { signal });
  if (!response.ok) {
    throw new Error("Không tải được bài viết từ API");
  }
  const data = await response.json();

  // Ánh xạ dữ liệu API về đúng cấu trúc PostCard đang dùng
  const colors = ["#2563eb", "#7c3aed", "#059669", "#db2777", "#ea580c"];
  return data.map((item, idx) => ({
    id: `api-${item.id}`,
    author: `Thành viên ${item.userId}`,
    avatarColor: colors[idx % colors.length],
    topic: "Công nghệ",
    time: "Từ REST API • Hôm nay",
    content: item.body,
    likes: 0,
    liked: false,
    userReaction: null,
    comments: [],
    source: "api",
  }));
}

export async function sendPost(post) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: post.topic,
      body: post.content,
      userId: 1,
    }),
  });
  if (!response.ok) {
    throw new Error("Gửi bài viết thất bại. Vui lòng thử lại!");
  }
  return response.json();
}
