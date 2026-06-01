import { Breadcrumbs } from "@/components/Breadcrumbs";
import { IndicacoesList } from "@/components/IndicacoesList";
import { PageHeader } from "@/components/PageHeader";
import { getIndicacaoStats, getIndicacaoYears, indicacoes } from "@/lib/indicacoes";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Indicações",
  description:
    "834 indicações parlamentares de Rôney Nemer ao GDF: obras, educação, saúde, segurança e infraestrutura nas regiões do Distrito Federal.",
  path: "/indicacoes",
});

export default function IndicacoesPage() {
  const years = getIndicacaoYears();
  const { total, byYear } = getIndicacaoStats();

  return (
    <>
      <PageHeader
        title="Indicações parlamentares"
        description={`Encaminhamentos formais ao Executivo e órgãos do DF com base nas demandas das comunidades. Acervo de ${total} indicações entre 2003 e 2013.`}
      />
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Indicações" }]} />

        <div className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {byYear.slice(0, 5).map(({ year, count }) => (
            <div
              key={year}
              className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-3 text-center sm:p-4"
            >
              <p className="font-serif text-xl font-bold text-[var(--color-primary)] sm:text-2xl">{count}</p>
              <p className="text-xs text-[var(--color-muted)]">em {year}</p>
            </div>
          ))}
          <div className="col-span-2 rounded-lg border border-[var(--color-primary)]/20 bg-[var(--color-primary)]/5 p-3 text-center sm:col-span-1 sm:p-4">
            <p className="font-serif text-2xl font-bold text-[var(--color-primary)]">{total}</p>
            <p className="text-xs text-[var(--color-muted)]">total no acervo</p>
          </div>
        </div>

        <div className="prose-content mb-8 max-w-3xl">
          <p>
            As indicações são instrumentos do mandato legislativo para solicitar ao Governo do Distrito
            Federal a realização de obras, serviços e melhorias em educação, saúde, transporte, segurança
            e urbanização — com forte presença no{" "}
            <strong>Recanto das Emas</strong>, Samambaia, Ceilândia, Planaltina, Taguatinga e demais RAs.
          </p>
        </div>

        <IndicacoesList items={indicacoes} years={years} />
      </div>
    </>
  );
}
