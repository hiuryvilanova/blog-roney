import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ObrasList } from "@/components/ObrasList";
import { PageHeader } from "@/components/PageHeader";
import {
  categoriaObraLabels,
  getObraRegions,
  getObraStats,
  obras,
  obrasIntro,
  type ObraCategoria,
} from "@/lib/obras";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Obras",
  description:
    "Obras realizadas na Secretaria de Obras do GDF com Rôney Nemer: pavimentação, saúde, drenagem e urbanização em todo o Distrito Federal (2003–2006).",
  path: "/obras",
});

export default function ObrasPage() {
  const { total, byCategory } = getObraStats();
  const regions = getObraRegions();
  const categories = Object.keys(categoriaObraLabels) as ObraCategoria[];

  return (
    <>
      <PageHeader
        title="Obras"
        description="Entregas de infraestrutura, saúde, mobilidade e urbanização durante a gestão à frente da Secretaria de Obras do GDF."
      />
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Obras" }]} />

        <div className="prose-content mb-10 max-w-3xl">
          <p>{obrasIntro}</p>
        </div>

        <div className="mb-10 grid grid-cols-1 gap-4 min-[480px]:grid-cols-3">
          <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-center">
            <p className="font-serif text-3xl font-bold text-[var(--color-primary)]">{total}</p>
            <p className="text-sm text-[var(--color-muted)]">obras catalogadas</p>
          </div>
          <div className="rounded-lg border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/10 p-4 text-center">
            <p className="font-serif text-3xl font-bold text-[var(--color-primary)]">2003–2006</p>
            <p className="text-sm text-[var(--color-muted)]">Secretaria de Obras do GDF</p>
          </div>
          <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-center">
            <p className="font-serif text-3xl font-bold text-[var(--color-primary)]">
              {regions.length}
            </p>
            <p className="text-sm text-[var(--color-muted)]">regiões atendidas</p>
          </div>
        </div>

        <details className="mb-10 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-4">
          <summary className="cursor-pointer font-semibold text-[var(--color-primary)]">
            Ver por tipo de obra
          </summary>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {byCategory.map(({ label, count }) => (
              <li key={label} className="flex justify-between text-sm text-[var(--color-muted)]">
                <span>{label}</span>
                <span className="font-medium text-[var(--color-foreground)]">{count}</span>
              </li>
            ))}
          </ul>
        </details>

        <ObrasList items={obras} regions={regions} categories={categories} />
      </div>
    </>
  );
}
