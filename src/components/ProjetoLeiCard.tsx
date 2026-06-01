import Link from "next/link";
import {
  categoriaLabels,
  formatProjetoId,
  isLeiAprovada,
  type ProjetoLei,
} from "@/lib/projetos-lei";
import { noTravessao } from "@/lib/text-format";

interface ProjetoLeiCardProps {
  item: ProjetoLei;
  /** Destaque visual (ex.: resultado de busca prioritário) */
  emphasized?: boolean;
}

export function ProjetoLeiCard({ item, emphasized }: ProjetoLeiCardProps) {
  const lei = isLeiAprovada(item);
  const id = formatProjetoId(item);

  const hoverMotion =
    "motion-safe:transition-all motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:-translate-y-1.5 motion-safe:hover:shadow-[0_16px_40px_-14px_rgba(42,42,40,0.22)]";

  return (
    <article
      className={`group relative rounded-2xl border p-5 sm:p-6 ${hoverMotion} ${
        lei || emphasized
          ? "border-[var(--color-accent)]/40 bg-[var(--color-accent-muted)]/60 shadow-sm hover:border-[var(--color-accent)] hover:ring-2 hover:ring-[var(--color-accent)]/40"
          : "border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm hover:border-[var(--color-primary)]/30 hover:ring-2 hover:ring-[var(--color-primary)]/10"
      }`}
    >
      <span
        className="pointer-events-none absolute inset-y-4 left-0 w-1 scale-y-0 rounded-full bg-[var(--color-accent)] transition-transform duration-200 group-hover:scale-y-100 motion-reduce:transition-none"
        aria-hidden="true"
      />
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <span
            className={`rounded-lg px-2.5 py-1 font-mono text-sm font-bold tracking-tight ${
              lei
                ? "bg-[var(--color-accent)] text-[var(--color-on-accent)]"
                : "bg-[var(--color-primary)]/8 text-[var(--color-primary)]"
            }`}
          >
            {id}
          </span>
          <span className="rounded-md bg-[var(--color-surface-alt)] px-2 py-0.5 text-xs font-semibold text-[var(--color-muted)]">
            {item.year}
          </span>
          {lei && (
            <span className="rounded-full bg-[var(--color-accent)]/20 px-2.5 py-0.5 text-xs font-semibold text-[var(--color-accent-foreground)]">
              Lei aprovada
            </span>
          )}
        </div>
        <span className="shrink-0 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1 text-xs font-medium text-[var(--color-accent-foreground)] transition-colors group-hover:border-[var(--color-accent)]/50 group-hover:bg-[var(--color-accent-muted)]">
          {categoriaLabels[item.category]}
        </span>
      </div>

      <p className="mt-4 line-clamp-4 text-[0.9375rem] leading-relaxed text-[var(--color-foreground)] transition-colors group-hover:text-[var(--color-primary)] sm:line-clamp-3">
        {noTravessao(item.ementa)}
      </p>

      {lei && (
        <p className="mt-4">
          <Link
            href="/leis"
            className="text-sm font-semibold text-[var(--color-primary)] underline-offset-2 hover:underline"
          >
            Ver na página de leis aprovadas →
          </Link>
        </p>
      )}
    </article>
  );
}
