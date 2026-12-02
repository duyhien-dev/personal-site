// ============================================================
// DANH SÁCH DỰ ÁN
// Thêm dự án: chép một khối { ... } bên dưới, dán tiếp vào danh sách và sửa.
// Ảnh: chép ảnh chụp màn hình vào public/projects/ (ví dụ public/projects/simple-tech.png)
// rồi ghi image: "/projects/simple-tech.png". Không có ảnh sẽ hiện hình minh hoạ tự động.
// ============================================================
import { TODO } from "@/lib/profile";

export type Project = {
  slug: string;
  title: string;
  summary: string; // một câu mô tả ngắn
  problem: string; // vấn đề dự án giải quyết
  solution: string; // cách bạn giải quyết
  tech: string[]; // công nghệ sử dụng
  image?: string; // đường dẫn ảnh trong thư mục public/
  imageAlt?: string; // mô tả ảnh cho người dùng trình đọc màn hình
  demo?: string; // link xem thử
  repo?: string; // link mã nguồn
};

export const projects: Project[] = [
  {
    slug: "simple-technology",
    title: "Simple Technology",
    summary: "Hướng dẫn công nghệ.",
    problem: TODO,
    solution: TODO,
    tech: [],
    demo: "", // [CẦN BỔ SUNG] link website / demo
    repo: "", // [CẦN BỔ SUNG] link GitHub
  },
];
