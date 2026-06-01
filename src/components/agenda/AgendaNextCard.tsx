import Link from "next/link";
import { AgendaKindIconBadge } from "@/components/agenda/AgendaKindIcon";
import {
  daysUntil,
  formatAgendaDate,
  formatAgendaTimeRange,
  getTodayYmd,
  type AgendaEvent,
} from "@/lib/agenda";

export function AgendaNextCard({ event }: { event: AgendaEvent }) {
  const days = daysUntil(event.date, getTodayYmd());
  const countdown =
    days === 0 ? "Acontece hoje" : days === 1 ? "Amanhã" : `Em ${days} dias`;
  const timeRange = formatAgendaTimeRange(event);

  return (
    <section
      aria-labelledby="agenda-next-title"
      className="overflow-hidden rounded-2xl border border-[var(--color-accent)]/40 bg-gradient-to-br from-[var(--color-accent-muted)] to-[var(--color-surface)] p-6 sm:p-8"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-foreground)]">
        Próximo compromisso · {countdown}
      </p>
      <h2
        id="agenda-next-title"
        className="mt-3 font-serif text-2xl font-bold text-[var(--color-primary)] sm:text-3xl"
      >
        {event.title}
      </h2>
      <p className="mt-2 text-sm font-medium text-[var(--color-muted)]">
        <time dateTime={event.date}>{formatAgendaDate(event.date)}</time>
        {timeRange ? ` · ${timeRange}` : ""}
      </p>
      <p className="mt-1 text-sm text-[var(--color-muted)]">{event.location}</p>

      {event.kind && (
        <div className="mt-4">
          <AgendaKindIconBadge kind={event.kind} />
        </div>
      )}

      {event.description && (
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--color-muted)]">
          {event.description}
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/contato"
          className="inline-flex min-h-10 items-center rounded-lg bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--color-primary-light)]"
        >
          Fale com a equipe
        </Link>
        {event.kind === "imprensa" && (
          <Link
            href="/imprensa"
            className="inline-flex min-h-10 items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm font-semibold text-[var(--color-primary)] transition hover:bg-[var(--color-primary)]/5"
          >
            Credenciamento imprensa
          </Link>
        )}
      </div>
    </section>
  );
}
