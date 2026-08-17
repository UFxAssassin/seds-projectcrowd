import { formatCompactCurrency } from "@/lib/format";
import { demoImpactStats } from "@/lib/projects";

const stats = [
  { label: "Projects", value: demoImpactStats.projects.toString() },
  { label: "Students", value: demoImpactStats.students.toString() },
  {
    label: "Funding Raised",
    value: formatCompactCurrency(demoImpactStats.fundingRaised),
  },
  { label: "Supporters", value: demoImpactStats.supporters.toString() },
];

export function ImpactStats() {
  return (
    <section
      aria-label="Platform impact statistics"
      className="border-b border-border bg-surface"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="border-b border-border py-3 font-mono text-[10px] tracking-[0.18em] text-muted uppercase">
          Demo metrics · Placeholder values · Not live data
        </p>
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border-border px-0 py-8 lg:border-r lg:px-8 last:lg:border-r-0 [&:nth-child(2)]:lg:px-8 [&:nth-child(odd)]:border-r [&:nth-child(odd)]:pr-6 lg:[&:nth-child(odd)]:border-r"
            >
              <dt className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                {stat.label}
              </dt>
              <dd className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
