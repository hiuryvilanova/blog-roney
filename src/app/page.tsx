import Link from "next/link";
import { CausesTicker } from "@/components/CausesTicker";
import { Hero } from "@/components/Hero";
import { NewsCard } from "@/components/NewsCard";
import { NewsletterForm } from "@/components/NewsletterForm";
import { getFeaturedPosts } from "@/lib/posts";
import { siteConfig } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: siteConfig.title,
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  const latest = getFeaturedPosts(6);

  const pillars = [
    {
      title: "Projetos de lei",
      description: "94 projetos apresentados na CLDF; 32 viraram leis. Educação, saúde, transporte e mais.",
      href: "/projetos-de-lei",
    },
    {
      title: "Leis aprovadas",
      description: "Normas sancionadas, como a Lei 1.018/2012 sobre obras de arte nas rodovias do DF.",
      href: "/leis",
    },
    {
      title: "Obras e gestão",
      description: "Centenas de entregas na Secretaria de Obras do GDF (2003 a 2006) em todas as RAs.",
      href: "/obras",
    },
    {
      title: "Indicações",
      description: "834 encaminhamentos ao Executivo com demandas das comunidades e lideranças.",
      href: "/indicacoes",
    },
  ];

  return (
    <>
      <Hero />
      <CausesTicker />

      <section
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
        aria-labelledby="pilares-heading"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--color-border)] pb-6">
          <div className="max-w-2xl">
            <h2
              id="pilares-heading"
              className="font-serif text-2xl font-bold text-[var(--color-primary)] sm:text-3xl"
            >
              Atuação e acervo
            </h2>
            <p className="mt-2 text-[var(--color-muted)]">
              Consulte projetos, leis, obras e indicações do mandato legislativo e da gestão pública.
            </p>
          </div>
          <Link
            href="/sobre"
            className="text-sm font-semibold text-[var(--color-primary)] hover:underline"
          >
            Ver trajetória completa →
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {pillars.map((pillar) => (
            <Link
              key={pillar.href}
              href={pillar.href}
              className="flex h-full flex-col rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition hover:border-[var(--color-accent)] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] sm:p-6"
            >
              <h3 className="font-serif text-lg font-bold text-[var(--color-primary)] sm:text-xl">
                {pillar.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-muted)]">
                {pillar.description}
              </p>
              <span className="mt-4 text-sm font-semibold text-[var(--color-primary)]">
                Acessar →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section
        className="border-t border-[var(--color-border)] bg-[var(--color-surface-alt)] py-12 sm:py-16"
        aria-labelledby="noticias-recentes"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-xl">
              <h2
                id="noticias-recentes"
                className="font-serif text-2xl font-bold text-[var(--color-primary)] sm:text-3xl"
              >
                Últimas notícias
              </h2>
              <p className="mt-2 text-[var(--color-muted)]">
                Votações, audiências públicas e ações no Distrito Federal.
              </p>
            </div>
            <Link
              href="/noticias"
              className="shrink-0 font-semibold text-[var(--color-primary)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
            >
              Ver todas →
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 xl:gap-8">
            {latest.map((post, i) => (
              <NewsCard key={post.slug} post={post} priority={i < 3} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-8 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm sm:p-10 lg:grid-cols-2 lg:items-center lg:gap-12 xl:p-12">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[var(--color-primary)] sm:text-3xl">
              Fique por dentro
            </h2>
            <p className="mt-3 max-w-lg text-[var(--color-muted)] leading-relaxed">
              Assine a newsletter e receba atualizações sobre projetos de lei, obras, indicações e
              participação popular no DF.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
