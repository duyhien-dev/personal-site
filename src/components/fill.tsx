import { Fragment } from "react";
import { TODO } from "@/lib/profile";

// Hiển thị văn bản; mọi chỗ "[CẦN BỔ SUNG]" được đánh dấu viền vàng cho dễ thấy.
export function Fill({ text }: { text: string }) {
  if (!text.includes(TODO)) return <>{text}</>;
  const parts = text.split(TODO);
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {part}
          {i < parts.length - 1 && <TodoMark />}
        </Fragment>
      ))}
    </>
  );
}

export function TodoMark({ label = TODO }: { label?: string }) {
  return (
    <span className="inline-block rounded border border-dashed border-todo bg-todo-bg px-1.5 font-mono text-[0.8em] text-todo">
      {label}
    </span>
  );
}
