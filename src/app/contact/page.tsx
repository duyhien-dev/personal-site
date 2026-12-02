import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = { title: "Liên hệ" };

export default function ContactPage() {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-8 pt-12">
      <header className="flex flex-col gap-3">
        <h1 className="text-3xl font-bold tracking-tight">Liên hệ</h1>
        <p className="text-muted-foreground">
          Có dự án, cơ hội hợp tác hay chỉ muốn chào hỏi? Gửi tin nhắn bên dưới hoặc email tới{" "}
          <a href={`mailto:${siteConfig.email}`} className="text-primary underline underline-offset-4">
            {siteConfig.email}
          </a>
          .
        </p>
      </header>
      <ContactForm />
    </div>
  );
}
