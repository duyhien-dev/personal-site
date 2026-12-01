// Thông tin chung của website. Sửa file này để đổi tên, mô tả, mạng xã hội...
export const siteConfig = {
  name: "Nguyễn Duy Hiền",
  title: "Nguyễn Duy Hiền · Developer",
  role: "Developer",
  description:
    "Kỹ sư phần mềm. Viết về web, cloud và những thứ tôi học được khi xây sản phẩm.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "hienit.nguyen@gmail.com",
  location: "Việt Nam",
  socials: {
    github: "https://github.com/duyhien-dev",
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
