export const siteConfig = {
  name: "Rôney Nemer",
  title: "Rôney Nemer — Pré-candidato",
  description:
    "Acompanhe projetos, leis, obras e ações de Rôney Nemer pelo Distrito Federal. Arquiteto, ex-deputado e trabalho em favor da população desde 1978.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://roneynemer.com.br",
  locale: "pt_BR",
  author: "Rôney Nemer",
  organization: {
    name: "Gabinete Rôney Nemer",
    legalName: "Rôney Tânios Nemer",
    email: "contato@roneynemer.com.br",
    phone: "(61) 3348-8180",
    whatsapp: {
      display: "(61) 9 9988-25335",
      phoneE164: "55619998825335",
      contactName: "Rôney Nemer",
      shortLabel: "Fale com Rôney",
      defaultMessage:
        "Olá, Rôney Nemer! Vim pelo site roneynemer.com.br e gostaria de conversar com você.",
      responseHint: "Resposta em horário comercial, geralmente no mesmo dia.",
    },
    address: {
      street: "Câmara Legislativa do Distrito Federal",
      city: "Brasília",
      region: "DF",
      postalCode: "70000-000",
      country: "BR",
    },
    social: {
      facebook: "https://www.facebook.com/roneynemer",
      instagram: "https://www.instagram.com/roneynemer",
      youtube: "https://www.youtube.com/@roneynemer",
    },
  },
  nav: [
    { label: "Início", href: "/" },
    { label: "Sobre", href: "/sobre" },
    { label: "Notícias", href: "/noticias" },
    { label: "Projetos de Lei", href: "/projetos-de-lei" },
    { label: "Leis", href: "/leis" },
    { label: "Indicações", href: "/indicacoes" },
    { label: "Obras", href: "/obras" },
    { label: "Contato", href: "/contato" },
  ],
  cta: {
    label: "Fale com a equipe",
    href: "/contato",
  },
} as const;
