import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import { formatDate } from "@/lib/utils";

export function PostList({ posts }: { posts: PostMeta[] }) {
  if (posts.length === 0) return <p className="text-muted-foreground">Chưa có bài viết nào.</p>;
  return (
    <ul className="divide-y divide-border">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`} className="group block py-5">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <h3 className="font-medium group-hover:text-primary">{post.title}</h3>
              <time className="shrink-0 text-sm text-muted-foreground" dateTime={post.date}>
                {formatDate(post.date)}
              </time>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{post.description}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
