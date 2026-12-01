// Thông tin chung của website. Sửa file này để đổi tên, mô tả, mạng xã hội...
export const siteConfig = {
  name: "Nguyễn Văn A",
  title: "Nguyễn Văn A · Software Engineer",
  role: "Software Engineer",
  description:
    "Kỹ sư phần mềm. Viết về web, cloud và những thứ tôi học được khi xây sản phẩm.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "hello@example.com",
  location: "Hà Nội, Việt Nam",
  socials: {
    github: "https://github.com/your-username",
    linkedin: "https://www.linkedin.com/in/your-username",
    x: "https://x.com/your-username",
  },
  nav: [
    { href: "/", label: "Trang chủ" },
    { href: "/about", label: "Giới thiệu" },
    { href: "/projects", label: "Dự án" },
    { href: "/blog", label: "Blog" },
    { href: "/cv", label: "CV" },
    { href: "/contact", label: "Liên hệ" },
  ],
} as const;
