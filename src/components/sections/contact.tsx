import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { Section } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import { getContactChannels } from "@/components/social-links";
import { TodoMark } from "@/components/fill";

export function Contact() {
  const channels = getContactChannels().filter((c) => c.href || !c.optional);
  return (
    <Section id="lien-he" index="05" title="Liên hệ" className="pb-24 sm:pb-32">
      <div data-reveal className="grid gap-10 rounded-3xl border border-border bg-card p-8 sm:p-12 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <p className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
            Bạn có dự án, cơ hội hợp tác hay câu hỏi về công nghệ? Hãy nhắn cho tôi.
          </p>
          <p className="text-muted-foreground">
            Tôi làm việc tại {siteConfig.location} ({siteConfig.timezone}).
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${siteConfig.email}`} className={buttonVariants({ size: "lg" })}>
              <Mail aria-hidden /> Gửi email
            </a>
            <Link href="/contact" className={buttonVariants({ size: "lg", variant: "outline" })}>
              Gửi tin nhắn trên web <ArrowRight aria-hidden />
            </Link>
          </div>
        </div>

        <ul className="flex flex-col divide-y divide-border self-center">
          {channels.map(({ label, value, href, Icon }) => (
            <li key={label} className="flex items-center gap-4 py-4">
              <Icon className="size-5 shrink-0 text-primary" aria-hidden />
              <span className="w-20 shrink-0 text-sm text-muted-foreground">{label}</span>
              {href ? (
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="min-w-0 truncate font-medium hover:text-primary hover:underline"
                >
                  {value}
                </a>
              ) : (
                <TodoMark />
              )}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
