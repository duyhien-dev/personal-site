import Image from "next/image";
import { profile } from "@/lib/profile";
import { siteConfig } from "@/lib/site";
import { Section } from "@/components/section";
import { Fill } from "@/components/fill";

export function About() {
  return (
    <Section id="gioi-thieu" index="01" title="Giới thiệu">
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
        <div data-reveal className="flex flex-col gap-4">
          <div className="relative aspect-square w-40 overflow-hidden rounded-2xl border border-border bg-muted sm:w-48">
            {profile.avatar ? (
              <Image src={profile.avatar} alt={`Ảnh chân dung ${siteConfig.name}`} fill sizes="192px" className="object-cover" />
            ) : (
              // Chưa có ảnh: hiện chữ viết tắt. Thay ảnh thật trong src/lib/profile.ts (avatar)
              <div
                role="img"
                aria-label={`Ảnh đại diện ${siteConfig.name} (chữ viết tắt)`}
                className="flex h-full w-full items-center justify-center font-mono text-4xl font-bold text-primary"
              >
                {profile.initials}
              </div>
            )}
          </div>
          <dl className="flex flex-col divide-y divide-border rounded-xl border border-border bg-card sm:max-w-xs">
            {profile.highlights.map((h) => (
              <div key={h.label} className="flex items-baseline justify-between gap-4 px-4 py-3">
                <dt className="text-sm text-muted-foreground">{h.label}</dt>
                <dd className="text-right font-semibold">{h.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col gap-10">
          <div data-reveal className="flex flex-col gap-4 text-lg leading-relaxed">
            <p>{profile.bio}</p>
            {profile.journey.map((p, i) => (
              <p key={i} className="text-muted-foreground">
                <Fill text={p} />
              </p>
            ))}
          </div>

          <div data-reveal className="flex flex-col gap-4">
            <h3 className="text-xl font-semibold">Thế mạnh</h3>
            <ul className="grid gap-4 sm:grid-cols-3">
              {profile.strengths.map((s) => (
                <li key={s.title} className="rounded-xl border border-border bg-card p-4">
                  <p className="font-medium">{s.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    <Fill text={s.text} />
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal className="flex flex-col gap-3">
            <h3 className="text-xl font-semibold">Đang quan tâm</h3>
            <ul className="flex flex-wrap gap-2">
              {profile.interests.map((i) => (
                <li key={i} className="rounded-full border border-primary/40 px-3 py-1 text-sm text-primary">
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
