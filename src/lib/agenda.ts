export type AgendaEventKind = "evento" | "audiencia" | "imprensa" | "visita";

export type AgendaEventStatus = "confirmado" | "previsto";

export interface AgendaEvent {
  id: string;
  title: string;
  /** ISO date YYYY-MM-DD */
  date: string;
  time?: string;
  endTime?: string;
  location: string;
  /** Região administrativa ou área do DF */
  region?: string;
  description?: string;
  href?: string;
  kind?: AgendaEventKind;
  status?: AgendaEventStatus;
}

/** Atualize esta lista conforme a agenda oficial do gabinete */
export const agendaEvents: AgendaEvent[] = [
  {
    id: "audiencia-comunidades",
    title: "Audiência pública com lideranças comunitárias",
    date: "2026-06-12",
    time: "14h",
    endTime: "17h",
    location: "Plenário da Câmara Legislativa do DF",
    region: "Brasília / Plano Piloto",
    description:
      "Espaço aberto para demandas de regiões administrativas, obras, serviços públicos e projetos em tramitação. Inscrições no local ou pelo contato.",
    kind: "audiencia",
    status: "confirmado",
  },
  {
    id: "visita-obra-samambaia",
    title: "Visita técnica a obras de infraestrutura",
    date: "2026-06-18",
    time: "9h",
    endTime: "12h",
    location: "Região Administrativa de Samambaia",
    region: "Samambaia",
    description:
      "Acompanhamento de entregas de pavimentação e drenagem com moradores e administração regional.",
    kind: "visita",
    status: "confirmado",
  },
  {
    id: "coletiva-imprensa",
    title: "Coletiva com veículos de comunicação",
    date: "2026-06-25",
    time: "11h",
    location: "Gabinete na CLDF",
    region: "Brasília",
    description:
      "Atendimento a jornalistas e blogueiros sobre mandatos, projetos e pautas do DF. Credenciamento pelo formulário de imprensa.",
    kind: "imprensa",
    status: "confirmado",
    href: "/imprensa",
  },
  {
    id: "forum-participacao",
    title: "Fórum de participação popular",
    date: "2026-07-03",
    time: "15h30",
    endTime: "18h",
    location: "Centro de Convenções Ulisses Guimarães",
    region: "Brasília",
    description:
      "Debate com a sociedade sobre transparência, indicações e projetos de lei em tramitação na CLDF.",
    kind: "evento",
    status: "previsto",
  },
  {
    id: "reuniao-servidores",
    title: "Reunião com representantes de servidores públicos",
    date: "2026-07-15",
    time: "10h",
    location: "Câmara Legislativa do DF",
    region: "Brasília",
    description: "Diálogo sobre pautas da categoria e proposições em defesa do serviço público.",
    kind: "audiencia",
    status: "previsto",
  },
  {
    id: "visita-ceilandia",
    title: "Diálogo com comunidade e lideranças locais",
    date: "2026-05-22",
    time: "16h",
    location: "Quadra comunitária, Ceilândia",
    region: "Ceilândia",
    description: "Encontro para ouvir demandas de infraestrutura, saúde e educação na região.",
    kind: "visita",
    status: "confirmado",
  },
];

export const agendaKindMeta: Record<
  AgendaEventKind,
  { label: string; accent: string; icon: AgendaKindIcon }
> = {
  audiencia: { label: "Audiência", accent: "bg-[#4a6275]/12 text-[#3d4d5c]", icon: "users" },
  visita: { label: "Visita", accent: "bg-[#45574a]/12 text-[#354238]", icon: "map" },
  imprensa: { label: "Imprensa", accent: "bg-[var(--color-accent-muted)] text-[var(--color-accent-foreground)]", icon: "mic" },
  evento: { label: "Evento", accent: "bg-[var(--color-primary)]/8 text-[var(--color-primary)]", icon: "calendar" },
};

type AgendaKindIcon = "users" | "map" | "mic" | "calendar";

export function getAgendaKindLabel(kind: AgendaEvent["kind"]): string | undefined {
  return kind ? agendaKindMeta[kind].label : undefined;
}

/** Hoje no fuso de Brasília (YYYY-MM-DD) */
export function getTodayYmd(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
  }).format(new Date());
}

export function getUpcomingAgendaEvents(todayYmd = getTodayYmd()): AgendaEvent[] {
  return agendaEvents
    .filter((e) => e.date >= todayYmd)
    .sort((a, b) => a.date.localeCompare(b.date) || (a.time ?? "").localeCompare(b.time ?? ""));
}

export function getPastAgendaEvents(todayYmd = getTodayYmd()): AgendaEvent[] {
  return agendaEvents
    .filter((e) => e.date < todayYmd)
    .sort((a, b) => b.date.localeCompare(a.date) || (b.time ?? "").localeCompare(a.time ?? ""));
}

export function getNextAgendaEvent(todayYmd = getTodayYmd()): AgendaEvent | undefined {
  return getUpcomingAgendaEvents(todayYmd)[0];
}

export function groupAgendaByMonth(events: AgendaEvent[]): { key: string; label: string; events: AgendaEvent[] }[] {
  const map = new Map<string, AgendaEvent[]>();

  for (const event of events) {
    const [y, m] = event.date.split("-");
    const key = `${y}-${m}`;
    const list = map.get(key) ?? [];
    list.push(event);
    map.set(key, list);
  }

  return [...map.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, evs]) => ({
      key,
      label: formatAgendaMonthLabel(key),
      events: evs,
    }));
}

export function formatAgendaMonthLabel(ymKey: string): string {
  const [y, m] = ymKey.split("-").map(Number);
  const label = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" }).format(
    new Date(y, m - 1, 15)
  );
  return label.charAt(0).toUpperCase() + label.slice(1);
}

export function formatAgendaDate(date: string): string {
  return new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "America/Sao_Paulo",
  }).format(new Date(date + "T12:00:00"));
}

export function formatAgendaDateShort(date: string): { day: string; month: string; weekday: string } {
  const d = new Date(date + "T12:00:00");
  return {
    day: new Intl.DateTimeFormat("pt-BR", { day: "2-digit" }).format(d),
    month: new Intl.DateTimeFormat("pt-BR", { month: "short" }).format(d).replace(".", ""),
    weekday: new Intl.DateTimeFormat("pt-BR", { weekday: "short" }).format(d).replace(".", ""),
  };
}

export function formatAgendaTimeRange(event: AgendaEvent): string | undefined {
  if (!event.time) return undefined;
  return event.endTime ? `${event.time} às ${event.endTime}` : event.time;
}

export function daysUntil(date: string, todayYmd = getTodayYmd()): number {
  const a = new Date(todayYmd + "T12:00:00").getTime();
  const b = new Date(date + "T12:00:00").getTime();
  return Math.round((b - a) / 86400000);
}
