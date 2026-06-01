interface PaginationNavProps {
  currentPage: number;
  totalPages: number;
  onPrevious: () => void;
  onNext: () => void;
  label?: string;
}

export function PaginationNav({
  currentPage,
  totalPages,
  onPrevious,
  onNext,
  label = "Paginação",
}: PaginationNavProps) {
  if (totalPages <= 1) return null;

  return (
    <nav
      className="mt-8 flex flex-col gap-3 border-t border-[var(--color-border)] pt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
      aria-label={label}
    >
      <button
        type="button"
        disabled={currentPage <= 1}
        onClick={onPrevious}
        className="min-h-11 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-sm font-semibold transition hover:border-[var(--color-accent)] hover:bg-[var(--color-accent-muted)] disabled:opacity-40 sm:w-auto"
      >
        Anterior
      </button>
      <span className="order-first text-center text-sm text-[var(--color-muted)] sm:order-none">
        Página {currentPage} de {totalPages}
      </span>
      <button
        type="button"
        disabled={currentPage >= totalPages}
        onClick={onNext}
        className="min-h-11 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-sm font-semibold transition hover:border-[var(--color-accent)] hover:bg-[var(--color-accent-muted)] disabled:opacity-40 sm:w-auto"
      >
        Próxima
      </button>
    </nav>
  );
}
