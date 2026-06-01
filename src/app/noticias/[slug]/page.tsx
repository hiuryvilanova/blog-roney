import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { NewsCard } from "@/components/NewsCard";
import { PostImage } from "@/components/PostImage";
import { formatPostDate, getPostBySlug, posts } from "@/lib/posts";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/noticias/${post.slug}`,
    type: "article",
  });
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = posts
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Person", name: siteConfig.author },
    publisher: {
      "@type": "Organization",
      name: siteConfig.organization.name,
      logo: { "@type": "ImageObject", url: `${siteConfig.url}/logo.png` },
    },
    mainEntityOfPage: `${siteConfig.url}/noticias/${post.slug}`,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Notícias", item: `${siteConfig.url}/noticias` },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${siteConfig.url}/noticias/${post.slug}`,
      },
    ],
  };

  return (
    <article>
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />
      <div className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Início", href: "/" },
              { label: "Notícias", href: "/noticias" },
              { label: post.title },
            ]}
          />
          <div className="flex flex-wrap items-center gap-3 text-sm text-[var(--color-muted)]">
            <span className="rounded-full bg-[var(--color-primary)]/10 px-3 py-0.5 font-medium text-[var(--color-primary)]">
              {post.categoryLabel}
            </span>
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            <span>·</span>
            <span>{siteConfig.author}</span>
          </div>
          <h1 className="mt-4 font-serif text-2xl font-bold leading-tight text-[var(--color-primary)] sm:text-3xl md:text-4xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[var(--color-muted)]">{post.excerpt}</p>
        </div>
        <div className="mx-auto max-w-4xl px-4 pb-8 sm:px-6">
          <div className="relative aspect-video overflow-hidden rounded-xl">
            <PostImage
              slug={post.slug}
              title={post.title}
              imageUrl={post.imageUrl}
              priority
              sizes="(max-width: 768px) 100vw, 896px"
            />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <div
          className="prose-content"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
        <footer className="mt-12 border-t border-[var(--color-border)] pt-8">
          <Link
            href="/contato"
            className="inline-flex rounded-md bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--color-primary-dark)] hover:bg-[var(--color-accent-hover)]"
          >
            Fale com a equipe sobre este tema
          </Link>
        </footer>
      </div>

      {related.length > 0 && (
        <section className="border-t border-[var(--color-border)] bg-[var(--color-surface-alt)] py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-[var(--color-primary)]">Leia também</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <NewsCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
