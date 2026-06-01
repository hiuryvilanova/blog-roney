import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { NewsCard } from "@/components/NewsCard";
import { PageHeader } from "@/components/PageHeader";
import { ProjetosLeiList } from "@/components/ProjetosLeiList";
import { getPostsByCategory } from "@/lib/posts";
import {
  categoriaLabels,
  getProjetoStats,
  getProjetoYears,
  projetosLei,
  type ProjetoCategoria,
} from "@/lib/projetos-lei";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Projetos de Lei",
  description:
    "Projetos de lei e leis aprovadas de Rôney Nemer na Câmara Legislativa do DF: educação, saúde, transporte, meio ambiente e ação social (2003–2013).",
  path: "/projetos-de-lei",
});

export default function ProjetosPage() {
  const { total, leisAprovadas, byCategory, byYear } = getProjetoStats();
  const years = getProjetoYears();
  const categories = Object.keys(categoriaLabels) as ProjetoCategoria[];
  const relatedPosts = getPostsByCategory("projetos").slice(0, 2);

  return (
    <>
      <PageHeader
        title="Projetos de Lei"
        description={`Iniciativas legislativas apresentadas na Câmara Legislativa do DF. Acervo de ${total} projetos entre 2003 e 2013, incluindo a Lei 1.018/2012.`}
      />
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[{ label: "Início", href: "/" }, { label: "Projetos de Lei" }]}
        />

        <div className="mb-10 grid grid-cols-1 gap-4 min-[480px]:grid-cols-3">
          <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-center">
            <p className="font-serif text-3xl font-bold text-[var(--color-primary)]">{total}</p>
            <p className="text-sm text-[var(--color-muted)]">projetos no acervo</p>
          </div>
          <div className="rounded-lg border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/10 p-4 text-center">
            <p className="font-serif text-3xl font-bold text-[var(--color-primary)]">
              {leisAprovadas}
            </p>
            <p className="text-sm text-[var(--color-muted)]">lei aprovada</p>
          </div>
          <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-center">
            <p className="font-serif text-3xl font-bold text-[var(--color-primary)]">
              {years[years.length - 1]}–{years[0]}
            </p>
            <p className="text-sm text-[var(--color-muted)]">anos cobertos</p>
          </div>
        </div>

        <details className="mb-10 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-4">
          <summary className="cursor-pointer font-semibold text-[var(--color-primary)]">
            Ver por categoria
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

        <ProjetosLeiList items={projetosLei} years={years} categories={categories} />

        {relatedPosts.length > 0 && (
          <section className="mt-16 border-t border-[var(--color-border)] pt-12">
            <h2 className="font-serif text-xl font-bold text-[var(--color-primary)]">
              Notícias relacionadas
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {relatedPosts.map((post) => (
                <NewsCard key={post.slug} post={post} />
              ))}
            </div>
            <Link
              href="/noticias"
              className="mt-6 inline-block font-semibold text-[var(--color-primary)] hover:underline"
            >
              Ver todas as notícias →
            </Link>
          </section>
        )}
      </div>
    </>
  );
}
