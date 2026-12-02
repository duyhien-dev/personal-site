import { siteConfig } from "@/lib/site";
import { SocialLinks } from "@/components/social-links";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:px-8">
        <p>
          © {siteConfig.name} · <span className="font-mono">Next.js + Vercel</span>
        </p>
        <div className="flex items-center gap-3">
          <SocialLinks />
          <a href="#top" className="rounded-md px-2 py-1 hover:text-foreground">
            Lên đầu trang ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
