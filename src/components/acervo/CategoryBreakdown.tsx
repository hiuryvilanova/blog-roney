interface BreakdownItem {
  label: string;
  count: number;
}

interface CategoryBreakdownProps {
  title: string;
  items: BreakdownItem[];
  className?: string;
}

export function CategoryBreakdown({ title, items, className = "" }: CategoryBreakdownProps) {
  const max = Math.max(...items.map((i) => i.count), 1);

  return (
    <section
      className={`rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6 ${className}`}
      aria-labelledby={`breakdown-${title.replace(/\s/g, "-")}`}
    >
      <h2
        id={`breakdown-${title.replace(/\s/g, "-")}`}
        className="font-serif text-lg font-bold text-[var(--color-primary)] sm:text-xl"
      >
        {title}
      </h2>
      <ul className="mt-5 space-y-4" role="list">
        {items.map((item) => {
          const width = Math.round((item.count / max) * 100);
          return (
            <li key={item.label}>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="min-w-0 text-[var(--color-foreground)]">{item.label}</span>
                <span className="shrink-0 font-semibold tabular-nums text-[var(--color-primary)]">
                  {item.count}
                </span>
              </div>
              <div
                className="mt-2 h-2 overflow-hidden rounded-full bg-[var(--color-surface-alt)]"
                role="presentation"
              >
                <div
                  className="h-full rounded-full bg-[var(--color-accent)]/70 transition-[width] duration-300"
                  style={{ width: `${width}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
