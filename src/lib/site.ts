// ============================================================
// THÔNG TIN CHUNG CỦA WEBSITE
// Sửa file này để đổi tên, email, mạng xã hội, menu.
// Nội dung chi tiết (giới thiệu, kỹ năng, kinh nghiệm) nằm ở src/lib/profile.ts
// Danh sách dự án nằm ở src/lib/projects.ts
// ============================================================
export const siteConfig = {
  name: "Nguyễn Duy Hiền",
  title: "Nguyễn Duy Hiền · Fullstack Developer & Cybersecurity",
  role: "Developer · Cybersecurity · Helpdesk · Technology",
  description:
    "Nguyễn Duy Hiền, nhà phát triển Fullstack với 20 năm kinh nghiệm trong lĩnh vực công nghệ, quan tâm đến AI, Cloud và Cybersecurity.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "hienit.nguyen@gmail.com",
  location: "Việt Nam",
  timezone: "GMT+7",
  // Để trống "" nếu chưa có. Link trống sẽ được ẩn khỏi biểu tượng mạng xã hội.
  socials: {
    github: "https://github.com/duyhien-dev",
    linkedin: "", // [CẦN BỔ SUNG] ví dụ: "https://www.linkedin.com/in/ten-cua-ban"
    x: "", // [CẦN BỔ SUNG] (không bắt buộc)
  },
  // Menu trên cùng. Link bắt đầu bằng "/#" là cuộn tới một phần của trang chủ.
  nav: [
    { href: "/#gioi-thieu", label: "Giới thiệu" },
    { href: "/#ky-nang", label: "Kỹ năng" },
    { href: "/#du-an", label: "Dự án" },
    { href: "/#kinh-nghiem", label: "Kinh nghiệm" },
    { href: "/blog", label: "Blog" },
    { href: "/#lien-he", label: "Liên hệ" },
  ],
};
