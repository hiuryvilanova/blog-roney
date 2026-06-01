import Link from "next/link";
import { agendaKindMeta, type AgendaEventKind } from "@/lib/agenda";

interface AgendaSidebarProps {
  upcomingCount: number;
  kindCounts: Partial<Record<AgendaEventKind, number>>;
}

export function AgendaSidebar({ upcomingCount, kindCounts }: AgendaSidebarProps) {
  return (
    <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
        <p className="text-3xl font-bold text-[var(--color-primary)]">{upcomingCount}</p>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          {upcomingCount === 1 ? "compromisso agendado" : "compromissos agendados"}
        </p>
      </div>

      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-accent-foreground)]">
          Por tipo
        </h2>
        <ul className="mt-4 space-y-2">
          {(Object.keys(agendaKindMeta) as AgendaEventKind[]).map((kind) => {
            const count = kindCounts[kind] ?? 0;
            if (count === 0) return null;
            return (
              <li
                key={kind}
                className="flex items-center justify-between text-sm text-[var(--color-muted)]"
              >
                <span>{agendaKindMeta[kind].label}</span>
                <span className="font-semibold text-[var(--color-primary)]">{count}</span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-accent-muted)] p-5">
        <h2 className="text-sm font-semibold text-[var(--color-primary)]">Participação</h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
          Convites, sugestões de pauta e credenciamento de imprensa pelos canais oficiais.
        </p>
        <ul className="mt-4 space-y-2 text-sm font-medium">
          <li>
            <Link href="/contato" className="text-[var(--color-primary)] hover:underline">
              Contato geral →
            </Link>
          </li>
          <li>
            <Link href="/imprensa" className="text-[var(--color-primary)] hover:underline">
              Formulário imprensa →
            </Link>
          </li>
        </ul>
      </div>

      <p className="text-xs leading-relaxed text-[var(--color-muted)]">
        Datas e horários podem ser alterados. Acompanhe esta página para atualizações.
      </p>
    </aside>
  );
}
