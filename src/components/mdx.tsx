import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypePrettyCode from "rehype-pretty-code";
import type { MDXComponents } from "mdx/types";
import Link from "next/link";

// Thêm component tuỳ chỉnh dùng được trong bài viết MDX ở đây
const components: MDXComponents = {
  a: ({ href = "", ...props }) =>
    href.startsWith("/") ? (
      <Link href={href} {...props} />
    ) : (
      <a href={href} target="_blank" rel="noreferrer" {...props} />
    ),
  Callout: ({ children }: { children: React.ReactNode }) => (
    <div className="my-6 rounded-lg border border-border bg-muted px-4 py-3 text-sm">{children}</div>
  ),
};

// "use cache": biên dịch MDX một lần lúc build rồi lưu lại (bắt buộc khi bật Cache Components)
export async function Mdx({ source }: { source: string }) {
  "use cache";
  return (
    <MDXRemote
      source={source}
      components={components}
      options={{
        mdxOptions: {
          remarkPlugins: [remarkGfm],
          rehypePlugins: [
            [rehypePrettyCode, { theme: { light: "github-light", dark: "github-dark" }, keepBackground: true }],
          ],
        },
      }}
    />
  );
}
