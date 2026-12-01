import "server-only";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

// Nếu chưa cấu hình DATABASE_URL, db = null và các tính năng dùng DB sẽ tự tắt.
const url = process.env.DATABASE_URL;

export const db = url
  ? drizzle(postgres(url, { prepare: false, max: 1 }), { schema })
  : null;

export { schema };
