import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";
import { siteConfig } from "@/lib/site";

const staticPages = [
  "",
  "/sobre",
  "/noticias",
  "/leis",
  "/indicacoes",
  "/projetos-de-lei",
  "/obras",
  "/galeria",
  "/agenda",
  "/imprensa",
  "/contato",
  "/privacidade",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;

  const staticEntries: MetadataRoute.Sitemap = staticPages.map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" || path === "/noticias" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${base}/noticias/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...staticEntries, ...postEntries];
}
