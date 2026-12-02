import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";
import { PostList } from "@/components/post-list";

export const metadata: Metadata = { title: "Blog" };

export default function BlogPage() {
  const posts = getAllPosts();
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 pt-12">
      <header className="flex flex-col gap-3">
        <h1 className="text-3xl font-bold tracking-tight">Blog</h1>
        <p className="text-muted-foreground">Ghi chép kỹ thuật, hướng dẫn và suy nghĩ về nghề.</p>
      </header>
      <PostList posts={posts} />
    </div>
  );
}
