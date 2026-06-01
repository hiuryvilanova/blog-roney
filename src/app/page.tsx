import Link from "next/link";
import { Hero } from "@/components/Hero";
import { NewsCard } from "@/components/NewsCard";
import { NewsletterForm } from "@/components/NewsletterForm";
import { getFeaturedPosts, posts } from "@/lib/posts";
import { siteConfig } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: siteConfig.title,
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const secondary = posts.filter((p) => p.featured && p.slug !== featured.slug).slice(0, 2);
  const latest = getFeaturedPosts(6);

  const pillars = [
    {
      title: "Projetos de lei",
      description: "Propostas em defesa do serviço público, educação e segurança.",
      href: "/projetos-de-lei",
    },
    {
      title: "Obras e indicações",
      description: "Entregas e demandas das regiões administrativas do DF.",
      href: "/obras",
    },
    {
      title: "Transparência",
      description: "Histórico de votações, leis e mandato participativo.",
      href: "/sobre",
    },
  ];

  return (
    <>
      <Hero featured={featured} secondary={secondary} />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="pilares-heading">
        <h2 id="pilares-heading" className="sr-only">
          Áreas de atuação
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((pillar) => (
            <Link
              key={pillar.href}
              href={pillar.href}
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition hover:border-[var(--color-primary)]/30 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
            >
              <h3 className="font-serif text-xl font-bold text-[var(--color-primary)]">{pillar.title}</h3>
              <p className="mt-2 text-sm text-[var(--color-muted)]">{pillar.description}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-[var(--color-primary)]">
                Saiba mais →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section
        className="border-t border-[var(--color-border)] bg-[var(--color-surface-alt)] py-16"
        aria-labelledby="noticias-recentes"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="noticias-recentes" className="font-serif text-2xl font-bold text-[var(--color-primary)] sm:text-3xl">
                Últimas notícias
              </h2>
              <p className="mt-2 text-[var(--color-muted)]">
                Acompanhe votações, audiências e ações no Distrito Federal.
              </p>
            </div>
            <Link
              href="/noticias"
              className="font-semibold text-[var(--color-primary)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
            >
              Ver todas
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {latest.map((post, i) => (
              <NewsCard key={post.slug} post={post} priority={i < 2} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[var(--color-primary)] px-6 py-10 text-white sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-12">
          <div className="lg:max-w-xl">
            <h2 className="font-serif text-2xl font-bold sm:text-3xl">Fique por dentro</h2>
            <p className="mt-3 text-white/85">
              Assine a newsletter e receba atualizações sobre projetos, leis e participação popular no DF.
            </p>
          </div>
          <div className="mt-8 w-full lg:mt-0 lg:max-w-md">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
