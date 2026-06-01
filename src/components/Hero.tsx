import Link from "next/link";
import { formatPostDate, type Post } from "@/lib/posts";
import { siteConfig } from "@/lib/site";
import { PostImage } from "./PostImage";
import { WhatsAppLink } from "./WhatsAppLink";

interface HeroProps {
  featured: Post;
  secondary: Post[];
}

export function Hero({ featured, secondary }: HeroProps) {
  return (
    <section className="bg-[var(--color-primary-dark)] text-white" aria-labelledby="hero-heading">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)]">
              Pré-candidato · Distrito Federal
            </p>
            <h1 id="hero-heading" className="mt-4 font-serif text-[1.75rem] font-bold leading-tight min-[480px]:text-4xl sm:text-5xl lg:text-[3.25rem]">
              Trabalho sério, transparência e voz da população no DF
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              Mineiro de Viçosa, arquiteto pela UnB e brasiliense desde 1978. Acompanhe projetos de lei,
              obras, indicações e a trajetória de {siteConfig.name} em favor das famílias do Distrito Federal.
            </p>
            <div className="mt-8 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
              <WhatsAppLink variant="button-hero" className="w-full min-[480px]:w-auto" showNumber />
              <Link
                href={siteConfig.cta.href}
                className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-[var(--color-accent)] px-6 py-3 text-center text-base font-semibold text-[var(--color-primary-dark)] transition hover:bg-[var(--color-accent-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white min-[480px]:w-auto"
              >
                {siteConfig.cta.label}
              </Link>
              <Link
                href="/noticias"
                className="inline-flex min-h-11 w-full items-center justify-center rounded-md border-2 border-white/40 px-6 py-3 text-center text-base font-semibold transition hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white min-[480px]:w-auto"
              >
                Ver notícias
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <article className="overflow-hidden rounded-xl border border-white/10 bg-white/5 shadow-xl">
              <Link
                href={`/noticias/${featured.slug}`}
                className="relative block aspect-video overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
              >
                <PostImage
                  slug={featured.slug}
                  title={featured.title}
                  imageUrl={featured.imageUrl}
                  priority
                />
              </Link>
              <div className="p-6">
                <span className="text-xs font-medium uppercase tracking-wide text-[var(--color-accent)]">
                  Destaque
                </span>
                <h2 className="mt-2 font-serif text-2xl font-bold leading-snug">
                  <Link href={`/noticias/${featured.slug}`} className="hover:underline">
                    {featured.title}
                  </Link>
                </h2>
                <p className="mt-2 line-clamp-2 text-sm text-white/75">{featured.excerpt}</p>
                <time className="mt-3 block text-xs text-white/60" dateTime={featured.date}>
                  {formatPostDate(featured.date)}
                </time>
              </div>
            </article>

            {secondary.length > 0 && (
              <ul className="grid gap-3 sm:grid-cols-2" aria-label="Destaques secundários">
                {secondary.map((post) => (
                  <li key={post.slug}>
                    <Link
                      href={`/noticias/${post.slug}`}
                      className="block rounded-lg border border-white/10 bg-white/5 p-4 transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
                    >
                      <span className="text-xs text-[var(--color-accent)]">{post.categoryLabel}</span>
                      <span className="mt-1 line-clamp-2 block text-sm font-semibold">{post.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
