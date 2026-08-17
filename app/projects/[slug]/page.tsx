import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { FundingProgress } from "@/components/FundingProgress";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/Button";
import {
  formatCurrency,
  getFundingPercentage,
} from "@/lib/format";
import {
  getAllProjectSlugs,
  getProjectBySlug,
} from "@/lib/projects";
import type { MilestoneStatus } from "@/lib/types";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.name,
    description: project.shortDescription,
  };
}

const milestoneStatusLabel: Record<MilestoneStatus, string> = {
  completed: "Complete",
  "in-progress": "In progress",
  upcoming: "Upcoming",
};

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const percentage = getFundingPercentage(
    project.amountRaised,
    project.fundingGoal,
  );

  const breakdownTotal = project.fundingBreakdown.reduce(
    (sum, item) => sum + item.amount,
    0,
  );

  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden border-b border-border">
          <div className="hero-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden />
          <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
            <Link
              href="/projects"
              className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase transition-colors hover:text-accent"
            >
              ← All projects
            </Link>

            <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-accent uppercase">
                    {project.category}
                  </span>
                  <span className="border border-border px-2 py-1 font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
                    {project.status}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.12em] text-muted/70 uppercase">
                    Demo content
                  </span>
                </div>
                <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground lg:text-5xl">
                  {project.name}
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
                  {project.description}
                </p>
              </div>

              <aside className="border border-border bg-surface p-6 lg:p-8">
                <FundingProgress
                  raised={project.amountRaised}
                  goal={project.fundingGoal}
                  percentage={percentage}
                  supporterCount={project.supporterCount}
                />
                <Button className="mt-6 w-full" disabled aria-disabled="true">
                  Support Project (Coming Soon)
                </Button>
                <p className="mt-3 text-xs leading-relaxed text-muted/80">
                  Funding functionality is under development. This CTA is a
                  placeholder.
                </p>
              </aside>
            </div>
          </div>
        </section>

        <section className="border-b border-border py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <SectionHeading title="Overview" />
            <div className="mt-10 grid gap-px border border-border bg-border lg:grid-cols-3">
              <OverviewBlock
                label="Mission Objective"
                content={project.missionObjective}
              />
              <OverviewBlock
                label="What We're Building"
                content={project.whatWeAreBuilding}
              />
              <OverviewBlock
                label="Why It Matters"
                content={project.whyItMatters}
              />
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-surface py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <SectionHeading title="Funding" />
            <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
              <div className="border border-border bg-background p-6">
                <dl className="space-y-6">
                  <FundingStat label="Goal" value={formatCurrency(project.fundingGoal)} />
                  <FundingStat
                    label="Raised"
                    value={formatCurrency(project.amountRaised)}
                  />
                  <FundingStat label="Funded" value={`${percentage}%`} />
                  <FundingStat
                    label="Supporters"
                    value={project.supporterCount.toString()}
                  />
                </dl>
              </div>

              <div className="border border-border bg-background p-6">
                <h3 className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                  Funding breakdown · Demo
                </h3>
                <ul className="mt-6 space-y-4">
                  {project.fundingBreakdown.map((item) => {
                    const itemPercentage =
                      breakdownTotal > 0
                        ? Math.round((item.amount / breakdownTotal) * 100)
                        : 0;

                    return (
                      <li key={item.label}>
                        <div className="flex items-center justify-between gap-4 text-sm">
                          <span className="text-foreground">{item.label}</span>
                          <span className="font-mono text-xs text-muted">
                            {formatCurrency(item.amount)} · {itemPercentage}%
                          </span>
                        </div>
                        <div className="mt-2 h-1 bg-border">
                          <div
                            className="h-full bg-accent/70"
                            style={{ width: `${itemPercentage}%` }}
                          />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-border py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <SectionHeading title="Milestones" />
            <ol className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {project.milestones.map((milestone) => (
                <li
                  key={milestone.name}
                  className="border border-border bg-surface p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-sm tracking-[0.14em] text-foreground uppercase">
                      {milestone.name}
                    </p>
                    <span
                      className={`font-mono text-[10px] tracking-[0.12em] uppercase ${
                        milestone.status === "completed"
                          ? "text-accent"
                          : milestone.status === "in-progress"
                            ? "text-foreground"
                            : "text-muted"
                      }`}
                    >
                      {milestoneStatusLabel[milestone.status]}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {milestone.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-b border-border bg-surface py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <SectionHeading title="Team" />
            <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_320px]">
              <ul className="grid gap-4 sm:grid-cols-2">
                {project.team.map((member) => (
                  <li
                    key={`${member.name}-${member.role}`}
                    className="border border-border bg-background p-5"
                  >
                    <p className="font-medium text-foreground">{member.name}</p>
                    <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                      {member.role}
                    </p>
                  </li>
                ))}
              </ul>
              <aside className="border border-border bg-background p-5">
                <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                  Mentor
                </p>
                <p className="mt-3 text-sm leading-relaxed text-foreground">
                  {project.mentor}
                </p>
              </aside>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <SectionHeading title="Updates" />
            <ul className="mt-10 space-y-4">
              {project.updates.map((update) => (
                <li
                  key={`${update.date}-${update.title}`}
                  className="border border-border bg-surface p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-lg font-medium text-foreground">
                      {update.title}
                    </h3>
                    <time
                      dateTime={update.date}
                      className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase"
                    >
                      {update.date}
                    </time>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {update.content}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function SectionHeading({ title }: { title: string }) {
  return (
    <div>
      <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
        Project Detail
      </p>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground lg:text-3xl">
        {title}
      </h2>
    </div>
  );
}

function OverviewBlock({ label, content }: { label: string; content: string }) {
  return (
    <article className="bg-background p-6 lg:p-8">
      <h3 className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
        {label}
      </h3>
      <p className="mt-4 text-sm leading-relaxed text-muted">{content}</p>
    </article>
  );
}

function FundingStat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
        {label}
      </dt>
      <dd className="mt-2 text-xl font-semibold text-foreground">{value}</dd>
    </div>
  );
}
