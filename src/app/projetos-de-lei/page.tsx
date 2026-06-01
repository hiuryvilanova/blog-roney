import Link from "next/link";
import { NewsCard } from "@/components/NewsCard";
import { ProjetosLeiFeatured } from "@/components/projetos-lei/ProjetosLeiFeatured";
import { ProjetosLeiIntro } from "@/components/projetos-lei/ProjetosLeiIntro";
import { ProjetosLeiList } from "@/components/ProjetosLeiList";
import { AcervoPageShell } from "@/components/acervo/AcervoPageShell";
import { getPostsByCategory } from "@/lib/posts";
import {
  categoriaLabels,
  getFeaturedLei,
  getProjetoStats,
  getProjetoYears,
  MANDATO_LEIS_APROVADAS,
  MANDATO_PROJETOS_APRESENTADOS,
  MANDATO_PROPOSICOES,
  projetosLei,
  type ProjetoCategoria,
} from "@/lib/projetos-lei";
import { buildMetadata } from "@/lib/seo";
import { formatYearRange } from "@/lib/text-format";

export const metadata = buildMetadata({
  title: "Projetos de Lei",
  description:
    "Projetos de lei de Rôney Nemer na Câmara Legislativa do DF: educação, saúde, transporte, meio ambiente e ação social. Acervo digital com busca e filtros.",
  path: "/projetos-de-lei",
});

export default function ProjetosPage() {
  const { total, leisAprovadas, byCategory, byYear } = getProjetoStats();
  const years = getProjetoYears();
  const categories = (Object.keys(categoriaLabels) as ProjetoCategoria[]).filter((cat) =>
    projetosLei.some((p) => p.category === cat)
  );
  const relatedPosts = getPostsByCategory("projetos").slice(0, 2);
  const yearRange = formatYearRange(years[years.length - 1]!, years[0]!);
  const featuredLei = getFeaturedLei();

  return (
    <AcervoPageShell
      currentPath="/projetos-de-lei"
      introBare
      hero={{
        eyebrow: "Mandato legislativo · CLDF",
        title: "Projetos de Lei",
        description:
          "Iniciativas apresentadas na Câmara Legislativa do Distrito Federal em defesa do serviço público, das famílias e das comunidades do DF.",
        highlight:
          "No mandato distrital foram 32 leis aprovadas entre 94 projetos de lei. Este acervo digital permite buscar por tema, ano e ementa.",
      }}
      breadcrumbs={[{ label: "Início", href: "/" }, { label: "Projetos de Lei" }]}
      stats={[]}
      breakdown={{
        title: "Projetos por tema",
        items: byCategory.map(({ label, count }) => ({ label, count })),
      }}
      breakdownSecondary={{
        title: "Projetos por ano",
        items: byYear.map(({ year, count }) => ({ label: String(year), count })),
      }}
      intro={
        <ProjetosLeiIntro
          proposicoes={MANDATO_PROPOSICOES}
          projetosApresentados={MANDATO_PROJETOS_APRESENTADOS}
          leisAprovadasMandato={MANDATO_LEIS_APROVADAS}
          totalAcervo={total}
          leisNoAcervo={leisAprovadas}
          yearRange={yearRange}
        />
      }
      footer={
        relatedPosts.length > 0 ? (
          <section className="mt-16 border-t border-[var(--color-border)] pt-12">
            <h2 className="font-serif text-xl font-bold text-[var(--color-primary)] sm:text-2xl">
              Notícias relacionadas
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {relatedPosts.map((post) => (
                <NewsCard key={post.slug} post={post} />
              ))}
            </div>
            <Link
              href="/noticias"
              className="mt-6 inline-flex min-h-11 items-center font-semibold text-[var(--color-primary)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
            >
              Ver todas as notícias →
            </Link>
          </section>
        ) : undefined
      }
    >
      <div className="space-y-10">
        {featuredLei && <ProjetosLeiFeatured lei={featuredLei} />}
        <ProjetosLeiList items={projetosLei} years={years} categories={categories} />
      </div>
    </AcervoPageShell>
  );
}
