import { ExternalLink } from "lucide-react";
import type { Project } from "@/lib/projects";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>{project.title}</CardTitle>
        <CardDescription>{project.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <Badge key={t}>{t}</Badge>
        ))}
      </CardContent>
      <CardFooter className="mt-auto gap-4 text-sm">
        {project.repo && (
          <a href={project.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
            Mã nguồn <ExternalLink className="size-3.5" />
          </a>
        )}
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
            Demo <ExternalLink className="size-3.5" />
          </a>
        )}
      </CardFooter>
    </Card>
  );
}
