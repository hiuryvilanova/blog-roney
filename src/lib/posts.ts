import importedPosts from "@/data/posts-imported.json";
import { noTravessao, noTravessaoHtml } from "@/lib/text-format";

export type PostCategory = "noticias" | "projetos" | "legislacao" | "comunidade";

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: PostCategory;
  categoryLabel: string;
  featured?: boolean;
  legacySlug?: string;
  imageUrl?: string;
}

export const categoryLabels: Record<PostCategory, string> = {
  noticias: "Notícias",
  projetos: "Projetos de Lei",
  legislacao: "Legislação",
  comunidade: "Comunidade",
};

function normalizePost(post: Post): Post {
  return {
    ...post,
    title: noTravessao(post.title),
    excerpt: noTravessao(post.excerpt),
    content: noTravessaoHtml(post.content),
  };
}

export const posts: Post[] = (importedPosts as Post[]).map(normalizePost);

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getFeaturedPosts(limit = 4): Post[] {
  const featured = posts.filter((p) => p.featured);
  const rest = posts.filter((p) => !p.featured);
  return [...featured, ...rest].slice(0, limit);
}

export function getPostsByCategory(category?: PostCategory): Post[] {
  if (!category) return [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return posts
    .filter((p) => p.category === category)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function formatPostDate(date: string): string {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(date + "T12:00:00"));
}
