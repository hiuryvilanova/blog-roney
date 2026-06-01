import obrasData from "@/data/obras.json";
import { noTravessao } from "@/lib/text-format";

export type ObraCategoria =
  | "pavimentacao"
  | "drenagem"
  | "urbanizacao"
  | "saude"
  | "reforma"
  | "projeto"
  | "equipamentos"
  | "outros";

export interface Obra {
  id: string;
  description: string;
  region: string;
  category: ObraCategoria;
  period: string;
}

export const categoriaObraLabels: Record<ObraCategoria, string> = {
  pavimentacao: "Pavimentação e vias",
  drenagem: "Drenagem pluvial",
  urbanizacao: "Urbanização e praças",
  saude: "Saúde e hospitais",
  reforma: "Reforma e recuperação",
  projeto: "Projetos e estudos",
  equipamentos: "Equipamentos públicos",
  outros: "Outras obras",
};

const data = obrasData as { intro: string; obras: Obra[] };

export const obrasIntro = noTravessao(data.intro);
export const obras: Obra[] = data.obras.map((obra) => ({
  ...obra,
  description: noTravessao(obra.description),
}));

export function getObraRegions(): string[] {
  const regions = new Map<string, number>();
  for (const o of obras) {
    regions.set(o.region, (regions.get(o.region) || 0) + 1);
  }
  return [...regions.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([r]) => r);
}

export function getObraStats() {
  const byCategory = (Object.keys(categoriaObraLabels) as ObraCategoria[])
    .map((cat) => ({
      category: cat,
      label: categoriaObraLabels[cat],
      count: obras.filter((o) => o.category === cat).length,
    }))
    .filter((c) => c.count > 0)
    .sort((a, b) => b.count - a.count);

  return { total: obras.length, byCategory };
}
