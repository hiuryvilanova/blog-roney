export interface AcervoHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  highlight?: string;
}

export function AcervoHero({ eyebrow, title, description, highlight }: AcervoHeroProps) {
  return (
    <header className="page-hero">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <div className={highlight ? "lg:grid lg:grid-cols-2 lg:gap-10 lg:items-start" : ""}>
          <div>
            <p className="page-hero__eyebrow">{eyebrow}</p>
            <h1 className="mt-2 font-serif text-2xl font-bold leading-tight text-[var(--color-primary)] sm:text-3xl lg:text-4xl">
              {title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
              {description}
            </p>
          </div>
          {highlight && (
            <p className="page-hero__highlight mt-4 lg:mt-8">{highlight}</p>
          )}
        </div>
      </div>
    </header>
  );
}
