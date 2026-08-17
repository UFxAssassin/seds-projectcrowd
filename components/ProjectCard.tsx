import {
  formatCurrency,
  getFundingPercentage,
} from "@/lib/format";
import type { Project } from "@/lib/types";
import { Button } from "./ui/Button";
import { FundingProgress } from "./FundingProgress";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const percentage = getFundingPercentage(
    project.amountRaised,
    project.fundingGoal,
  );

  return (
    <article className="group flex h-full flex-col border border-border bg-surface transition-colors hover:border-accent/40">
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] text-accent uppercase">
              {project.category}
            </p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
              {project.name}
            </h3>
          </div>
          <span className="shrink-0 border border-border px-2 py-1 font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
            {project.status}
          </span>
        </div>

        <p className="mb-6 flex-1 text-sm leading-relaxed text-muted">
          {project.shortDescription}
        </p>

        <FundingProgress
          raised={project.amountRaised}
          goal={project.fundingGoal}
          percentage={percentage}
          compact
        />

        <div className="mt-4 flex items-center justify-between font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
          <span>Goal {formatCurrency(project.fundingGoal)}</span>
          <span>{percentage}% funded</span>
        </div>
      </div>

      <div className="border-t border-border p-4">
        <Button
          href={`/projects/${project.slug}`}
          variant="secondary"
          size="sm"
          className="w-full"
        >
          View Project
        </Button>
      </div>
    </article>
  );
}
