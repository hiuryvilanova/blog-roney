import { campaignCauses } from "@/lib/causes";

/** Faixa horizontal com bandeiras defendidas (marquee infinito) */
export function CausesTicker() {
  const items = [...campaignCauses, ...campaignCauses];

  return (
    <section
      className="border-y border-[var(--color-border)] bg-[var(--color-surface-alt)] py-3 sm:py-3.5"
      aria-labelledby="causes-ticker-heading"
    >
      <h2 id="causes-ticker-heading" className="sr-only">
        Prioridades defendidas por Rôney Nemer
      </h2>

      <div className="causes-marquee-viewport">
        <ul className="causes-marquee-track" role="list">
          {items.map((cause, index) => (
            <li
              key={`${cause.id}-${index}`}
              className="flex shrink-0 items-center gap-3 px-4 sm:px-5"
            >
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]"
                aria-hidden="true"
              />
              <span className="whitespace-nowrap text-sm font-medium text-[var(--color-muted)]">
                {cause.label}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <ul
        className="causes-marquee-static hidden flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4 py-1 sm:gap-x-6"
        role="list"
        aria-label="Prioridades defendidas"
      >
        {campaignCauses.map((cause) => (
          <li key={cause.id} className="flex items-center gap-2">
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]"
              aria-hidden="true"
            />
            <span className="text-sm text-[var(--color-muted)]">{cause.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
