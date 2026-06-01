import Image from "next/image";

const gradients: Record<string, string> = {
  default: "from-[#e8e8e4] to-[#d4d4ce]",
  projetos: "from-[#ebe8e0] to-[#d8d2c4]",
  comunidade: "from-[#ebe9e2] to-[#ddd6c8]",
  legislacao: "from-[#e6e6e2] to-[#d0d0ca]",
  noticias: "from-[#f0ede4] to-[#e0d9c8]",
};

function hashSlug(slug: string): keyof typeof gradients {
  const keys = Object.keys(gradients) as (keyof typeof gradients)[];
  let h = 0;
  for (let i = 0; i < slug.length; i++) h += slug.charCodeAt(i);
  return keys[h % keys.length] ?? "default";
}

interface PostImageProps {
  slug: string;
  title: string;
  imageUrl?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

export function PostImage({
  slug,
  title,
  imageUrl,
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  className = "",
}: PostImageProps) {
  if (imageUrl) {
    return (
      <Image
        src={imageUrl}
        alt={title}
        fill
        className={`object-cover ${className}`}
        sizes={sizes}
        priority={priority}
      />
    );
  }

  const gradient = gradients[hashSlug(slug)];

  return (
    <div
      className={`relative flex h-full w-full items-end bg-gradient-to-br ${gradient} p-4 ${className}`}
      role="img"
      aria-label={`Ilustração: ${title}`}
    >
      <span
        className="absolute left-0 top-0 h-0.5 w-12 bg-[var(--color-accent)]/80"
        aria-hidden="true"
      />
      <span className="line-clamp-2 text-sm font-medium text-[var(--color-muted)]">{title}</span>
    </div>
  );
}
