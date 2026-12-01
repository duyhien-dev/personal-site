import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { projects } from "@/lib/projects";
import { getAllPosts } from "@/lib/posts";
import { buttonVariants } from "@/components/ui/button";
import { ProjectCard } from "@/components/project-card";
import { PostList } from "@/components/post-list";
import { SocialLinks } from "@/components/social-links";

export default function HomePage() {
  const posts = getAllPosts().slice(0, 3);
  const featured = projects.filter((p) => p.featured);

  return (
    <div className="flex flex-col gap-20">
      <section className="flex flex-col gap-6 pt-8">
        <p className="text-sm font-medium text-primary">Xin chào, tôi là</p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{siteConfig.name}</h1>
        <p className="max-w-2xl text-lg text-muted-foreground">{siteConfig.description}</p>
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/projects" className={buttonVariants()}>
            Xem dự án <ArrowRight />
          </Link>
          <Link href="/contact" className={buttonVariants({ variant: "outline" })}>
            Liên hệ
          </Link>
          <div className="ml-2">
            <SocialLinks />
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <SectionHeading title="Dự án nổi bật" href="/projects" />
        <div className="grid gap-4 sm:grid-cols-2">
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-2">
        <SectionHeading title="Bài viết mới" href="/blog" />
        <PostList posts={posts} />
      </section>
    </div>
  );
}

function SectionHeading({ title, href }: { title: string; href: string }) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      <Link href={href} className="text-sm text-muted-foreground hover:text-foreground">
        Xem tất cả →
      </Link>
    </div>
  );
}
