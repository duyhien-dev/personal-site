import { projects } from "@/lib/projects";
import { Section } from "@/components/section";
import { ProjectCard } from "@/components/project-card";

export function Projects() {
  return (
    <Section id="du-an" index="03" title="Dự án" intro="Mỗi dự án: vấn đề cần giải quyết, cách tôi giải quyết và công nghệ đã dùng.">
      <div className="flex flex-col gap-6">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </Section>
  );
}
