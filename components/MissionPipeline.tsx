const stages = [
  "Concept",
  "Design",
  "Simulation",
  "Prototype",
  "Test",
  "Demonstration",
];

export function MissionPipeline() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="pipeline-heading"
      className="border-b border-border bg-background py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
              Engineering Lifecycle
            </p>
            <h2
              id="pipeline-heading"
              className="mt-4 text-3xl font-semibold tracking-tight text-foreground lg:text-4xl"
            >
              Mission Pipeline
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted lg:text-base">
              ProjectCrowd allows supporters to follow projects through their
              engineering lifecycle — from initial concept to field
              demonstration — with transparent milestones and structured
              progress reporting.
            </p>
          </div>

          <div className="relative border border-border bg-surface p-6 lg:p-8">
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              aria-hidden
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(91,143,212,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(91,143,212,0.08) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />
            <ol className="relative space-y-0">
              {stages.map((stage, index) => (
                <li key={stage} className="relative flex gap-4 pb-8 last:pb-0">
                  {index < stages.length - 1 && (
                    <span
                      className="absolute top-8 left-[11px] h-[calc(100%-8px)] w-px bg-border"
                      aria-hidden
                    />
                  )}
                  <span className="relative z-10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border border-accent/50 bg-background font-mono text-[9px] text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 pt-0.5">
                    <p className="font-mono text-sm tracking-[0.18em] text-foreground uppercase">
                      {stage}
                    </p>
                    {index < stages.length - 1 && (
                      <p
                        className="mt-3 font-mono text-accent"
                        aria-hidden
                      >
                        ↓
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
