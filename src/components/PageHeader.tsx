interface PageHeaderProps {
  title: string;
  description?: string;
}

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <header className="page-hero">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 md:py-12 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <h1 className="font-serif text-2xl font-bold text-[var(--color-primary)] sm:text-3xl md:text-4xl">
              {title}
            </h1>
            {description && (
              <p className="mt-3 text-base leading-relaxed text-[var(--color-muted)] sm:mt-4 sm:text-lg">
                {description}
              </p>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
