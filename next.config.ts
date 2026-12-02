import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Trang cũ chuyển về các phần tương ứng trên trang chủ
  async redirects() {
    return [
      { source: "/about", destination: "/#gioi-thieu", permanent: false },
      { source: "/projects", destination: "/#du-an", permanent: false },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
