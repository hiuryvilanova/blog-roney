import type { ReactNode } from "react";

interface ListFilterBarProps {
  children: ReactNode;
}

export function ListFilterBar({ children }: ListFilterBarProps) {
  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-sm sm:p-5">
      <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--color-accent-foreground)]">
        Filtrar acervo
      </p>
      {children}
    </div>
  );
}

export const filterInputClass =
  "mt-1 min-h-11 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-2.5 text-base text-[var(--color-foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]";

export const filterSelectClass =
  "mt-1 min-h-11 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2.5 text-base text-[var(--color-foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]";

export const filterLabelClass = "block text-sm font-medium text-[var(--color-foreground)]";

export function ListResultsCount({
  filtered,
  total,
  singular,
  plural,
}: {
  filtered: number;
  total: number;
  singular: string;
  plural: string;
}) {
  const noun = filtered === 1 ? singular : plural;
  return (
    <p className="mt-4 text-sm text-[var(--color-muted)]" aria-live="polite">
      {filtered === total
        ? `${total} ${plural} registrados`
        : `${filtered} de ${total} ${noun}`}
    </p>
  );
}
