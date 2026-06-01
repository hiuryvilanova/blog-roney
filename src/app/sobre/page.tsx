import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SobreHero } from "@/components/SobreHero";
import { biography } from "@/lib/biography";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Sobre",
  description:
    "Biografia de Rôney Nemer, pré-candidato a Deputado Distrital: arquiteto, ex-secretário de Obras, presidente do Ibram, ex-deputado distrital e federal. Trajetória no DF desde 1978.",
  path: "/sobre",
});

export default function SobrePage() {
  return (
    <>
      <SobreHero />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Sobre" }]} />

        <section
          className="mt-8 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8"
          aria-labelledby="origens"
        >
          <h2
            id="origens"
            className="font-serif text-2xl font-bold text-[var(--color-primary)] sm:text-3xl"
          >
            {biography.origin.title}
          </h2>
          <div className="prose-content mt-6 grid gap-6 lg:grid-cols-2 lg:gap-10">
            <div>
              {biography.origin.paragraphs.slice(0, 2).map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
            <div>
              {biography.origin.paragraphs.slice(2).map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        <div id="linha-do-tempo" className="mt-12 scroll-mt-28">
          <h2 className="font-serif text-2xl font-bold text-[var(--color-primary)] sm:text-3xl">
            Linha do tempo
          </h2>
          <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-x-10 lg:gap-y-10 xl:gap-x-14">
            {biography.timeline.map((item) => {
              const hasStats = "stats" in item && item.stats;
              return (
                <section
                  key={item.title}
                  className={`relative rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6 ${
                    hasStats ? "lg:col-span-2" : ""
                  }`}
                  aria-labelledby={`bio-${item.title.replace(/\s/g, "-")}`}
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent-foreground)]">
                    {item.period}
                  </p>
                  <h3
                    id={`bio-${item.title.replace(/\s/g, "-")}`}
                    className="mt-1 font-serif text-xl font-bold text-[var(--color-primary)] sm:text-2xl"
                  >
                    {item.title}
                  </h3>

                  {"highlight" in item && item.highlight && (
                    <p className="mt-3 inline-block rounded-md border border-[var(--color-accent)]/40 bg-[var(--color-accent-muted)] px-3 py-1.5 text-sm font-semibold text-[var(--color-primary)]">
                      {item.highlight}
                    </p>
                  )}

                  {"stats" in item && item.stats && (
                    <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {item.stats.map((stat) => (
                        <div
                          key={stat.label}
                          className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] p-3 text-center sm:p-4"
                        >
                          <dt className="font-serif text-xl font-bold text-[var(--color-primary)] sm:text-2xl">
                            {stat.value}
                          </dt>
                          <dd className="mt-1 text-xs leading-snug text-[var(--color-muted)]">
                            {stat.label}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  <div className="prose-content mt-4">
                    {item.paragraphs.map((p) => (
                      <p key={p.slice(0, 48)}>{p}</p>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
          <section
            id="resumo-executivo"
            className="scroll-mt-28 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8"
            aria-labelledby="resumo-executivo-heading"
          >
            <h2
              id="resumo-executivo-heading"
              className="font-serif text-xl font-bold text-[var(--color-primary)] sm:text-2xl"
            >
              {biography.executiveCareer.title}
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-1">
              {biography.executiveCareer.items.map((item) => (
                <li
                  key={item.role}
                  className="border-l-2 border-[var(--color-accent)] pl-4"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent-foreground)]">
                    {item.period}
                  </p>
                  <h3 className="mt-0.5 font-semibold text-[var(--color-foreground)]">{item.role}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--color-muted)]">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section
            id="resumo-legislativo"
            className="scroll-mt-28 rounded-xl border border-[var(--color-border)] bg-[var(--color-accent-muted)] p-6 sm:p-8"
            aria-labelledby="resumo-legislativo-heading"
          >
            <h2
              id="resumo-legislativo-heading"
              className="font-serif text-xl font-bold text-[var(--color-primary)] sm:text-2xl"
            >
              {biography.electedMandates.title}
            </h2>
            <ul className="mt-6 space-y-4">
              {biography.electedMandates.items.map((item) => (
                <li
                  key={item.role}
                  className="border-l-2 border-[var(--color-primary)] pl-4"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent-foreground)]">
                    {item.period}
                  </p>
                  <h3 className="mt-0.5 font-semibold text-[var(--color-foreground)]">{item.role}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--color-muted)]">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="prose-content mt-8 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-6 sm:p-8 lg:grid lg:grid-cols-[1fr_auto] lg:items-end lg:gap-10">
          <div>
            <h2>{biography.mission.title}</h2>
            {biography.mission.paragraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          <p className="mt-6 font-serif text-xl font-semibold text-[var(--color-primary)] lg:mt-0 lg:text-right lg:text-2xl">
            {biography.signature}
          </p>
        </section>

        <div className="mt-10 flex flex-wrap gap-3 sm:gap-4">
          <Link
            href="/contato"
            className="inline-flex rounded-lg border border-[var(--color-accent)]/40 bg-[var(--color-accent-muted)] px-6 py-3 font-semibold text-[var(--color-primary)] hover:bg-[var(--color-accent-subtle)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          >
            Fale com o gabinete
          </Link>
          <Link
            href="/projetos-de-lei"
            className="inline-flex rounded-lg border border-[var(--color-border)] px-6 py-3 font-semibold hover:bg-[var(--color-primary)]/5"
          >
            Ver projetos de lei
          </Link>
          <Link
            href="/obras"
            className="inline-flex rounded-lg border border-[var(--color-border)] px-6 py-3 font-semibold hover:bg-[var(--color-primary)]/5"
          >
            Ver obras
          </Link>
        </div>
      </div>
    </>
  );
}
