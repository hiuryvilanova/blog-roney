import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { biography } from "@/lib/biography";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Sobre",
  description:
    "Biografia de Rôney Nemer: mineiro de Viçosa, arquiteto pela UnB, ex-administrador regional, deputado distrital e federal. Trajetória de trabalho pelo DF desde 1978.",
  path: "/sobre",
});

export default function SobrePage() {
  return (
    <>
      <PageHeader
        title="Sobre Rôney Nemer"
        description={biography.lead}
      />
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Sobre" }]} />

        <section className="prose-content mt-6" aria-labelledby="origens">
          <h2 id="origens">{biography.origin.title}</h2>
          {biography.origin.paragraphs.map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
        </section>

        <div className="mt-12 space-y-12">
          {biography.timeline.map((item) => (
            <section
              key={item.title}
              className="relative border-l-2 border-[var(--color-accent)] pl-6 sm:pl-8"
              aria-labelledby={`bio-${item.title.replace(/\s/g, "-")}`}
            >
              <span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-[var(--color-primary)] ring-4 ring-[var(--color-background)]" />
              <p className="text-sm font-semibold uppercase tracking-wide text-[var(--color-accent)]">
                {item.period}
              </p>
              <h2
                id={`bio-${item.title.replace(/\s/g, "-")}`}
                className="mt-1 font-serif text-2xl font-bold text-[var(--color-primary)]"
              >
                {item.title}
              </h2>

              {"highlight" in item && item.highlight && (
                <p className="mt-3 inline-block rounded-md bg-[var(--color-primary)]/10 px-4 py-2 text-sm font-semibold text-[var(--color-primary)]">
                  {item.highlight}
                </p>
              )}

              {"stats" in item && item.stats && (
                <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {item.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-center"
                    >
                      <dt className="font-serif text-2xl font-bold text-[var(--color-primary)]">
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
          ))}
        </div>

        <section className="prose-content mt-12 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-6 sm:p-8">
          <h2>{biography.mission.title}</h2>
          {biography.mission.paragraphs.map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
          <p className="mt-8 font-serif text-xl font-semibold text-[var(--color-primary)]">
            {biography.signature}
          </p>
        </section>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/contato"
            className="inline-flex rounded-md bg-[var(--color-primary)] px-6 py-3 font-semibold text-white hover:bg-[var(--color-primary-light)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          >
            Fale com o gabinete
          </Link>
          <Link
            href="/projetos-de-lei"
            className="inline-flex rounded-md border border-[var(--color-border)] px-6 py-3 font-semibold hover:bg-[var(--color-primary)]/5"
          >
            Ver projetos de lei
          </Link>
        </div>
      </div>
    </>
  );
}
