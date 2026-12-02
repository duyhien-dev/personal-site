import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";
import { profile, skillGroups, experience, education } from "@/lib/profile";
import { PrintButton } from "@/components/print-button";
import { Fill } from "@/components/fill";

export const metadata: Metadata = { title: "CV" };

// Bản CV gọn để in / lưu PDF. Nội dung lấy từ src/lib/profile.ts, sửa ở đó là trang này tự cập nhật.
export default function CvPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-10 py-12">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold tracking-tight">{siteConfig.name}</h1>
          <p className="text-muted-foreground">{siteConfig.role}</p>
          <p className="text-sm text-muted-foreground">
            {siteConfig.location} · {siteConfig.email}
          </p>
        </div>
        <PrintButton />
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="border-b border-border pb-2 text-xl font-semibold">Giới thiệu</h2>
        <p className="leading-relaxed">{profile.bio}</p>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="border-b border-border pb-2 text-xl font-semibold">Kinh nghiệm</h2>
        {experience.map((job, i) => (
          <div key={i} className="flex flex-col gap-2">
            <div className="flex flex-col justify-between sm:flex-row sm:items-baseline">
              <h3 className="font-medium">
                <Fill text={job.role} /> · <Fill text={job.org} />
              </h3>
              <span className="text-sm text-muted-foreground">
                <Fill text={job.period} />
              </span>
            </div>
            <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed">
              {job.points.map((p, j) => (
                <li key={j}>
                  <Fill text={p} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="border-b border-border pb-2 text-xl font-semibold">Học vấn</h2>
        {education.map((e, i) => (
          <div key={i} className="flex flex-col justify-between sm:flex-row sm:items-baseline">
            <h3 className="font-medium">
              <Fill text={e.degree} /> · <Fill text={e.school} />
            </h3>
            <span className="text-sm text-muted-foreground">
              <Fill text={e.period} />
            </span>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="border-b border-border pb-2 text-xl font-semibold">Lĩnh vực</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm">
          {skillGroups.map((g) => (
            <li key={g.title}>
              <span className="font-medium">{g.title}</span>
              {g.items.length ? `: ${g.items.join(", ")}` : null}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
