/**
 * Importa os 16 posts do WordPress legado para src/data/posts-imported.json
 * Uso: node scripts/import-from-wordpress.mjs
 */
import fs from "fs";
import { noTravessao, noTravessaoHtml } from "./text-format.mjs";

const WP = "https://www.roneynemer.com.br/wp-json/wp/v2/posts";

const slugs = [
  { slug: "projeto-cria-conselho-federal-dos-bombeiros-civis", wp: "projeto-cria-conselho-federal-dos-bombeiros-civis", category: "projetos", featured: true, titleFallback: "Projeto cria Conselho Federal dos Bombeiros Civis" },
  { slug: "lideres-comunitarios-sao-homenageados-na-camara-dos-deputados", wp: "lideres-comunitarios-sao-homenageados-na-camara-dos-deputados", category: "comunidade", featured: true },
  { slug: "audiencia-discute-cercamento-de-predios-no-cruzeiro", wp: "audiencia-discute-cercamento-de-predios-no-cruzeiro", category: "noticias" },
  { slug: "revista-antenados-fala-sobre-importancia-do-ifb", wp: "revista-antenados-fala-sobre-importancia-do-ifb-e-ressalta-trabalho-do-deputado-roney-nemer", category: "noticias" },
  { slug: "e-preciso-investir-no-ifb", wp: "e-preciso-investir-no-ifb", category: "noticias" },
  { slug: "seguranca-publica-do-df-e-tema-reunioes", wp: "seguranca-publica-do-df-e-tema-reunioes", category: "noticias" },
  { slug: "no-recanto-das-emas-a-saude-agoniza", wp: "no-recanto-das-emas-a-saude-agoniza", category: "noticias" },
  { slug: "votei-contra-mas-reforma-trabalhista-e-aprovada", wp: "votei-contra-mas-reforma-trabalhista-e-aprovada", category: "legislacao" },
  { slug: "precisamos-respeitar-e-proteger-os-ciclistas", wp: "precisamos-respeitar-e-proteger-os-ciclistas", category: "noticias" },
  { slug: "deputado-roney-nemer-votou-contra-a-terceirizacao-irrestrita", wp: "deputado-roney-nemer-votou-contra-a-terceirizacao-irrestrita", category: "legislacao" },
  { slug: "campanha-da-fraternidade-e-tema-de-sessao-solene", wp: "campanha-da-fraternidade-e-tema-de-sessao-solene", category: "comunidade" },
  { slug: "curta-a-nossa-pagina-no-facebook", wp: "acompanhe-nossas-acoes-por-meio-da-pagina-no-facebook", category: "noticias" },
  { slug: "sem-os-ataques-ao-servico-publico-plp-257-e-aprovado", wp: "sem-os-ataques-ao-servico-publico-plp-257-e-aprovado", category: "legislacao" },
  { slug: "plp257-combate-as-medidas-que-e-prejudicam-os-servicos-publicos", wp: "plp257-combate-as-medidas-que-e-prejudicam-os-servicos-publicos", category: "legislacao" },
  { slug: "substitutivo-aprovado-beneficia-a-populacao", wp: "substitutivo-aprovado-beneficia-a-populacao", category: "legislacao" },
  { slug: "servidores-vencem-e-substitutivo-ao-plp-257-e-aprovado", wp: "servidores-vencem-e-substitutivo-ao-plp-257-e-aprovado", category: "legislacao", featured: true },
];

const labels = {
  noticias: "Notícias",
  projetos: "Projetos de Lei",
  legislacao: "Legislação",
  comunidade: "Comunidade",
};

function stripHtml(html) {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function sanitize(html) {
  return noTravessaoHtml(
    html
      .replace(/http:\/\//gi, "https://")
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/\[\/?\w+[^\]]*\]/g, "")
      .trim()
  );
}

function excerptFrom(html, max = 200) {
  const t = stripHtml(html);
  if (t.length <= max) return t;
  return t.slice(0, max).replace(/\s+\S*$/, "") + "…";
}

let all = [];
for (let page = 1; page <= 5; page++) {
  const r = await fetch(`${WP}?per_page=100&page=${page}&_embed`);
  if (!r.ok) break;
  const data = await r.json();
  if (!data.length) break;
  all = all.concat(data);
}

const map = new Map(all.map((p) => [p.slug, p]));

const imported = slugs.map(({ slug, wp, category, featured, titleFallback }) => {
  const p = map.get(wp);
  if (!p) throw new Error(`Post não encontrado: ${wp}`);
  let title = noTravessao(stripHtml(p.title?.rendered ?? ""));
  if (!title && titleFallback) title = noTravessao(titleFallback);
  const content = sanitize(p.content.rendered);
  const ex = noTravessao(
    p.excerpt?.rendered
      ? stripHtml(sanitize(p.excerpt.rendered))
      : excerptFrom(content)
  );
  const img = p._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
  return {
    slug,
    title,
    excerpt: ex.slice(0, 220),
    content,
    date: p.date.slice(0, 10),
    category,
    categoryLabel: labels[category],
    featured: !!featured,
    legacySlug: wp !== slug ? wp : undefined,
    imageUrl: img ? img.replace(/^http:/, "https:") : undefined,
  };
});

const out = new URL("../src/data/posts-imported.json", import.meta.url);
fs.writeFileSync(out, JSON.stringify(imported, null, 2));
console.log(`✓ ${imported.length} posts gravados em src/data/posts-imported.json`);
