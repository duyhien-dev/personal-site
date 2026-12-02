import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  index: string; // số thứ tự hiển thị, ví dụ "01"
  title: string;
  intro?: string;
  className?: string;
  children: React.ReactNode;
};

// Khung chung cho mọi phần của trang chủ: tiêu đề kiểu "// 01 giới-thiệu" + nội dung
export function Section({ id, index, title, intro, className, children }: SectionProps) {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className={cn("scroll-mt-20 py-16 sm:py-24", className)}>
      <div data-reveal className="mb-10 flex flex-col gap-3">
        <p className="font-mono text-sm text-primary">
          <span aria-hidden>{"// "}</span>
          {index} · {id}
        </p>
        <h2 id={headingId} className="text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h2>
        {intro && <p className="max-w-2xl text-muted-foreground">{intro}</p>}
      </div>
      {children}
    </section>
  );
}
