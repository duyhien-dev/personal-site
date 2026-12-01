"use client";

import { useActionState } from "react";
import { sendContact, type ContactState } from "@/app/actions/contact";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";

const initialState: ContactState = { ok: false, message: "" };

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContact, initialState);

  if (state.ok) {
    return <p className="rounded-lg border border-border bg-muted p-4">{state.message}</p>;
  }

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <Label htmlFor="name">Tên</Label>
        <Input id="name" name="name" required autoComplete="name" defaultValue={state.fields?.name} />
        <FieldError errors={state.errors?.name} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" required autoComplete="email" defaultValue={state.fields?.email} />
        <FieldError errors={state.errors?.email} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="message">Nội dung</Label>
        <Textarea id="message" name="message" required defaultValue={state.fields?.message} />
        <FieldError errors={state.errors?.message} />
      </div>
      {/* Bẫy spam, ẩn với người dùng */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="flex items-center gap-4">
        <Button type="submit" disabled={pending}>
          {pending ? "Đang gửi..." : "Gửi tin nhắn"}
        </Button>
        {state.message && <p aria-live="polite" className="text-sm text-red-500">{state.message}</p>}
      </div>
    </form>
  );
}

function FieldError({ errors }: { errors?: string[] }) {
  if (!errors?.length) return null;
  return <p className="text-sm text-red-500">{errors[0]}</p>;
}
