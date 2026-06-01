import Link from "next/link";
import { CandidatePhoto } from "@/components/CandidatePhoto";
import { biography } from "@/lib/biography";

export function SobreHero() {
  const { hero } = biography;

  return (
    <header className="page-hero">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_minmax(260px,32%)] lg:gap-12 xl:gap-14">
          <div className="min-w-0">
            <p className="page-hero__eyebrow">{hero.eyebrow}</p>
            <h1 className="mt-2 font-serif text-3xl font-bold leading-tight text-[var(--color-primary)] sm:text-4xl lg:text-[2.75rem]">
              {hero.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
              {hero.lead}
            </p>
            <p className="page-hero__highlight mt-4">{hero.summary}</p>

            <ul
              className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
              aria-label="Marcos da trajetória"
            >
              {hero.highlights.map((item) => (
                <li key={item.label}>
                  <a
                    href={`#${item.anchor}`}
                    className="group flex h-full flex-col rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-4 shadow-sm transition hover:border-[var(--color-accent)]/60 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                  >
                    <span className="text-xs font-medium text-[var(--color-accent-foreground)]">
                      {item.period}
                    </span>
                    <span className="mt-1 font-serif text-base font-bold leading-snug text-[var(--color-primary)] group-hover:underline sm:text-lg">
                      {item.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <nav className="mt-8 flex flex-wrap gap-2 sm:gap-3" aria-label="Atalhos na página">
              {hero.jumpLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="inline-flex min-h-10 items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm font-medium text-[var(--color-primary)] transition hover:border-[var(--color-accent)]/50 hover:bg-[var(--color-accent-muted)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                >
                  {link.label}
                </a>
              ))}
              <Link
                href="/obras"
                className="inline-flex min-h-10 items-center rounded-lg border border-[var(--color-accent)]/40 bg-[var(--color-accent-muted)] px-4 py-2 text-sm font-semibold text-[var(--color-primary)] transition hover:bg-[var(--color-accent-subtle)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
              >
                Ver obras
              </Link>
            </nav>
          </div>

          <figure className="relative mx-auto w-full max-w-xs lg:mx-0 lg:max-w-none">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-md">
              <CandidatePhoto photo="perfil" fill priority sizes="(max-width: 1024px) 60vw, 320px" />
            </div>
            <figcaption className="mt-3 text-center text-xs text-[var(--color-muted)] lg:text-left">
              Rôney Nemer, serviço público no DF desde 1991
            </figcaption>
          </figure>
        </div>
      </div>
    </header>
  );
}
