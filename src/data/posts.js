export const initialPosts = [
  {
    id: 1,
    author: "Nguyễn Minh Anh",
    role: "Sinh viên CNTT",
    avatarColor: "#2563eb",
    time: "08:30 • Hôm nay",
    content: "Hôm nay bắt đầu học React! Cảm giác chia giao diện thành từng Component nhỏ gọn gàng và dễ quản lý hơn hẳn HTML thuần.",
    likes: 4,
    liked: false,
    comments: [
      { id: 101, author: "Trần Quốc Bảo", text: "Chuẩn luôn, càng làm càng thấy cuốn!" }
    ]
  },
  {
    id: 2,
    author: "Trần Quốc Bảo",
    role: "Lớp Ứng dụng Web",
    avatarColor: "#7c3aed",
    time: "09:15 • Hôm nay",
    content: "Mình vừa tạo Component đầu tiên. Hiểu được luồng dữ liệu một chiều từ Cha xuống Con qua Props rồi!",
    likes: 7,
    liked: false,
    comments: []
  },
  {
    id: 3,
    author: "Lê Hoài Nam",
    role: "Frontend Dev",
    avatarColor: "#059669",
    time: "10:00 • Hôm nay",
    content: "Props giúp tái sử dụng giao diện cực kỳ hiệu quả. Chỉ cần viết 1 khung PostCard mà render được cả bảng tin.",
    likes: 2,
    liked: false,
    comments: []
  },
  {
    id: 4,
    author: "Phạm Thu Hà",
    role: "Sinh viên CNTT",
    avatarColor: "#db2777",
    time: "11:20 • Hôm nay",
    content: "State thay đổi, giao diện tự động cập nhật ngay lập tức mà không cần dùng document.getElementById thủ công nữa.",
    likes: 9,
    liked: false,
    comments: []
  },
  {
    id: 5,
    author: "Võ Gia Huy",
    role: "Nhóm trưởng",
    avatarColor: "#ea580c",
    time: "13:45 • Hôm nay",
    content: "Cùng xây dựng Letters Social Mini! Chúc cả lớp kiểm tra giữa kỳ đạt điểm cao nhé.",
    likes: 3,
    liked: false,
    comments: []
  }
];