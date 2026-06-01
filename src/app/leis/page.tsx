import Link from "next/link";
import { LeisList } from "@/components/LeisList";
import { AcervoPageShell } from "@/components/acervo/AcervoPageShell";
import { getLeisAprovadas, getProjetoStats } from "@/lib/projetos-lei";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Leis",
  description:
    "Leis de autoria e apoio de Rôney Nemer na Câmara Legislativa do DF, incluindo a Lei 1.018/2012 sobre obras de arte nas rodovias.",
  path: "/leis",
});

export default function LeisPage() {
  const leisAprovadas = getLeisAprovadas();
  const { total } = getProjetoStats();

  return (
    <AcervoPageShell
      currentPath="/leis"
      hero={{
        eyebrow: "Mandato legislativo · CLDF",
        title: "Leis aprovadas",
        description:
          "Normas sancionadas e iniciativas legislativas que fortalecem direitos, serviços e políticas públicas no Distrito Federal.",
        highlight:
          "No mandato distrital, 32 projetos de lei se tornaram leis. A Lei 1.018/2012 é um dos destaques do acervo digital.",
      }}
      breadcrumbs={[{ label: "Início", href: "/" }, { label: "Leis" }]}
      stats={[
        { value: 32, label: "leis aprovadas no mandato" },
        { value: leisAprovadas.length, label: "lei no acervo digital", highlight: true },
        { value: total, label: "projetos catalogados" },
        { value: "2012", label: "ano da Lei 1.018" },
      ]}
      intro={
        <p>
          As leis de autoria ou apoio na CLDF refletem o compromisso com educação, saúde, transporte,
          meio ambiente e qualidade de vida. A <strong>Lei 1.018/2012</strong> institui o Programa de
          Gerenciamento de Obras de Arte Especiais nas rodovias do DF.
        </p>
      }
      footer={
        <div className="mt-10 border-t border-[var(--color-border)] pt-8">
          <p className="text-sm text-[var(--color-muted)]">
            O acervo digital reúne {total} proposições legislativas. Para consultar todos os PLs e
            demais iniciativas, acesse a página de projetos de lei.
          </p>
          <Link
            href="/projetos-de-lei"
            className="mt-4 inline-flex min-h-11 items-center rounded-lg border border-[var(--color-accent)]/40 bg-[var(--color-accent-muted)] px-6 py-3 font-semibold text-[var(--color-primary)] transition hover:bg-[var(--color-accent-subtle)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          >
            Ver todos os projetos de lei
          </Link>
        </div>
      }
    >
      {leisAprovadas.length > 0 ? (
        <LeisList items={leisAprovadas} />
      ) : (
        <p className="text-[var(--color-muted)]">Nenhuma lei catalogada no momento.</p>
      )}
    </AcervoPageShell>
  );
}
