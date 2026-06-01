export interface AcervoStat {
  value: string | number;
  label: string;
  highlight?: boolean;
}

interface StatGridProps {
  stats: AcervoStat[];
  className?: string;
  /** Uma coluna — barra lateral em telas grandes */
  compact?: boolean;
}

const layoutByCount: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 min-[480px]:grid-cols-3",
  4: "grid-cols-1 min-[400px]:grid-cols-2 lg:grid-cols-4",
};

export function StatGrid({ stats, className = "", compact = false }: StatGridProps) {
  const layout = compact
    ? "grid-cols-1"
    : layoutByCount[Math.min(stats.length, 4)] ?? "grid-cols-1 min-[400px]:grid-cols-2";

  return (
    <div className={`grid gap-3 sm:gap-4 ${layout} ${className}`}>
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={
            stat.highlight
              ? "rounded-xl border border-[var(--color-accent)]/35 bg-[var(--color-accent-muted)] p-4 text-center sm:p-5"
              : "rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-center shadow-sm sm:p-5"
          }
        >
          <p
            className={`font-serif font-bold text-[var(--color-primary)] ${compact ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl"}`}
          >
            {stat.value}
          </p>
          <p className="mt-1 text-sm leading-snug text-[var(--color-muted)]">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
