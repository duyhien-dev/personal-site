import { skillGroups } from "@/lib/profile";
import { Section } from "@/components/section";
import { Badge } from "@/components/ui/badge";
import { TodoMark } from "@/components/fill";

export function Skills() {
  return (
    <Section id="ky-nang" index="02" title="Kỹ năng" intro="Nhóm theo lĩnh vực. Không chấm điểm phần trăm, chỉ liệt kê những gì tôi thực sự sử dụng.">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g) => (
          <li
            key={g.title}
            data-reveal
            className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/60"
          >
            <h3 className="font-semibold">{g.title}</h3>
            <p className="text-sm text-muted-foreground">{g.description}</p>
            <div className="mt-auto flex flex-wrap gap-2 pt-2">
              {g.items.length ? g.items.map((s) => <Badge key={s} className="font-mono">{s}</Badge>) : <TodoMark />}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
