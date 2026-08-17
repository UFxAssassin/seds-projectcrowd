import { getFeaturedProjects } from "@/lib/projects";
import { ProjectGrid } from "./ProjectGrid";

export function FeaturedProjects() {
  const featuredProjects = getFeaturedProjects();

  return (
    <section
      id="projects"
      aria-labelledby="featured-projects-heading"
      className="border-b border-border bg-background py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
            Featured
          </p>
          <h2
            id="featured-projects-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-foreground lg:text-4xl"
          >
            Projects in Motion
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted lg:text-base">
            Support the teams turning engineering concepts into working
            systems.
          </p>
        </div>

        <div className="mt-12">
          <ProjectGrid projects={featuredProjects} />
        </div>
      </div>
    </section>
  );
}
