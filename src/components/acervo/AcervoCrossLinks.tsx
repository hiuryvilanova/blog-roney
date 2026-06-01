import Link from "next/link";
import { acervoNavLinks } from "@/lib/acervo-nav";

interface AcervoCrossLinksProps {
  current: string;
  className?: string;
}

export function AcervoCrossLinks({ current, className = "" }: AcervoCrossLinksProps) {
  const links = acervoNavLinks.filter((l) => l.href !== current);

  return (
    <nav
      className={`rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-6 sm:p-8 ${className}`}
      aria-labelledby="acervo-nav-heading"
    >
      <h2
        id="acervo-nav-heading"
        className="font-serif text-xl font-bold text-[var(--color-primary)]"
      >
        Explore o acervo legislativo e de gestão
      </h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="flex h-full flex-col rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-4 transition hover:border-[var(--color-accent)] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
            >
              <span className="font-semibold text-[var(--color-primary)]">{link.label}</span>
              <span className="mt-1 text-sm text-[var(--color-muted)]">{link.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
