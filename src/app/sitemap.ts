import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { getAllPosts } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = siteConfig.nav.map((n) => ({ url: `${siteConfig.url}${n.href === "/" ? "" : n.href}` }));
  const posts = getAllPosts().map((p) => ({
    url: `${siteConfig.url}/blog/${p.slug}`,
    lastModified: p.date,
  }));
  return [...pages, ...posts];
}
