import { HeroCarousel } from "@/components/HeroCarousel";
import { buildHeroSlides } from "@/lib/hero-slides";
import type { Post } from "@/lib/posts";
import { posts } from "@/lib/posts";

interface HeroProps {
  featured?: Post;
  secondary?: Post[];
}

export function Hero(_props: HeroProps) {
  const slides = buildHeroSlides(posts);
  return <HeroCarousel slides={slides} />;
}
