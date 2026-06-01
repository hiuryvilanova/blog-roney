import Link from "next/link";
import { AgendaKindIconBadge } from "@/components/agenda/AgendaKindIcon";
import {
  daysUntil,
  formatAgendaDate,
  formatAgendaDateShort,
  formatAgendaTimeRange,
  getTodayYmd,
  groupAgendaByMonth,
  type AgendaEvent,
} from "@/lib/agenda";

interface AgendaTimelineProps {
  events: AgendaEvent[];
  variant: "upcoming" | "past";
}

export function AgendaTimeline({ events, variant }: AgendaTimelineProps) {
  const todayYmd = getTodayYmd();
  const groups = groupAgendaByMonth(events);

  if (events.length === 0) return null;

  return (
    <div className="space-y-10">
      {groups.map((group) => (
        <section key={group.key} aria-labelledby={`agenda-month-${group.key}`}>
          <h3
            id={`agenda-month-${group.key}`}
            className="mb-5 flex items-center gap-3 font-serif text-lg font-bold text-[var(--color-primary)]"
          >
            <span className="h-px flex-1 bg-[var(--color-border)]" aria-hidden="true" />
            {group.label}
            <span className="h-px flex-1 bg-[var(--color-border)]" aria-hidden="true" />
          </h3>

          <ol className="relative space-y-0">
            {group.events.map((event, i) => (
              <AgendaTimelineItem
                key={event.id}
                event={event}
                variant={variant}
                isLast={i === group.events.length - 1}
                daysUntil={
                  variant === "upcoming" ? daysUntil(event.date, todayYmd) : undefined
                }
              />
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}

function AgendaTimelineItem({
  event,
  variant,
  isLast,
  daysUntil: days,
}: {
  event: AgendaEvent;
  variant: "upcoming" | "past";
  isLast: boolean;
  daysUntil?: number;
}) {
  const short = formatAgendaDateShort(event.date);
  const timeRange = formatAgendaTimeRange(event);
  const isNext = variant === "upcoming" && days === 0;
  const isSoon = variant === "upcoming" && days !== undefined && days > 0 && days <= 7;

  return (
    <li className="relative grid grid-cols-[4.5rem_1fr] gap-4 pb-8 sm:grid-cols-[5.5rem_1fr] sm:gap-6">
      {!isLast && (
        <span
          className="absolute bottom-0 left-[2.25rem] top-14 w-px -translate-x-1/2 bg-[var(--color-border)] sm:left-[2.75rem]"
          aria-hidden="true"
        />
      )}

      <div className="relative z-10 text-center">
        <div
          className={`mx-auto flex w-[4.5rem] flex-col rounded-xl border px-2 py-2.5 sm:w-[5.5rem] ${
            isNext
              ? "border-[var(--color-accent)] bg-[var(--color-accent-muted)] shadow-sm"
              : "border-[var(--color-border)] bg-[var(--color-surface)]"
          }`}
        >
          <span className="text-[0.65rem] font-semibold uppercase tracking-wide text-[var(--color-muted)]">
            {short.weekday}
          </span>
          <span className="font-serif text-2xl font-bold leading-none text-[var(--color-primary)]">
            {short.day}
          </span>
          <span className="mt-0.5 text-xs font-medium capitalize text-[var(--color-accent-foreground)]">
            {short.month}
          </span>
        </div>
      </div>

      <article
        className={`rounded-2xl border p-5 sm:p-6 ${
          isNext
            ? "border-[var(--color-accent)]/50 bg-[var(--color-surface)] shadow-md ring-1 ring-[var(--color-accent)]/20"
            : "border-[var(--color-border)] bg-[var(--color-surface)]"
        }`}
      >
        <div className="flex flex-wrap items-center gap-2">
          {event.kind && <AgendaKindIconBadge kind={event.kind} />}
          {event.status === "previsto" && (
            <span className="rounded-md bg-[var(--color-surface-alt)] px-2 py-0.5 text-xs font-medium text-[var(--color-muted)]">
              Data prevista
            </span>
          )}
          {isNext && (
            <span className="rounded-md bg-[var(--color-accent)] px-2 py-0.5 text-xs font-semibold text-[var(--color-on-accent)]">
              Hoje
            </span>
          )}
          {isSoon && days !== undefined && (
            <span className="text-xs font-medium text-[var(--color-accent-foreground)]">
              Em {days} {days === 1 ? "dia" : "dias"}
            </span>
          )}
        </div>

        <h4 className="mt-3 font-serif text-xl font-bold leading-snug text-[var(--color-primary)]">
          {event.href ? (
            <Link href={event.href} className="hover:underline">
              {event.title}
            </Link>
          ) : (
            event.title
          )}
        </h4>

        <p className="sr-only">
          <time dateTime={event.date}>{formatAgendaDate(event.date)}</time>
        </p>

        <ul className="mt-4 space-y-2 text-sm text-[var(--color-muted)]">
          {timeRange && (
            <li className="flex gap-2">
              <MetaIcon type="clock" />
              <span className="font-medium text-[var(--color-foreground)]">{timeRange}</span>
            </li>
          )}
          <li className="flex gap-2">
            <MetaIcon type="pin" />
            <span>
              {event.location}
              {event.region ? (
                <span className="text-[var(--color-muted)]"> · {event.region}</span>
              ) : null}
            </span>
          </li>
        </ul>

        {event.description && (
          <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)]">
            {event.description}
          </p>
        )}
      </article>
    </li>
  );
}

function MetaIcon({ type }: { type: "clock" | "pin" }) {
  const cls = "mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-foreground)]";

  if (type === "clock") {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
        <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}
