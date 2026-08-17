const features = [
  {
    title: "Support Student Engineering",
    description:
      "Help students turn technical ideas into physical systems.",
  },
  {
    title: "Make Research Tangible",
    description:
      "Give promising projects the resources needed to move beyond simulation.",
  },
  {
    title: "Transparent Progress",
    description:
      "Track milestones, budgets and project updates.",
  },
  {
    title: "Build the Next Generation",
    description:
      "Support students developing practical aerospace and engineering skills.",
  },
];

export function FeatureSection() {
  return (
    <section
      id="about"
      aria-labelledby="features-heading"
      className="border-b border-border bg-surface py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
            Why ProjectCrowd
          </p>
          <h2
            id="features-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-foreground lg:text-4xl"
          >
            Engineering support, structured for impact.
          </h2>
        </div>

        <div className="mt-12 grid gap-px border border-border bg-border md:grid-cols-2">
          {features.map((feature, index) => (
            <article
              key={feature.title}
              className="bg-background p-8 lg:p-10"
            >
              <p className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
