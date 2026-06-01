import { Breadcrumbs } from "@/components/Breadcrumbs";
import { InstitutionalSection } from "@/components/InstitutionalSection";
import { PageHeader } from "@/components/PageHeader";
import { leisItems } from "@/lib/institutional";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Leis",
  description: "Leis de autoria e apoio de Roney Nemer em benefício da população do Distrito Federal.",
  path: "/leis",
});

export default function LeisPage() {
  return (
    <>
      <PageHeader
        title="Leis"
        description="Normas aprovadas e iniciativas legislativas que fortalecem direitos e serviços no DF."
      />
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Leis" }]} />
        <p className="mb-8 text-[var(--color-muted)] leading-relaxed">
          Leis de autoria ou apoio na Câmara Legislativa do DF. O destaque do acervo é a{" "}
          <strong>Lei 1.018/2012</strong>, que institui o Programa de Gerenciamento de Obras de
          Arte Especiais nas rodovias do Distrito Federal.
        </p>
        <InstitutionalSection items={leisItems} />
        <p className="mt-8">
          <a href="/projetos-de-lei" className="font-semibold text-[var(--color-primary)] hover:underline">
            Ver todos os projetos de lei →
          </a>
        </p>
      </div>
    </>
  );
}
