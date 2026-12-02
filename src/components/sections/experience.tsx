import { experience, education } from "@/lib/profile";
import { Section } from "@/components/section";
import { Fill } from "@/components/fill";

// Kinh nghiệm & học vấn dạng dòng thời gian, dễ quét
export function Experience() {
  return (
    <Section id="kinh-nghiem" index="04" title="Kinh nghiệm & học vấn">
      <div className="grid gap-12 lg:grid-cols-2">
        <div data-reveal className="flex flex-col gap-6">
          <h3 className="text-xl font-semibold">Kinh nghiệm</h3>
          <ol className="relative flex flex-col gap-8 border-l border-border pl-6">
            {experience.map((job, i) => (
              <li key={i} className="relative">
                <span aria-hidden className="absolute top-1.5 -left-[29px] size-2.5 rounded-full bg-primary ring-4 ring-background" />
                <p className="font-mono text-sm text-muted-foreground">
                  <Fill text={job.period} />
                </p>
                <p className="mt-1 font-semibold">
                  <Fill text={job.role} />
                </p>
                <p className="text-muted-foreground">
                  <Fill text={job.org} />
                </p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed">
                  {job.points.map((p, j) => (
                    <li key={j}>
                      <Fill text={p} />
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>

        <div data-reveal className="flex flex-col gap-6">
          <h3 className="text-xl font-semibold">Học vấn</h3>
          <ol className="relative flex flex-col gap-8 border-l border-border pl-6">
            {education.map((e, i) => (
              <li key={i} className="relative">
                <span aria-hidden className="absolute top-1.5 -left-[29px] size-2.5 rounded-full bg-primary ring-4 ring-background" />
                <p className="font-mono text-sm text-muted-foreground">
                  <Fill text={e.period} />
                </p>
                <p className="mt-1 font-semibold">
                  <Fill text={e.degree} />
                </p>
                <p className="text-muted-foreground">
                  <Fill text={e.school} />
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
