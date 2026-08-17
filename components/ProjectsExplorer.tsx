"use client";

import { useMemo, useState } from "react";
import { projectCategories, projects } from "@/lib/projects";
import type { ProjectCategory, ProjectSortOption, ProjectStatus } from "@/lib/types";
import { ProjectGrid } from "./ProjectGrid";

const statusFilters: Array<ProjectStatus | "All"> = [
  "All",
  "Concept",
  "Design",
  "Simulation",
  "Prototype",
  "Testing",
  "Demonstration",
  "Active",
  "Fundraising",
];

const sortOptions: { value: ProjectSortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "most-funded", label: "Most funded" },
  { value: "least-funded", label: "Least funded" },
  { value: "name", label: "Name (A–Z)" },
  { value: "newest", label: "Recently updated" },
];

export function ProjectsExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ProjectCategory | "All">("All");
  const [status, setStatus] = useState<ProjectStatus | "All">("All");
  const [sort, setSort] = useState<ProjectSortOption>("featured");

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    let result = projects.filter((project) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        project.name.toLowerCase().includes(normalizedQuery) ||
        project.shortDescription.toLowerCase().includes(normalizedQuery) ||
        project.category.toLowerCase().includes(normalizedQuery);

      const matchesCategory =
        category === "All" || project.category === category;

      const matchesStatus = status === "All" || project.status === status;

      return matchesQuery && matchesCategory && matchesStatus;
    });

    result = [...result].sort((a, b) => {
      switch (sort) {
        case "most-funded":
          return b.amountRaised - a.amountRaised;
        case "least-funded":
          return a.amountRaised - b.amountRaised;
        case "name":
          return a.name.localeCompare(b.name);
        case "newest":
          return b.updates[0]?.date.localeCompare(a.updates[0]?.date ?? "") ?? 0;
        case "featured":
        default:
          return Number(b.featured) - Number(a.featured);
      }
    });

    return result;
  }, [query, category, status, sort]);

  return (
    <div className="space-y-8">
      <div className="grid gap-4 border border-border bg-surface p-4 lg:grid-cols-[1fr_auto] lg:items-end lg:p-6">
        <div>
          <label
            htmlFor="project-search"
            className="block font-mono text-[10px] tracking-[0.16em] text-muted uppercase"
          >
            Search projects
          </label>
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name, category, or description"
            className="mt-2 w-full border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <div>
            <label
              htmlFor="project-sort"
              className="block font-mono text-[10px] tracking-[0.16em] text-muted uppercase"
            >
              Sort by
            </label>
            <select
              id="project-sort"
              value={sort}
              onChange={(event) =>
                setSort(event.target.value as ProjectSortOption)
              }
              className="mt-2 w-full border border-border bg-background px-4 py-3 text-sm text-foreground focus:border-accent focus:outline-none"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside className="space-y-8 border border-border bg-surface p-4 lg:p-6">
          <div>
            <h2 className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
              Category
            </h2>
            <ul className="mt-3 space-y-2">
              <li>
                <FilterButton
                  active={category === "All"}
                  onClick={() => setCategory("All")}
                  label="All categories"
                />
              </li>
              {projectCategories.map((item) => (
                <li key={item}>
                  <FilterButton
                    active={category === item}
                    onClick={() => setCategory(item)}
                    label={item}
                  />
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
              Status
            </h2>
            <ul className="mt-3 space-y-2">
              {statusFilters.map((item) => (
                <li key={item}>
                  <FilterButton
                    active={status === item}
                    onClick={() => setStatus(item)}
                    label={item}
                  />
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div>
          <p className="mb-4 font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
            {filteredProjects.length} project
            {filteredProjects.length === 1 ? "" : "s"} · Demo data
          </p>
          <ProjectGrid projects={filteredProjects} />
        </div>
      </div>
    </div>
  );
}

function FilterButton({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`w-full border px-3 py-2 text-left font-mono text-[10px] tracking-[0.12em] uppercase transition-colors ${
        active
          ? "border-accent bg-accent/10 text-accent"
          : "border-transparent text-muted hover:border-border hover:text-foreground"
      }`}
    >
      {label}
    </button>
  );
}
