import { ObrasList } from "@/components/ObrasList";
import { AcervoPageShell } from "@/components/acervo/AcervoPageShell";
import {
  getObraRegions,
  getObraStats,
  obras,
  obrasIntro,
  type ObraCategoria,
} from "@/lib/obras";
import { buildMetadata } from "@/lib/seo";
import { formatYearRange } from "@/lib/text-format";

const OBRAS_PERIOD = formatYearRange(2003, 2006);

export const metadata = buildMetadata({
  title: "Obras",
  description:
    `Obras realizadas na Secretaria de Obras do GDF com Rôney Nemer: pavimentação, saúde, drenagem e urbanização em todo o Distrito Federal (${OBRAS_PERIOD}).`,
  path: "/obras",
});

export default function ObrasPage() {
  const { total, byCategory } = getObraStats();
  const regions = getObraRegions();
  const categoryKeys = [...new Set(obras.map((o) => o.category))] as ObraCategoria[];

  return (
    <AcervoPageShell
      currentPath="/obras"
      hero={{
        eyebrow: "Gestão pública · Executivo",
        title: "Obras",
        description:
          "Entregas de infraestrutura, saúde, mobilidade e urbanização conduzidas à frente da Secretaria de Obras do GDF.",
        highlight:
          "Centenas de obras de grande, médio e pequeno porte em todo o DF, com apoio da população e das lideranças comunitárias.",
      }}
      breadcrumbs={[{ label: "Início", href: "/" }, { label: "Obras" }]}
      stats={[
        { value: total, label: "obras catalogadas", highlight: true },
        { value: OBRAS_PERIOD, label: "Secretaria de Obras do GDF" },
        { value: regions.length, label: "regiões atendidas" },
        { value: byCategory.length, label: "tipos de obra" },
      ]}
      breakdown={{
        title: "Obras por tipo",
        items: byCategory.map(({ label, count }) => ({ label, count })),
      }}
      intro={<p>{obrasIntro}</p>}
    >
      <ObrasList items={obras} regions={regions} categories={categoryKeys} />
    </AcervoPageShell>
  );
}
