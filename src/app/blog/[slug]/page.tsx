import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPost } from "@/lib/posts";
import { formatDate } from "@/lib/utils";
import { Mdx } from "@/components/mdx";
import { Badge } from "@/components/ui/badge";
import { ViewCounter } from "@/components/view-counter";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    openGraph: { type: "article", title: post.title, description: post.description, publishedTime: post.date },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-8 pt-12">
      <header className="flex flex-col gap-4">
        <Link href="/blog" className="text-sm text-muted-foreground hover:text-foreground">
          ← Tất cả bài viết
        </Link>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{post.title}</h1>
        <div className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>· {post.readingMinutes} phút đọc</span>
          <ViewCounter slug={post.slug} />
        </div>
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
          </div>
        )}
      </header>
      <div className="prose-post">
        <Mdx source={post.content} />
      </div>
    </article>
  );
}
