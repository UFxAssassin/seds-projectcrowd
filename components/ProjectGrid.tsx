import type { Project } from "@/lib/types";
import { ProjectCard } from "./ProjectCard";

interface ProjectGridProps {
  projects: Project[];
}

export function ProjectGrid({ projects }: ProjectGridProps) {
  if (projects.length === 0) {
    return (
      <div className="border border-dashed border-border bg-surface px-6 py-16 text-center">
        <p className="font-mono text-sm tracking-[0.14em] text-muted uppercase">
          No projects match your filters
        </p>
        <p className="mt-2 text-sm text-muted">
          Adjust search or filter criteria to explore available projects.
        </p>
      </div>
    );
  }

  return (
    <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {projects.map((project) => (
        <li key={project.slug}>
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  );
}
