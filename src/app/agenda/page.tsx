import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AgendaNextCard } from "@/components/agenda/AgendaNextCard";
import { AgendaSidebar } from "@/components/agenda/AgendaSidebar";
import { AgendaTimeline } from "@/components/agenda/AgendaTimeline";
import { PageHeader } from "@/components/PageHeader";
import {
  getNextAgendaEvent,
  getPastAgendaEvents,
  getUpcomingAgendaEvents,
  type AgendaEvent,
  type AgendaEventKind,
} from "@/lib/agenda";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Agenda",
  description:
    "Agenda de Rôney Nemer: audiências públicas, visitas, fóruns e compromissos no Distrito Federal.",
  path: "/agenda",
});

function countByKind(events: AgendaEvent[]) {
  const counts: Partial<Record<AgendaEventKind, number>> = {};
  for (const e of events) {
    if (e.kind) counts[e.kind] = (counts[e.kind] ?? 0) + 1;
  }
  return counts;
}

export default function AgendaPage() {
  const upcoming = getUpcomingAgendaEvents();
  const past = getPastAgendaEvents();
  const next = getNextAgendaEvent();
  const timelineUpcoming = next
    ? upcoming.filter((e) => e.id !== next.id)
    : upcoming;

  return (
    <>
      <PageHeader
        title="Agenda"
        description="Audiências, visitas, fóruns e encontros com a população do DF. A programação é atualizada conforme a confirmação de cada atividade."
      />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Agenda" }]} />

        <div className="mt-8 lg:grid lg:grid-cols-[1fr_minmax(240px,280px)] lg:gap-10 xl:gap-14">
          <div className="min-w-0 space-y-10">
            {next && <AgendaNextCard event={next} />}

            <section aria-labelledby="agenda-upcoming-heading">
              <h2
                id="agenda-upcoming-heading"
                className="font-serif text-xl font-bold text-[var(--color-primary)] sm:text-2xl"
              >
                {next && timelineUpcoming.length > 0
                  ? "Demais compromissos"
                  : "Próximos compromissos"}
              </h2>

              {upcoming.length === 0 ? (
                <div className="mt-6 rounded-2xl border border-dashed border-[var(--color-border)] bg-[var(--color-surface-alt)] p-8 text-center">
                  <p className="text-[var(--color-muted)]">
                    Não há eventos futuros cadastrados no momento.
                  </p>
                  <p className="mt-2 text-sm text-[var(--color-muted)]">
                    Consulte em breve ou{" "}
                    <a href="/contato" className="font-medium text-[var(--color-primary)] underline">
                      fale com a equipe
                    </a>
                    .
                  </p>
                </div>
              ) : timelineUpcoming.length > 0 ? (
                <div className="mt-6">
                  <AgendaTimeline events={timelineUpcoming} variant="upcoming" />
                </div>
              ) : (
                <p className="mt-4 text-sm text-[var(--color-muted)]">
                  Nenhum outro compromisso confirmado além do destaque acima.
                </p>
              )}
            </section>

            {past.length > 0 && (
              <section
                aria-labelledby="agenda-past-heading"
                className="border-t border-[var(--color-border)] pt-10"
              >
                <h2
                  id="agenda-past-heading"
                  className="font-serif text-xl font-bold text-[var(--color-muted)]"
                >
                  Atividades recentes
                </h2>
                <p className="mt-1 text-sm text-[var(--color-muted)]">
                  Registro de encontros já realizados.
                </p>
                <div className="mt-6 opacity-90">
                  <AgendaTimeline events={past} variant="past" />
                </div>
              </section>
            )}
          </div>

          <AgendaSidebar upcomingCount={upcoming.length} kindCounts={countByKind(upcoming)} />
        </div>
      </div>
    </>
  );
}
