import { candidatePhotos } from "@/lib/candidate-photos";
import type { Post } from "@/lib/posts";
import { siteConfig } from "@/lib/site";
import { noTravessao } from "@/lib/text-format";

export type HeroSlideVariant = "slate" | "warm" | "forest";

export interface HeroSlideSegment {
  text: string;
  /** Exibe como “tag” destacada (faixa amarela) */
  highlight?: boolean;
}

export interface HeroSlide {
  id: string;
  eyebrow?: string;
  segments: HeroSlideSegment[];
  subtitle?: string;
  href?: string;
  ctaLabel?: string;
  imageUrl?: string;
  imageAlt?: string;
  variant: HeroSlideVariant;
}

const variantGradients: Record<HeroSlideVariant, string> = {
  slate: "from-[#3d4d5c] via-[#4a6275] to-[#5a7388]",
  warm: "from-[#4a4335] via-[#5c5340] to-[#6d6450]",
  forest: "from-[#354238] via-[#45574a] to-[#556b5c]",
};

/** Cor central do gradiente — fusão entre texto e foto */
const variantBlendMid: Record<HeroSlideVariant, string> = {
  slate: "#4a6275",
  warm: "#5c5340",
  forest: "#45574a",
};

export function getHeroSlideGradient(variant: HeroSlideVariant): string {
  return variantGradients[variant];
}

export function getHeroSlideBlendMid(variant: HeroSlideVariant): string {
  return variantBlendMid[variant];
}

/** Normaliza texto do banner: sem travessão, frase com pontuação final */
function normalizeHeroCopy(text: string): string {
  const trimmed = noTravessao(text);
  if (!trimmed) return trimmed;
  if (/[.!?…]$/.test(trimmed)) return trimmed;
  return `${trimmed}.`;
}

const institutionalSlides: HeroSlide[] = [
  {
    id: "apresentacao",
    eyebrow: siteConfig.candidacy.full,
    segments: [
      { text: "Rôney Nemer: " },
      { text: "voz da população", highlight: true },
      { text: " no Distrito Federal." },
    ],
    subtitle:
      "Arquiteto, ex-deputado distrital e federal, ex-secretário de Obras e ex-presidente do Ibram. Trabalho sério pelo DF.",
    href: "/sobre",
    ctaLabel: "Conheça a trajetória",
    imageUrl: candidatePhotos.perfil.src,
    imageAlt: candidatePhotos.perfil.alt,
    variant: "slate",
  },
  {
    id: "mandato-compartilhado",
    segments: [
      { text: "Este mandato " },
      { text: "é compartilhado", highlight: true },
      { text: " com " },
      { text: "você", highlight: true },
      { text: "!" },
    ],
    subtitle:
      "Participe, envie demandas e acompanhe projetos de lei, obras, leis e indicações no Distrito Federal.",
    href: "/contato",
    ctaLabel: "Fale com Rôney",
    imageUrl: candidatePhotos.falando.src,
    imageAlt: candidatePhotos.falando.alt,
    variant: "warm",
  },
  {
    id: "trabalho-transparencia",
    segments: [
      { text: "Trabalho sério, " },
      { text: "transparência", highlight: true },
      { text: " e " },
      { text: "participação", highlight: true },
      { text: "." },
    ],
    subtitle:
      "Audiências públicas, indicações e proposições em defesa das comunidades do DF.",
    href: "/projetos-de-lei",
    ctaLabel: "Ver projetos de lei",
    imageUrl: candidatePhotos.reuniao.src,
    imageAlt: candidatePhotos.reuniao.alt,
    variant: "forest",
  },
  {
    id: "obras-legado",
    segments: [
      { text: "Centenas de " },
      { text: "obras", highlight: true },
      { text: " e " },
      { text: "serviço público", highlight: true },
      { text: "." },
    ],
    subtitle:
      "Entregas na Secretaria de Obras do GDF e mandatos no Legislativo federal e distrital.",
    href: "/obras",
    ctaLabel: "Ver obras",
    imageUrl: candidatePhotos.deLado.src,
    imageAlt: candidatePhotos.deLado.alt,
    variant: "slate",
  },
];

function slideFromPost(post: Post, variant: HeroSlideVariant): HeroSlide | null {
  if (!post.imageUrl) return null;

  const title = normalizeHeroCopy(post.title);
  const words = title.match(/\S+/g) ?? [];
  let segments: HeroSlideSegment[];

  if (words.length > 6) {
    const split = Math.max(3, Math.floor(words.length * 0.55));
    const head = words.slice(0, split).join(" ");
    const tail = words.slice(split).join(" ");
    segments = [
      { text: `${head} ` },
      { text: tail, highlight: true },
    ];
  } else if (words.length > 3) {
    const head = words.slice(0, 2).join(" ");
    const tail = words.slice(2).join(" ");
    segments = [
      { text: `${head} ` },
      { text: tail, highlight: true },
    ];
  } else {
    segments = [{ text: title, highlight: true }];
  }

  const excerpt = post.excerpt?.trim();
  const subtitle = excerpt ? normalizeHeroCopy(excerpt) : undefined;

  return {
    id: `post-${post.slug}`,
    eyebrow: post.categoryLabel,
    segments,
    subtitle,
    href: `/noticias/${post.slug}`,
    ctaLabel: "Ler notícia",
    imageUrl: post.imageUrl,
    imageAlt: post.title,
    variant,
  };
}

const postVariants: HeroSlideVariant[] = ["warm", "forest"];

/** Carrossel: slides com fotos do candidato + até 2 notícias recentes com imagem */
export function buildHeroSlides(posts: Post[]): HeroSlide[] {
  const withImage = posts
    .filter((p) => p.imageUrl)
    .sort((a, b) => b.date.localeCompare(a.date));

  const postSlides: HeroSlide[] = [];
  for (const post of withImage) {
    if (postSlides.length >= 2) break;
    const slide = slideFromPost(post, postVariants[postSlides.length % postVariants.length]!);
    if (slide) postSlides.push(slide);
  }

  return [...institutionalSlides, ...postSlides];
}

/** Velocidade da digitação e pausa de leitura no carrossel */
export const HERO_TYPEWRITER = {
  titleCharMs: 40,
  subtitleCharMs: 26,
  subtitleDelayMs: 200,
  /** Tempo com texto completo antes de trocar de slide */
  readPauseMs: 5500,
  /** Mínimo por slide (mesmo com textos curtos) */
  minSlideMs: 16000,
} as const;

/** Duração do slide: digitação + tempo para ler o texto inteiro */
export function getHeroSlideDisplayDuration(
  slide: HeroSlide,
  reduceMotion = false
): number {
  const { titleCharMs, subtitleCharMs, subtitleDelayMs, readPauseMs, minSlideMs } =
    HERO_TYPEWRITER;

  if (reduceMotion) {
    return minSlideMs;
  }

  const titleLen = slide.segments.reduce((n, s) => n + s.text.length, 0);
  const subtitleLen = slide.subtitle?.length ?? 0;
  const typingMs =
    titleLen * titleCharMs +
    (subtitleLen > 0 ? subtitleDelayMs + subtitleLen * subtitleCharMs : 0);

  return Math.max(minSlideMs, typingMs + readPauseMs);
}
