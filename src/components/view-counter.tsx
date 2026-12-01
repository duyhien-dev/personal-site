"use client";

import { useEffect, useState } from "react";

export function ViewCounter({ slug }: { slug: string }) {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    fetch(`/api/views/${slug}`, { method: "POST" })
      .then((r) => r.json())
      .then((d: { count: number | null }) => setCount(d.count))
      .catch(() => {});
  }, [slug]);

  if (count === null) return null;
  return <span>· {count.toLocaleString("vi-VN")} lượt xem</span>;
}
