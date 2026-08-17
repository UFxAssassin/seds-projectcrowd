import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Discover SEDS student engineering projects seeking support across aerospace, propulsion, robotics, and space systems.",
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="border-b border-border bg-surface">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
            <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
              Project Discovery
            </p>
            <h1 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-foreground lg:text-4xl">
              Explore student-built aerospace and engineering projects.
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted lg:text-base">
              Browse active initiatives from SEDS BITS Hyderabad teams. All
              listings and funding figures on this page are demo placeholder
              content.
            </p>
          </div>
        </section>

        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <ProjectsExplorer />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
