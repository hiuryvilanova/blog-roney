import { IndicacoesList } from "@/components/IndicacoesList";
import { AcervoPageShell } from "@/components/acervo/AcervoPageShell";
import { getIndicacaoStats, getIndicacaoYears, indicacoes } from "@/lib/indicacoes";
import { buildMetadata } from "@/lib/seo";
import { formatYearRange } from "@/lib/text-format";

export const metadata = buildMetadata({
  title: "Indicações",
  description:
    "834 indicações parlamentares de Rôney Nemer ao GDF: obras, educação, saúde, segurança e infraestrutura nas regiões do Distrito Federal.",
  path: "/indicacoes",
});

export default function IndicacoesPage() {
  const years = getIndicacaoYears();
  const { total, byYear } = getIndicacaoStats();
  const yearRange = formatYearRange(years[years.length - 1]!, years[0]!);

  return (
    <AcervoPageShell
      currentPath="/indicacoes"
      hero={{
        eyebrow: "Mandato legislativo · CLDF",
        title: "Indicações parlamentares",
        description:
          "Encaminhamentos formais ao Executivo e órgãos do DF com base nas demandas das comunidades, lideranças e prefeitos de quadra.",
        highlight: `Acervo digital com ${total} indicações entre ${yearRange}, priorizando obras, serviços e melhorias em educação, saúde, transporte e urbanização.`,
      }}
      breadcrumbs={[{ label: "Início", href: "/" }, { label: "Indicações" }]}
      stats={[
        { value: total, label: "indicações no acervo", highlight: true },
        { value: yearRange, label: "período coberto" },
        { value: years.length, label: "anos com registros" },
        {
          value: byYear[0]?.count ?? 0,
          label: `registros em ${byYear[0]?.year ?? ""}`,
        },
      ]}
      breakdown={{
        title: "Indicações por ano",
        items: byYear.map(({ year, count }) => ({ label: String(year), count })),
      }}
      intro={
        <p>
          As indicações são instrumentos do mandato para solicitar ao Governo do Distrito Federal a
          realização de obras, serviços e melhorias, com forte presença no{" "}
          <strong>Recanto das Emas</strong>, Samambaia, Ceilândia, Planaltina, Taguatinga e demais
          regiões administrativas.
        </p>
      }
    >
      <IndicacoesList items={indicacoes} years={years} />
    </AcervoPageShell>
  );
}
