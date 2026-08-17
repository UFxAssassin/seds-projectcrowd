import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/Button";

export default function ProjectNotFound() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 items-center">
        <section className="mx-auto w-full max-w-7xl px-6 py-24 lg:px-8">
          <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
            404 · Project not found
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground lg:text-4xl">
            This project is not in the demo catalog.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
            The slug you requested does not match any placeholder project in the
            current frontend build. Return to the project directory to explore
            available entries.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/projects">Explore Projects</Button>
            <Link
              href="/"
              className="inline-flex items-center font-mono text-[11px] tracking-[0.14em] text-muted uppercase transition-colors hover:text-accent"
            >
              Back to home
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
