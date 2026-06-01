"use client";

import Link from "next/link";
import { AnimatedNumber } from "@/components/AnimatedNumber";
import { useCountUp } from "@/components/useCountUp";
import { useInViewOnce } from "@/components/useInViewOnce";

interface MetricItem {
  value: number;
  label: string;
  detail: string;
  highlight?: boolean;
}

interface ProjetosLeiIntroProps {
  proposicoes: number;
  projetosApresentados: number;
  leisAprovadasMandato: number;
  totalAcervo: number;
  leisNoAcervo: number;
  yearRange: string;
}

function MetricCard({ value, label, detail, highlight }: MetricItem) {
  const { ref, inView } = useInViewOnce<HTMLDivElement>(0.15);
  const display = useCountUp(value, { duration: 1600, enabled: inView });

  return (
    <div
      ref={ref}
      className={`flex flex-1 flex-col rounded-xl border px-4 py-4 transition-all motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-md sm:min-w-[140px] sm:px-5 sm:py-5 ${
        highlight
          ? "border-[var(--color-accent)]/50 bg-[var(--color-accent-muted)] shadow-sm"
          : "border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm hover:border-[var(--color-primary)]/20"
      }`}
    >
      <p
        className={`font-serif text-3xl font-bold leading-none tabular-nums sm:text-4xl ${
          highlight ? "text-[var(--color-accent-foreground)]" : "text-[var(--color-primary)]"
        }`}
      >
        {display}
      </p>
      <p className="mt-2 text-sm font-semibold text-[var(--color-foreground)]">{label}</p>
      <p className="mt-0.5 text-xs text-[var(--color-muted)]">{detail}</p>
    </div>
  );
}

export function ProjetosLeiIntro({
  proposicoes,
  projetosApresentados,
  leisAprovadasMandato,
  totalAcervo,
  leisNoAcervo,
  yearRange,
}: ProjetosLeiIntroProps) {
  return (
    <section aria-label="Resumo do mandato e do acervo" className="space-y-6">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-foreground)]">
          Atuação legislativa
        </p>
        <p className="mt-3 text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
          Na CLDF foram{" "}
          <AnimatedNumber
            value={proposicoes}
            className="font-semibold text-[var(--color-foreground)]"
          />{" "}
          proposições,{" "}
          <AnimatedNumber
            value={projetosApresentados}
            className="font-semibold text-[var(--color-foreground)]"
          />{" "}
          projetos de lei e{" "}
          <AnimatedNumber
            value={leisAprovadasMandato}
            className="font-semibold text-[var(--color-foreground)]"
          />{" "}
          leis aprovadas. O acervo digital reúne{" "}
          <AnimatedNumber
            value={totalAcervo}
            className="font-semibold text-[var(--color-foreground)]"
          />{" "}
          iniciativas entre {yearRange}.
        </p>
        <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <Link
            href="/leis"
            className="font-semibold text-[var(--color-primary)] underline-offset-2 hover:underline"
          >
            Ver leis aprovadas ({leisNoAcervo} no acervo)
          </Link>
          <span className="text-[var(--color-muted)]">Busque por tema, ano ou ementa abaixo.</span>
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <MetricCard
          value={totalAcervo}
          label="Projetos"
          detail="no acervo digital"
          highlight
        />
        <MetricCard
          value={leisAprovadasMandato}
          label="Leis"
          detail="aprovadas no mandato"
        />
        <MetricCard value={projetosApresentados} label="PLs" detail="apresentados" />
        <div className="flex flex-col justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-4 shadow-sm sm:px-5 sm:py-5">
          <p className="font-serif text-2xl font-bold leading-none text-[var(--color-primary)] sm:text-3xl">
            {yearRange}
          </p>
          <p className="mt-2 text-sm font-semibold text-[var(--color-foreground)]">Período</p>
          <p className="mt-0.5 text-xs text-[var(--color-muted)]">anos catalogados</p>
        </div>
      </div>
    </section>
  );
}
