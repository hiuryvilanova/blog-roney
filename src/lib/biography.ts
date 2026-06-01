/** Biografia oficial (texto fornecido pelo gabinete) */
export const biography = {
  hero: {
    eyebrow: "Pré-candidato a Deputado Distrital · DF",
    title: "Sobre Rôney Nemer",
    lead:
      "Mineiro de Viçosa, arquiteto pela UnB e brasiliense desde 1978. Mais de três décadas dedicadas às famílias do Distrito Federal, do planejamento urbano e da administração regional ao Legislativo e ao comando de autarquias e secretarias do GDF.",
    summary:
      "Três mandatos na Câmara Legislativa, centenas de obras como secretário de Obras, mandato na Câmara dos Deputados (2015 a 2019) e presidência do Instituto Brasília Ambiental até março de 2026.",
    highlights: [
      { label: "Servidor público", period: "Desde 1991", anchor: "bio-Servidor-público-e-arquiteto-urbanista-da-Novacap" },
      { label: "Deputado distrital", period: "2002 · 2006 · 2010", anchor: "bio-Deputado-distrital-(CLDF)" },
      { label: "Deputado federal", period: "2015 a 2019", anchor: "bio-Deputado-federal" },
      { label: "Presidente do Ibram", period: "2023 a mar. 2026", anchor: "bio-Presidente-do-Instituto-Brasília-Ambiental-(Ibram)" },
    ] as const,
    jumpLinks: [
      { label: "Linha do tempo", href: "#linha-do-tempo" },
      { label: "Executivo", href: "#resumo-executivo" },
      { label: "Legislativo", href: "#resumo-legislativo" },
    ] as const,
  },
  lead:
    "Mineiro de Viçosa, Rôney Nemer chegou ao Distrito Federal em 1978 e, desde então, constrói uma trajetória de trabalho, serviço público e dedicação às famílias do DF, no Executivo, na administração regional e no Legislativo federal e distrital.",
  origin: {
    title: "Origens e formação",
    paragraphs: [
      "Sou mineiro de Viçosa e vim morar no DF em 1978, quando comecei a escrever minha história com Brasília. Meu primeiro emprego foi como feirante na Ceasa, depois como concursado do Ministério da Agricultura e, em seguida, como estagiário no Prodasen.",
      "Aos poucos me estabeleci e trouxe meus pais para morar aqui também. Lutei com muitas dificuldades para vencer, pois meu maior sonho era ser arquiteto, o que realizei após me formar em Arquitetura e Urbanismo pela UnB, em 1988.",
      "Por concurso público, ingressei no Governo do Distrito Federal em 1991, na carreira de fiscalização de atividades urbanas. De lá pra cá, ocupei várias funções públicas no governo.",
    ],
  },
  timeline: [
    {
      title: "Servidor público e arquiteto urbanista da Novacap",
      period: "1991 em diante",
      paragraphs: [
        "Em 1991, ingressei no GDF como fiscal de atividades urbanas e atuei na Novacap como arquiteto urbanista. Na fábrica de argamassa da empresa e no grupo de assentamento, participei do planejamento de bairros como Veredas de Brazlândia, Expansão de Planaltina, Paranoá, Recanto das Emas, Riacho Fundo, Riacho Fundo II, Santa Maria, São Sebastião, Sobradinho II e Varjão.",
        "Como coordenador de implantação e projetos do GDF, coordenei o assentamento do Recanto das Emas (1993 a 1997) e a revitalização do Parque da Cidade (1999).",
      ],
    },
    {
      title: "Administrador regional",
      period: "2000 a 2002",
      paragraphs: [
        "De 2000 a 2001, fui administrador regional de Samambaia, onde construí o restaurante comunitário, implantei a Avenida das Palmeiras e os calçadões, uma opção de lazer dos moradores.",
        "De 2001 a 2002, fui administrador do Recanto das Emas, onde implantei iluminação pública e construí brinquedotecas, quadras poliesportivas, praças e outras entregas.",
        "Nestas duas cidades, asfaltei várias quadras, atendi a comunidade aos sábados, domingos e feriados na administração itinerante, ouvindo as pessoas e realizando serviços essenciais.",
      ],
    },
    {
      title: "Deputado distrital (CLDF)",
      period: "Legislaturas de 2002, 2006 e 2010",
      paragraphs: [
        "Fui eleito e reeleito para três mandatos consecutivos na Câmara Legislativa do Distrito Federal. Apresentei 1.382 proposições: 94 projetos de lei (dos quais 32 se tornaram leis); 4 projetos de lei complementar; 114 projetos de decretos legislativos; 800 indicações sugerindo ao governo obras e serviços para todas as cidades; 66 moções de apoio a servidores públicos, categorias profissionais e lideranças comunitárias; além de 260 requerimentos para realização de sessões solenes e audiências públicas.",
        "Apresentei centenas de emendas ao orçamento destinando recursos para melhorias na saúde, educação, transportes, segurança, obras, cultura, lazer e para geração de novos postos de trabalho. Além dessas ações, participei de todas as discussões no legislativo.",
      ],
      stats: [
        { value: "1.382", label: "proposições apresentadas" },
        { value: "32", label: "leis aprovadas" },
        { value: "800", label: "indicações" },
        { value: "260", label: "requerimentos (sessões e audiências)" },
      ],
    },
    {
      title: "Secretário de Obras do GDF",
      period: "2003 a 2006",
      paragraphs: [
        "Em dezembro de 2003, licenciei-me na CLDF e assumi a Secretaria de Obras do Distrito Federal. Até março de 2006, conduzimos centenas de obras de infraestrutura por todo o DF, de grande, médio e pequeno porte, com o apoio da população, das lideranças comunitárias e dos prefeitos de quadra.",
        "O acervo dessas entregas está disponível na página Obras deste site.",
      ],
    },
    {
      title: "Presidente da Brasiliatur",
      period: "2009",
      paragraphs: [
        "Dirigi temporariamente a Brasiliatur, empresa de turismo do Distrito Federal, contribuindo para a gestão e o fortalecimento das ações de promoção turística da capital.",
      ],
    },
    {
      title: "Deputado federal",
      period: "2015 a 2019",
      paragraphs: [
        "Eleito em 2014 com 82.594 votos, exerci mandato na Câmara dos Deputados na legislatura de 2015 a 2019, representando o Distrito Federal. Na Câmara, continuei a defender a família, o serviço público de qualidade e o desenvolvimento equilibrado do DF.",
      ],
      highlight: "82.594 votos em 2014 · legislatura 2015 a 2019",
    },
    {
      title: "Presidente do Instituto Brasília Ambiental (Ibram)",
      period: "Março de 2023 a março de 2026",
      paragraphs: [
        "Assumi a presidência da autarquia ambiental do DF em março de 2023 e permaneci no cargo até 31 de março de 2026, quando me desincompatibilizei para disputar as eleições, seguindo o compromisso com a vida pública e com as prioridades da população.",
      ],
    },
  ],
  executiveCareer: {
    title: "Cargos no Executivo e Administração Pública",
    items: [
      {
        role: "Presidente do Instituto Brasília Ambiental (Ibram)",
        period: "Mar. 2023 a 31 mar. 2026",
        description:
          "Presidiu a autarquia ambiental do DF; desincompatibilizou-se em 31/03/2026 para disputar as eleições.",
      },
      {
        role: "Presidente da Brasiliatur",
        period: "2009",
        description: "Dirigiu temporariamente a empresa de turismo do Distrito Federal.",
      },
      {
        role: "Secretário de Obras do GDF",
        period: "Dez. 2003 a mar. 2006",
        description:
          "Conduziu centenas de obras de infraestrutura em todo o Distrito Federal.",
      },
      {
        role: "Administrador regional de Samambaia",
        period: "2000 a 2001",
        description:
          "Entregas em urbanização, restaurante comunitário e lazer na região administrativa.",
      },
      {
        role: "Administrador regional do Recanto das Emas",
        period: "2001 a 2002",
        description:
          "Iluminação pública, brinquedotecas, quadras poliesportivas, praças e atendimento itinerante à comunidade.",
      },
      {
        role: "Coordenador de implantação e projetos do GDF",
        period: "1993 a 1999",
        description:
          "Coordenou o assentamento do Recanto das Emas (1993 a 1997) e a revitalização do Parque da Cidade (1999).",
      },
      {
        role: "Servidor público efetivo do GDF",
        period: "Desde 1991",
        description:
          "Ingressou como fiscal de atividades urbanas; atuou como arquiteto urbanista na Novacap.",
      },
    ],
  },
  electedMandates: {
    title: "Mandatos eletivos (Poder Legislativo)",
    items: [
      {
        role: "Deputado federal pelo Distrito Federal",
        period: "2015 a 2019",
        description:
          "Mandato na Câmara dos Deputados (eleito em 2014, com 82.594 votos).",
      },
      {
        role: "Deputado distrital (CLDF)",
        period: "2002, 2006 e 2010",
        description:
          "Três mandatos consecutivos na Câmara Legislativa do Distrito Federal.",
      },
    ],
  },
  mission: {
    title: "Defesa dos interesses da população",
    paragraphs: [
      "Todas as ações que desenvolvo, seja em forma de projetos de lei, indicações, emendas, gestão pública ou em defesa das categorias de servidores, tiveram por objetivo garantir um futuro melhor para as famílias do DF.",
      "O nosso gabinete estará sempre de portas abertas a todos os que, assim como eu, estejam dispostos a arregaçar as mangas e trabalhar em busca de um Distrito Federal mais justo e com mais qualidade de vida.",
    ],
  },
  signature: "Rôney Nemer",
} as const;
