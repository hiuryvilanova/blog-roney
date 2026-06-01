import indicacoesData from "@/data/indicacoes.json";
import { noTravessao } from "@/lib/text-format";

export interface Indicacao {
  id: string;
  number: string;
  year: number;
  description: string;
}

export const indicacoes: Indicacao[] = (indicacoesData as Indicacao[]).map((item) => ({
  ...item,
  description: noTravessao(item.description),
}));

export function getIndicacaoYears(): number[] {
  const years = new Set(indicacoes.map((i) => i.year));
  return [...years].sort((a, b) => b - a);
}

export function getIndicacaoStats() {
  const total = indicacoes.length;
  const byYear = getIndicacaoYears().map((year) => ({
    year,
    count: indicacoes.filter((i) => i.year === year).length,
  }));
  return { total, byYear };
}
