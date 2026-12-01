import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = { title: "Giới thiệu" };

const skills = {
  "Ngôn ngữ": ["TypeScript", "Python", "Go", "SQL"],
  "Front end": ["React", "Next.js", "Tailwind CSS"],
  "Back end": ["Node.js", "FastAPI", "PostgreSQL", "Redis"],
  "Hạ tầng": ["Docker", "AWS", "Vercel", "GitHub Actions"],
};

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-12">
      <header className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Giới thiệu</h1>
        <p className="text-lg text-muted-foreground">
          Tôi là {siteConfig.name}, {siteConfig.role.toLowerCase()} sống tại {siteConfig.location}.
        </p>
      </header>

      <section className="flex flex-col gap-4 leading-relaxed">
        <p>
          Đoạn này là nơi bạn kể câu chuyện của mình: bạn bắt đầu với công nghệ thế nào, đang làm gì, quan tâm
          đến lĩnh vực nào và đang tìm kiếm cơ hội gì.
        </p>
        <p>
          Hãy viết ngắn gọn, cụ thể và có cá tính. Nhà tuyển dụng và đồng nghiệp thường đọc trang này để hiểu bạn
          là ai trước khi đọc CV.
        </p>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-2xl font-semibold tracking-tight">Kỹ năng</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group} className="flex flex-col gap-3">
              <h3 className="text-sm font-medium text-muted-foreground">{group}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((s) => (
                  <Badge key={s}>{s}</Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
