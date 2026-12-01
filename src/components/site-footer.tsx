import { siteConfig } from "@/lib/site";
import { SocialLinks } from "@/components/social-links";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row">
        <p>© {siteConfig.name}. Xây bằng Next.js và Tailwind CSS.</p>
        <SocialLinks />
      </div>
    </footer>
  );
}
