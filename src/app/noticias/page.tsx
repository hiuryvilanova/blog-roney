import { Breadcrumbs } from "@/components/Breadcrumbs";
import { NewsCard } from "@/components/NewsCard";
import { PageHeader } from "@/components/PageHeader";
import { getPostsByCategory, posts } from "@/lib/posts";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Notícias",
  description:
    "Notícias, artigos e atualizações sobre a atuação de Roney Nemer no Distrito Federal e no Congresso Nacional.",
  path: "/noticias",
});

export default function NoticiasPage() {
  const sorted = getPostsByCategory();

  return (
    <>
      <PageHeader
        title="Notícias"
        description="Artigos sobre projetos, votações, audiências públicas e ações em favor da população do DF."
      />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Notícias" }]} />
        <p className="mb-8 text-sm text-[var(--color-muted)]">
          {posts.length} publicações migradas do acervo institucional.
        </p>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {sorted.map((post) => (
            <NewsCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </>
  );
}
