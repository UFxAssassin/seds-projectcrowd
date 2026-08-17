import { Button } from "./ui/Button";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border"
    >
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden />
      <div className="hero-orbit pointer-events-none absolute inset-0" aria-hidden />
      <div className="hero-scanline pointer-events-none absolute inset-0" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
        <div className="max-w-4xl">
          <p className="mb-6 font-mono text-[11px] tracking-[0.24em] text-accent uppercase">
            Fund the next generation of space technology.
          </p>
          <h1
            id="hero-heading"
            className="text-4xl leading-[1.05] font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            IDEAS ARE EVERYWHERE.
            <br />
            <span className="text-muted">BUILDING THEM TAKES SUPPORT.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted lg:text-lg">
            ProjectCrowd connects the SEDS BITS Hyderabad community with the
            people and organizations who believe student-built space technology
            should leave the drawing board.
          </p>
          <p className="mt-3 font-mono text-xs tracking-[0.14em] text-muted/80">
            Where student ideas become real engineering.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button href="/projects" size="lg">
              Explore Projects
            </Button>
            <Button href="/projects" variant="secondary" size="lg">
              Submit a Project
            </Button>
          </div>
        </div>

        <div className="mt-16 grid max-w-xl grid-cols-3 gap-px border border-border bg-border font-mono text-[10px] tracking-[0.12em] text-muted uppercase sm:text-[11px]">
          {[
            ["SYS", "ONLINE"],
            ["RANGE", "SECURE"],
            ["MISSION", "READY"],
          ].map(([label, value]) => (
            <div key={label} className="bg-surface px-4 py-3">
              <span className="block text-accent">{label}</span>
              <span className="mt-1 block text-foreground">{value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
