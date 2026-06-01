/** Mapeamento 301 — site legado WordPress → novo site */
export const legacyRedirects: { source: string; destination: string; permanent: boolean }[] = [
  {
    source: "/pagina-inicial-site-deputado-roney-nemer-brasilia-df/noticias",
    destination: "/noticias",
    permanent: true,
  },
  {
    source: "/pagina-inicial-site-deputado-roney-nemer-brasilia-df/noticias/:path*",
    destination: "/noticias",
    permanent: true,
  },
  {
    source: "/perfil-deputado-roney-nemer-brasilia-df",
    destination: "/sobre",
    permanent: true,
  },
  {
    source: "/leis-deputado-roney-nemer-brasilia-df",
    destination: "/leis",
    permanent: true,
  },
  {
    source: "/indicacoes-deputado-roney-nemer-brasilia-df",
    destination: "/indicacoes",
    permanent: true,
  },
  {
    source: "/projetos-de-lei-deputado-roney-nemer-brasilia-df",
    destination: "/projetos-de-lei",
    permanent: true,
  },
  {
    source: "/obras-deputado-roney-nemer-brasilia-df",
    destination: "/obras",
    permanent: true,
  },
  {
    source: "/contato-deputado-roney-nemer-brasilia-df",
    destination: "/contato",
    permanent: true,
  },
  {
    source: "/mandato-participativo",
    destination: "/sobre",
    permanent: true,
  },
  { source: "/category/noticias", destination: "/noticias", permanent: true },
  { source: "/category/noticias/:path*", destination: "/noticias", permanent: true },
  { source: "/category/sem-categoria", destination: "/noticias", permanent: true },
  { source: "/category/sem-categoria/:path*", destination: "/noticias", permanent: true },
  // Posts legados → /noticias/[slug]
  {
    source: "/projeto-cria-conselho-federal-dos-bombeiros-civis",
    destination: "/noticias/projeto-cria-conselho-federal-dos-bombeiros-civis",
    permanent: true,
  },
  {
    source: "/lideres-comunitarios-sao-homenageados-na-camara-dos-deputados",
    destination: "/noticias/lideres-comunitarios-sao-homenageados-na-camara-dos-deputados",
    permanent: true,
  },
  {
    source: "/audiencia-discute-cercamento-de-predios-no-cruzeiro",
    destination: "/noticias/audiencia-discute-cercamento-de-predios-no-cruzeiro",
    permanent: true,
  },
  {
    source: "/revista-antenados-fala-sobre-importancia-do-ifb",
    destination: "/noticias/revista-antenados-fala-sobre-importancia-do-ifb",
    permanent: true,
  },
  {
    source: "/e-preciso-investir-no-ifb",
    destination: "/noticias/e-preciso-investir-no-ifb",
    permanent: true,
  },
  {
    source: "/seguranca-publica-do-df-e-tema-reunioes",
    destination: "/noticias/seguranca-publica-do-df-e-tema-reunioes",
    permanent: true,
  },
  {
    source: "/no-recanto-das-emas-a-saude-agoniza",
    destination: "/noticias/no-recanto-das-emas-a-saude-agoniza",
    permanent: true,
  },
  {
    source: "/votei-contra-mas-reforma-trabalhista-e-aprovada",
    destination: "/noticias/votei-contra-mas-reforma-trabalhista-e-aprovada",
    permanent: true,
  },
  {
    source: "/precisamos-respeitar-e-proteger-os-ciclistas",
    destination: "/noticias/precisamos-respeitar-e-proteger-os-ciclistas",
    permanent: true,
  },
  {
    source: "/deputado-roney-nemer-votou-contra-a-terceirizacao-irrestrita",
    destination: "/noticias/deputado-roney-nemer-votou-contra-a-terceirizacao-irrestrita",
    permanent: true,
  },
  {
    source: "/campanha-da-fraternidade-e-tema-de-sessao-solene",
    destination: "/noticias/campanha-da-fraternidade-e-tema-de-sessao-solene",
    permanent: true,
  },
  {
    source: "/curta-a-nossa-pagina-no-facebook",
    destination: "/noticias/curta-a-nossa-pagina-no-facebook",
    permanent: true,
  },
  {
    source: "/acompanhe-nossas-acoes-por-meio-da-pagina-no-facebook",
    destination: "/noticias/curta-a-nossa-pagina-no-facebook",
    permanent: true,
  },
  {
    source: "/sem-os-ataques-ao-servico-publico-plp-257-e-aprovado",
    destination: "/noticias/sem-os-ataques-ao-servico-publico-plp-257-e-aprovado",
    permanent: true,
  },
  {
    source: "/plp257-combate-as-medidas-que-e-prejudicam-os-servicos-publicos",
    destination: "/noticias/plp257-combate-as-medidas-que-e-prejudicam-os-servicos-publicos",
    permanent: true,
  },
  {
    source: "/substitutivo-aprovado-beneficia-a-populacao",
    destination: "/noticias/substitutivo-aprovado-beneficia-a-populacao",
    permanent: true,
  },
  {
    source: "/servidores-vencem-e-substitutivo-ao-plp-257-e-aprovado",
    destination: "/noticias/servidores-vencem-e-substitutivo-ao-plp-257-e-aprovado",
    permanent: true,
  },
  // Slugs numéricos legados
  { source: "/5983-2", destination: "/noticias", permanent: true },
  { source: "/5983-2/:path*", destination: "/noticias", permanent: true },
];
