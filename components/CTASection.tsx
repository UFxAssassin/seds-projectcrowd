import { Button } from "./ui/Button";

interface CTASectionProps {
  className?: string;
}

export function CTASection({ className = "" }: CTASectionProps) {
  return (
    <section
      aria-labelledby="cta-heading"
      className={`border-b border-border bg-background py-24 lg:py-32 ${className}`}
    >
      <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
        <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
          Join the mission
        </p>
        <h2
          id="cta-heading"
          className="mx-auto mt-6 max-w-3xl text-3xl leading-tight font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
        >
          HELP TURN A STUDENT PROJECT
          <br />
          INTO A MISSION.
        </h2>
        <div className="mt-10">
          <Button href="/projects" size="lg">
            Explore Projects
          </Button>
        </div>
      </div>
    </section>
  );
}
