import projetosData from "@/data/projetos-lei.json";
import { noTravessao } from "@/lib/text-format";

export type ProjetoCategoria =
  | "calendario"
  | "educacao-cultura"
  | "transporte-infraestrutura"
  | "acao-social"
  | "meio-ambiente"
  | "saude"
  | "economia-incentivos"
  | "seguranca-utilities"
  | "outros";

export interface ProjetoLei {
  code: string;
  number: string;
  year: number;
  ementa: string;
  category: ProjetoCategoria;
  approved?: boolean;
}

export const categoriaLabels: Record<ProjetoCategoria, string> = {
  calendario: "Calendário de eventos",
  "educacao-cultura": "Educação e cultura",
  "transporte-infraestrutura": "Transporte e infraestrutura",
  "acao-social": "Ação social e filantropia",
  "meio-ambiente": "Meio ambiente",
  saude: "Saúde",
  "economia-incentivos": "Economia e incentivos",
  "seguranca-utilities": "Segurança e utilities",
  outros: "Outros",
};

export const projetosLei: ProjetoLei[] = (projetosData as ProjetoLei[]).map((item) => ({
  ...item,
  ementa: noTravessao(item.ementa),
}));

export function getProjetoYears(): number[] {
  const years = new Set(projetosLei.map((p) => p.year));
  return [...years].sort((a, b) => b - a);
}

export function getProjetoStats() {
  const total = projetosLei.length;
  const leisAprovadas = projetosLei.filter((p) => p.approved || p.code === "LEI").length;
  const byCategory = (Object.keys(categoriaLabels) as ProjetoCategoria[]).map((cat) => ({
    category: cat,
    label: categoriaLabels[cat],
    count: projetosLei.filter((p) => p.category === cat).length,
  })).filter((c) => c.count > 0);

  const byYear = getProjetoYears().map((year) => ({
    year,
    count: projetosLei.filter((p) => p.year === year).length,
  }));

  return { total, leisAprovadas, byCategory, byYear };
}

export function formatProjetoId(projeto: ProjetoLei): string {
  return `${projeto.code} ${projeto.number}`.trim();
}

export function isLeiAprovada(projeto: ProjetoLei): boolean {
  return projeto.code === "LEI" || Boolean(projeto.approved);
}

export function getLeisAprovadas(): ProjetoLei[] {
  return projetosLei.filter(isLeiAprovada);
}

/** Lei em destaque no acervo digital */
export function getFeaturedLei(): ProjetoLei | undefined {
  return projetosLei.find((p) => p.code === "LEI" && p.number.startsWith("1018"));
}

export const MANDATO_LEIS_APROVADAS = 32;
export const MANDATO_PROJETOS_APRESENTADOS = 94;
export const MANDATO_PROPOSICOES = 1382;

export type ProjetoSort = "recente" | "antigo" | "id";

export function sortProjetos(items: ProjetoLei[], sort: ProjetoSort): ProjetoLei[] {
  const copy = [...items];
  switch (sort) {
    case "antigo":
      return copy.sort(
        (a, b) => a.year - b.year || a.number.localeCompare(b.number, "pt-BR", { numeric: true })
      );
    case "id":
      return copy.sort((a, b) =>
        formatProjetoId(a).localeCompare(formatProjetoId(b), "pt-BR", { numeric: true })
      );
    case "recente":
    default:
      return copy.sort(
        (a, b) => b.year - a.year || b.number.localeCompare(a.number, "pt-BR", { numeric: true })
      );
  }
}
