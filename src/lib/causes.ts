/** Bandeiras e prioridades defendidas pelo candidato */
export const campaignCauses = [
  { id: "servico-publico", label: "Serviço público" },
  { id: "educacao", label: "Educação" },
  { id: "saude", label: "Saúde" },
  { id: "seguranca", label: "Segurança pública" },
  { id: "infraestrutura", label: "Infraestrutura e obras" },
  { id: "meio-ambiente", label: "Meio ambiente" },
  { id: "urbanismo", label: "Urbanismo e planejamento" },
  { id: "familias", label: "Famílias do DF" },
  { id: "regioes", label: "Regiões administrativas" },
  { id: "transparencia", label: "Transparência" },
  { id: "participacao", label: "Participação popular" },
  { id: "cultura", label: "Cultura e lazer" },
  { id: "trabalho", label: "Trabalho e economia local" },
  { id: "servidores", label: "Servidores públicos" },
  { id: "criancas", label: "Crianças e adolescentes" },
  { id: "mulheres", label: "Mulheres" },
] as const;

export type CampaignCause = (typeof campaignCauses)[number];
