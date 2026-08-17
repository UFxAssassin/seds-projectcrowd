import Link from "next/link";

const footerLinks = [
  { label: "Projects", href: "/projects" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "About", href: "/#about" },
  {
    label: "SEDS",
    href: "https://seds.org",
    external: true,
  },
];

export function Footer() {
  return (
    <footer className="bg-surface py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-10 border-b border-border pb-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="font-mono text-sm tracking-[0.2em] text-foreground uppercase">
              SEDS ProjectCrowd
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              SEDS BITS Pilani, Hyderabad Campus
            </p>
            <p className="mt-6 max-w-lg text-xs leading-relaxed text-muted/80">
              Funding functionality is currently under development. Project
              listings and metrics shown on this site are demo placeholder
              content.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-2">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  {"external" in link && link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase transition-colors hover:text-accent"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="pt-8 font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
          © {new Date().getFullYear()} SEDS ProjectCrowd · Demo frontend build
        </p>
      </div>
    </footer>
  );
}
