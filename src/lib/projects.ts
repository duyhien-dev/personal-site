// Danh sách dự án. Thêm/sửa dự án của bạn ở đây.
export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  repo?: string;
  demo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "realtime-dashboard",
    title: "Realtime Dashboard",
    description:
      "Bảng điều khiển theo dõi số liệu thời gian thực với WebSocket và biểu đồ tương tác.",
    tags: ["Next.js", "WebSocket", "PostgreSQL"],
    repo: "https://github.com/your-username/realtime-dashboard",
    demo: "https://example.com",
    featured: true,
  },
  {
    slug: "cli-toolkit",
    title: "CLI Toolkit",
    description: "Bộ công cụ dòng lệnh giúp tự động hoá các tác vụ DevOps lặp lại.",
    tags: ["Go", "Docker", "CI/CD"],
    repo: "https://github.com/your-username/cli-toolkit",
    featured: true,
  },
  {
    slug: "ml-playground",
    title: "ML Playground",
    description: "Sân chơi thử nghiệm mô hình học máy ngay trên trình duyệt.",
    tags: ["Python", "FastAPI", "React"],
    repo: "https://github.com/your-username/ml-playground",
  },
];
