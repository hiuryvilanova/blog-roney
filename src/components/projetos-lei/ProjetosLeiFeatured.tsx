import Link from "next/link";
import { formatProjetoId, type ProjetoLei } from "@/lib/projetos-lei";

interface ProjetosLeiFeaturedProps {
  lei: ProjetoLei;
}

export function ProjetosLeiFeatured({ lei }: ProjetosLeiFeaturedProps) {
  return (
    <section
      aria-labelledby="lei-destaque-title"
      className="overflow-hidden rounded-2xl border border-[var(--color-accent)]/45 bg-gradient-to-br from-[var(--color-accent-muted)] via-[var(--color-surface)] to-[var(--color-surface)] p-6 sm:p-8"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-foreground)]">
        Destaque do acervo · Lei aprovada
      </p>
      <h2
        id="lei-destaque-title"
        className="mt-2 font-serif text-2xl font-bold text-[var(--color-primary)] sm:text-3xl"
      >
        Lei nº 1.018/2012
      </h2>
      <p className="mt-1 font-mono text-sm font-semibold text-[var(--color-muted)]">
        {formatProjetoId(lei)} · {lei.year}
      </p>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--color-muted)]">
        {lei.ementa}
      </p>
      <p className="mt-4 text-sm text-[var(--color-muted)]">
        Programa de Gerenciamento de Obras de Arte Especiais nas rodovias do DF, com inspeção
        obrigatória e periodicidade definida.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/leis"
          className="inline-flex min-h-10 items-center rounded-lg bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--color-primary-light)]"
        >
          Ver página de leis
        </Link>
        <a
          href="#acervo"
          className="inline-flex min-h-10 items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm font-semibold text-[var(--color-primary)] transition hover:bg-[var(--color-primary)]/5"
        >
          Consultar todos os projetos
        </a>
      </div>
    </section>
  );
}
