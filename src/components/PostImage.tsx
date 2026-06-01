import Image from "next/image";

const gradients: Record<string, string> = {
  default: "from-[#0B3D2E] to-[#1a5c45]",
  projetos: "from-[#0B3D2E] to-[#2d6a4f]",
  comunidade: "from-[#1d3557] to-[#457b9d]",
  legislacao: "from-[#3d405b] to-[#6d6875]",
  noticias: "from-[#0B3D2E] to-[#40916c]",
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
      className={`flex h-full w-full items-end bg-gradient-to-br ${gradient} p-4 ${className}`}
      role="img"
      aria-label={`Ilustração: ${title}`}
    >
      <span className="line-clamp-2 text-sm font-medium text-white/90">{title}</span>
    </div>
  );
}
