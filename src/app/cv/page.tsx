import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";
import { PrintButton } from "@/components/print-button";

export const metadata: Metadata = { title: "CV" };

// Sửa nội dung CV của bạn ở đây. Nút "Tải PDF" dùng chức năng in của trình duyệt.
const experience = [
  {
    company: "Công ty ABC",
    role: "Senior Software Engineer",
    period: "2023 – nay",
    points: [
      "Dẫn dắt nhóm 4 người xây dựng nền tảng thanh toán xử lý 1 triệu giao dịch/ngày.",
      "Giảm 40% thời gian phản hồi API nhờ tối ưu truy vấn và bộ nhớ đệm.",
    ],
  },
  {
    company: "Công ty XYZ",
    role: "Software Engineer",
    period: "2020 – 2023",
    points: [
      "Phát triển ứng dụng web nội bộ bằng React và Node.js.",
      "Thiết lập CI/CD với GitHub Actions, rút ngắn thời gian release từ 1 tuần xuống 1 ngày.",
    ],
  },
];

const education = [{ school: "Đại học Bách khoa Hà Nội", degree: "Kỹ sư Công nghệ thông tin", period: "2016 – 2020" }];

export default function CvPage() {
  return (
    <div className="flex flex-col gap-10">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold tracking-tight">{siteConfig.name}</h1>
          <p className="text-muted-foreground">
            {siteConfig.role} · {siteConfig.location} · {siteConfig.email}
          </p>
        </div>
        <PrintButton />
      </header>

      <section className="flex flex-col gap-6">
        <h2 className="border-b border-border pb-2 text-xl font-semibold">Kinh nghiệm</h2>
        {experience.map((job) => (
          <div key={job.company} className="flex flex-col gap-2">
            <div className="flex flex-col justify-between sm:flex-row sm:items-baseline">
              <h3 className="font-medium">
                {job.role} · {job.company}
              </h3>
              <span className="text-sm text-muted-foreground">{job.period}</span>
            </div>
            <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed">
              {job.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="border-b border-border pb-2 text-xl font-semibold">Học vấn</h2>
        {education.map((e) => (
          <div key={e.school} className="flex flex-col justify-between sm:flex-row sm:items-baseline">
            <h3 className="font-medium">
              {e.degree} · {e.school}
            </h3>
            <span className="text-sm text-muted-foreground">{e.period}</span>
          </div>
        ))}
      </section>
    </div>
  );
}
