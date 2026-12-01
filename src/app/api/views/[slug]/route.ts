import { NextResponse } from "next/server";
import { sql } from "drizzle-orm";
import { db, schema } from "@/db";

// POST /api/views/:slug  -> tăng lượt xem và trả về tổng
export async function POST(_req: Request, ctx: RouteContext<"/api/views/[slug]">) {
  const { slug } = await ctx.params;
  if (!db || !/^[a-z0-9-]+$/.test(slug)) return NextResponse.json({ count: null });

  const [row] = await db
    .insert(schema.pageViews)
    .values({ slug, count: 1 })
    .onConflictDoUpdate({
      target: schema.pageViews.slug,
      set: { count: sql`${schema.pageViews.count} + 1` },
    })
    .returning({ count: schema.pageViews.count });

  return NextResponse.json({ count: row?.count ?? null });
}
