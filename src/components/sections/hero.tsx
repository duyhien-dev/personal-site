import Link from "next/link";
import { ArrowDown, Mail } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { profile } from "@/lib/profile";
import { buttonVariants } from "@/components/ui/button";
import { SocialLinks } from "@/components/social-links";

// Phần mở đầu: tên, vai trò, câu giới thiệu, nút hành động
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div aria-hidden className="bg-grid absolute inset-x-[-50vw] top-[-4rem] -z-10 h-[34rem]" />

      <div className="grid items-center gap-12 lg:grid-cols-[3fr_2fr]">
        <div className="flex flex-col gap-6">
          <p data-reveal className="font-mono text-sm text-muted-foreground">
            <span className="text-primary">$</span> whoami
            <span aria-hidden className="caret" />
          </p>

          <h1 id="hero-title" data-reveal className="text-4xl font-bold tracking-tight text-balance sm:text-6xl">
            {siteConfig.name}
          </h1>

          <p data-reveal className="text-lg font-medium text-primary sm:text-xl">
            {siteConfig.role}
          </p>

          <p data-reveal className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
            {profile.tagline}
          </p>

          <div data-reveal className="flex flex-wrap items-center gap-3 pt-2">
            <Link href="/#du-an" className={buttonVariants({ size: "lg" })}>
              Xem dự án <ArrowDown aria-hidden />
            </Link>
            <Link href="/#lien-he" className={buttonVariants({ size: "lg", variant: "outline" })}>
              <Mail aria-hidden /> Liên hệ
            </Link>
            <SocialLinks className="ml-1" />
          </div>
        </div>

        {/* Thẻ "code" nhỏ tóm tắt thông tin: chi tiết kỹ thuật tinh tế, vẫn là chữ thật đọc được */}
        <div data-reveal className="rounded-2xl border border-border bg-card/80 shadow-sm backdrop-blur">
          <div className="flex items-center gap-1.5 border-b border-border px-4 py-3" aria-hidden>
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
            <span className="ml-3 font-mono text-xs text-muted-foreground">profile.ts</span>
          </div>
          <dl className="flex flex-col gap-3 p-5 font-mono text-sm">
            <div className="flex flex-wrap gap-x-2">
              <dt className="text-muted-foreground">focus:</dt>
              <dd>{profile.focus.join(" · ")}</dd>
            </div>
            {profile.highlights.map((h) => (
              <div key={h.label} className="flex flex-wrap gap-x-2">
                <dt className="text-muted-foreground">{h.label.toLowerCase()}:</dt>
                <dd className="text-primary">{h.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
