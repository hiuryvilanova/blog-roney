interface Item {
  title: string;
  description: string;
  year?: string;
  /** Lei aprovada — destaque visual em dourado institucional */
  isLei?: boolean;
}

interface InstitutionalSectionProps {
  items: Item[];
}

export function InstitutionalSection({ items }: InstitutionalSectionProps) {
  return (
    <ul className="divide-y divide-[var(--color-border)]">
      {items.map((item) => (
        <li
          key={item.title}
          className={
            item.isLei
              ? "rounded-xl border-2 border-[var(--color-accent)] bg-[var(--color-accent)]/8 p-6 first:mt-0"
              : "py-6 first:pt-0"
          }
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2
              className={
                item.isLei
                  ? "text-lg font-semibold text-[var(--color-primary-dark)]"
                  : "text-lg font-semibold text-[var(--color-foreground)]"
              }
            >
              {item.title}
            </h2>
            {item.year && (
              <span
                className={
                  item.isLei
                    ? "rounded-full bg-[var(--color-accent)] px-3 py-0.5 text-xs font-semibold text-[var(--color-primary-dark)]"
                    : "rounded-full bg-[var(--color-primary)]/10 px-3 py-0.5 text-xs font-medium text-[var(--color-primary)]"
                }
              >
                {item.year}
              </span>
            )}
          </div>
          <p className="mt-2 text-[var(--color-muted)] leading-relaxed">{item.description}</p>
        </li>
      ))}
    </ul>
  );
}
