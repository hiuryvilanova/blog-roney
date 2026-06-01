/** Fotos oficiais do candidato (public/candidate) */
export const candidatePhotos = {
  perfil: {
    src: "/candidate/perfil.png",
    alt: "Rôney Nemer, retrato oficial",
    /** Foco no hero (retrato — rosto e tronco visíveis) */
    heroObjectPosition: "50% 38%",
  },
  falando: {
    src: "/candidate/falando.png",
    alt: "Rôney Nemer falando em audiência pública",
    heroObjectPosition: "42% 32%",
  },
  reuniao: {
    src: "/candidate/reuniao.png",
    alt: "Rôney Nemer em reunião com lideranças e comunidade",
    heroObjectPosition: "48% 35%",
  },
  deLado: {
    src: "/candidate/de-lado.png",
    alt: "Rôney Nemer em sessão de trabalho legislativo",
    heroObjectPosition: "55% 28%",
  },
} as const;

const heroPositionBySrc = Object.fromEntries(
  Object.values(candidatePhotos).map((p) => [p.src, p.heroObjectPosition])
) as Record<string, string>;

export function getCandidateHeroObjectPosition(src: string): string | undefined {
  return heroPositionBySrc[src];
}

export type CandidatePhotoKey = keyof typeof candidatePhotos;

export const defaultOgImage = `${candidatePhotos.perfil.src}`;
