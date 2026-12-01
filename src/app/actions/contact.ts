"use server";

import { z } from "zod";
import { Resend } from "resend";
import { db, schema } from "@/db";

const ContactSchema = z.object({
  name: z.string().trim().min(2, "Tên cần ít nhất 2 ký tự").max(100),
  email: z.email("Email không hợp lệ"),
  message: z.string().trim().min(10, "Nội dung cần ít nhất 10 ký tự").max(5000),
  // Trường ẩn chống spam: người thật sẽ để trống
  website: z.string().max(0).optional(),
});

export type ContactState = {
  ok: boolean;
  message: string;
  errors?: Partial<Record<"name" | "email" | "message", string[]>>;
  // Giữ lại dữ liệu đã nhập để form không bị xoá trắng khi có lỗi
  fields?: { name: string; email: string; message: string };
};

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const fields = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    message: String(formData.get("message") ?? ""),
  };
  const parsed = ContactSchema.safeParse({ ...fields, website: String(formData.get("website") ?? "") });

  if (!parsed.success) {
    return {
      ok: false,
      message: "Vui lòng kiểm tra lại thông tin.",
      errors: z.flattenError(parsed.error).fieldErrors,
      fields,
    };
  }

  const { name, email, message } = parsed.data;

  try {
    // 1. Lưu vào database (nếu đã cấu hình DATABASE_URL)
    if (db) {
      await db.insert(schema.contactMessages).values({ name, email, message });
    }

    // 2. Gửi email báo cho bạn (nếu đã cấu hình RESEND_API_KEY)
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;
    if (apiKey && to) {
      const resend = new Resend(apiKey);
      const { error } = await resend.emails.send({
        from: process.env.CONTACT_FROM_EMAIL ?? "Website <onboarding@resend.dev>",
        to,
        replyTo: email,
        subject: `Liên hệ mới từ ${name}`,
        text: `Từ: ${name} <${email}>\n\n${message}`,
      });
      if (error) throw new Error(error.message);
    }

    if (!db && !apiKey) {
      console.warn("[contact] Chưa cấu hình DATABASE_URL hoặc RESEND_API_KEY, tin nhắn không được lưu:", {
        name,
        email,
      });
    }

    return { ok: true, message: "Cảm ơn bạn! Tôi sẽ phản hồi sớm." };
  } catch (err) {
    console.error("[contact]", err);
    return { ok: false, message: "Có lỗi xảy ra, vui lòng thử lại sau.", fields };
  }
}
