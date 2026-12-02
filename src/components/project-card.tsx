import Image from "next/image";
import { ExternalLink } from "lucide-react";
import type { Project } from "@/lib/projects";
import { Badge } from "@/components/ui/badge";
import { Fill, TodoMark } from "@/components/fill";
import { ProjectIllustration } from "@/components/project-illustration";
import { GithubIcon } from "@/components/social-links";

// Thẻ dự án: ảnh/hình minh hoạ, vấn đề, giải pháp, công nghệ, link
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      data-reveal
      className="group grid overflow-hidden rounded-2xl border border-border bg-card transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-primary/60 md:grid-cols-[2fr_3fr]"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border md:aspect-auto md:border-r md:border-b-0">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.imageAlt ?? `Ảnh chụp màn hình dự án ${project.title}`}
            fill
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <ProjectIllustration title={project.title} />
        )}
      </div>

      <div className="flex flex-col gap-5 p-6 sm:p-8">
        <header className="flex flex-col gap-2">
          <h3 className="text-2xl font-semibold tracking-tight">{project.title}</h3>
          <p className="text-muted-foreground">
            <Fill text={project.summary} />
          </p>
        </header>

        <dl className="grid gap-4 text-sm sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <dt className="font-mono text-xs uppercase tracking-wider text-primary">Vấn đề</dt>
            <dd className="leading-relaxed">
              <Fill text={project.problem} />
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="font-mono text-xs uppercase tracking-wider text-primary">Giải pháp</dt>
            <dd className="leading-relaxed">
              <Fill text={project.solution} />
            </dd>
          </div>
        </dl>

        <div className="flex flex-col gap-2">
          <h4 className="sr-only">Công nghệ sử dụng</h4>
          <ul className="flex flex-wrap gap-2" aria-label="Công nghệ sử dụng">
            {project.tech.length ? (
              project.tech.map((t) => (
                <li key={t}>
                  <Badge className="font-mono">{t}</Badge>
                </li>
              ))
            ) : (
              <li className="text-sm text-muted-foreground">
                Công nghệ: <TodoMark />
              </li>
            )}
          </ul>
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-4 pt-2 text-sm font-medium">
          {project.demo ? (
            <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-primary hover:underline">
              Xem demo <ExternalLink className="size-4" aria-hidden />
              <span className="sr-only">(mở tab mới)</span>
            </a>
          ) : (
            <span className="text-muted-foreground">
              Demo: <TodoMark />
            </span>
          )}
          {project.repo ? (
            <a href={project.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:underline">
              <GithubIcon className="size-4" /> Mã nguồn
              <span className="sr-only">(mở tab mới)</span>
            </a>
          ) : (
            <span className="text-muted-foreground">
              Mã nguồn: <TodoMark />
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
