// ============================================================
// NỘI DUNG CÁ NHÂN: giới thiệu, kỹ năng, kinh nghiệm, học vấn
//
// Chỗ nào còn ghi TODO ("[CẦN BỔ SUNG]") sẽ hiện trên web dưới dạng
// khung viền vàng để bạn dễ thấy. Thay bằng nội dung thật là khung tự biến mất.
// Đừng điền số liệu hay thành tích không có thật.
// ============================================================
export const TODO = "[CẦN BỔ SUNG]";

export const profile = {
  // Ảnh đại diện: chép ảnh vào thư mục public/ (ví dụ public/avatar.jpg)
  // rồi đổi null thành "/avatar.jpg". Để null sẽ hiện chữ viết tắt tên.
  avatar: null as string | null,
  initials: "NDH",

  // Câu ngắn dưới tên ở phần mở đầu
  tagline:
    "Xây dựng sản phẩm công nghệ từ giao diện người dùng đến hệ thống phía máy chủ, theo hướng thông minh, an toàn và có khả năng mở rộng.",

  // Các lĩnh vực định hướng (hiện ở phần mở đầu)
  focus: ["Fullstack", "AI", "Cloud", "Cybersecurity"],

  // Vài con số/ý chính (chỉ ghi điều có thật)
  highlights: [
    { label: "Kinh nghiệm", value: "20 năm" },
    { label: "Học vấn", value: "Thạc sĩ" },
    { label: "Làm việc", value: "Việt Nam · GMT+7" },
  ],

  // Phần "Giới thiệu"
  bio: "Tôi là một nhà phát triển Fullstack yêu thích xây dựng các sản phẩm công nghệ từ giao diện người dùng đến hệ thống phía máy chủ. Tôi quan tâm đến AI, Cloud và Cybersecurity, đồng thời luôn tìm cách kết hợp chúng để tạo ra những giải pháp thông minh, an toàn và có khả năng mở rộng.",

  journey: [
    "Tôi có 20 năm kinh nghiệm trong lĩnh vực công nghệ, với các vai trò phát triển phần mềm, bảo mật và hỗ trợ kỹ thuật (Helpdesk).",
    `Hành trình chi tiết: tôi bắt đầu với công nghệ thế nào, những cột mốc chính. ${TODO}`,
  ],

  strengths: [
    {
      title: "Phát triển Fullstack",
      text: `Xây dựng sản phẩm từ giao diện đến phía máy chủ. Ví dụ cụ thể: ${TODO}`,
    },
    {
      title: "Bảo mật (Cybersecurity)",
      text: `Mang góc nhìn bảo mật vào sản phẩm. Ví dụ cụ thể: ${TODO}`,
    },
    {
      title: "Hỗ trợ kỹ thuật (Helpdesk)",
      text: `Hiểu người dùng và vận hành hệ thống thực tế. Ví dụ cụ thể: ${TODO}`,
    },
  ],

  interests: ["AI", "Cloud", "Cybersecurity", "Kết hợp AI, Cloud và bảo mật trong sản phẩm"],
};

// ------------------------------------------------------------
// KỸ NĂNG: nhóm theo lĩnh vực. Thêm công nghệ thật vào mảng "items",
// ví dụ: items: ["React", "Node.js", "PostgreSQL"]
// Mảng rỗng sẽ hiện "[CẦN BỔ SUNG]".
// ------------------------------------------------------------
export type SkillGroup = { title: string; description: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Fullstack Development",
    description: "Giao diện người dùng, API và hệ thống phía máy chủ.",
    items: [],
  },
  {
    title: "AI",
    description: "Ứng dụng AI vào sản phẩm và quy trình làm việc.",
    items: [],
  },
  {
    title: "Cloud",
    description: "Triển khai, vận hành và mở rộng hệ thống trên nền tảng đám mây.",
    items: [],
  },
  {
    title: "Cybersecurity",
    description: "Bảo vệ hệ thống, dữ liệu và người dùng.",
    items: [],
  },
  {
    title: "Helpdesk & hạ tầng IT",
    description: "Hỗ trợ người dùng, xử lý sự cố và vận hành hệ thống.",
    items: [],
  },
];

// ------------------------------------------------------------
// KINH NGHIỆM: mỗi mục là một công việc. Thêm mục mới bằng cách
// chép một khối { ... } và sửa lại.
// ------------------------------------------------------------
export type ExperienceItem = {
  period: string; // ví dụ "2018 – nay"
  role: string;
  org: string; // tên công ty / tổ chức
  points: string[]; // việc đã làm, kết quả (chỉ ghi điều có thật)
};

export const experience: ExperienceItem[] = [
  {
    period: TODO,
    role: "Developer · Cybersecurity · Helpdesk",
    org: TODO,
    points: [`Công việc chính và kết quả nổi bật. ${TODO}`],
  },
];

export type EducationItem = { period: string; degree: string; school: string };

export const education: EducationItem[] = [
  { period: TODO, degree: `Thạc sĩ, chuyên ngành ${TODO}`, school: TODO },
];
