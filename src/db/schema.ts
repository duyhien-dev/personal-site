import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

// Tin nhắn gửi từ form Liên hệ
export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

// Lượt xem của từng bài blog
export const pageViews = pgTable("page_views", {
  slug: text("slug").primaryKey(),
  count: integer("count").notNull().default(0),
});
