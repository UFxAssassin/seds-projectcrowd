"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "./ui/Button";

const navLinks = [
  { label: "Projects", href: "/projects" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "About", href: "/#about" },
];

export function Navbar() {
  const [isCompact, setIsCompact] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsCompact(window.scrollY > 24);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        isCompact
          ? "border-border/80 bg-background/95 py-3 backdrop-blur-md"
          : "border-border/40 bg-background/80 py-5 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 lg:px-8">
        <div className="min-w-0">
          <Link
            href="/"
            className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <span className="block font-mono text-sm tracking-[0.22em] text-foreground uppercase">
              SEDS ProjectCrowd
            </span>
            <span
              className={`block font-mono text-[10px] tracking-[0.18em] text-muted uppercase transition-opacity duration-300 ${
                isCompact ? "opacity-70" : "opacity-100"
              }`}
            >
              SEDS · BITS Pilani · Hyderabad
            </span>
          </Link>
        </div>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 md:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase transition-colors hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Button
            href="/projects"
            variant="secondary"
            size="sm"
            className="hidden sm:inline-flex"
          >
            Submit a Project
          </Button>

          <button
            type="button"
            className="inline-flex border border-border px-3 py-2 font-mono text-[10px] tracking-[0.14em] text-muted uppercase transition-colors hover:border-accent hover:text-accent md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile primary"
          className="border-t border-border bg-background px-6 py-4 md:hidden"
        >
          <ul className="space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block font-mono text-[11px] tracking-[0.16em] text-muted uppercase transition-colors hover:text-accent"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/projects"
                className="block font-mono text-[11px] tracking-[0.16em] text-accent uppercase"
                onClick={() => setMobileOpen(false)}
              >
                Submit a Project
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
