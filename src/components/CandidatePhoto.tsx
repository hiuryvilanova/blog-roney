import Image from "next/image";
import { candidatePhotos, type CandidatePhotoKey } from "@/lib/candidate-photos";

interface CandidatePhotoProps {
  photo: CandidatePhotoKey;
  className?: string;
  /** Preencher o container pai (requer position relative no pai) */
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
  sizes?: string;
}

export function CandidatePhoto({
  photo,
  className = "",
  fill,
  width,
  height,
  priority = false,
  sizes,
}: CandidatePhotoProps) {
  const { src, alt } = candidatePhotos[photo];

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes ?? "(max-width: 1024px) 100vw, 400px"}
        className={`object-cover object-top ${className}`}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width ?? 400}
      height={height ?? 500}
      priority={priority}
      sizes={sizes}
      className={className}
    />
  );
}
