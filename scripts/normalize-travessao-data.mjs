/**
 * Remove travessões dos JSON de conteúdo (grava na origem).
 * Uso: node scripts/normalize-travessao-data.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { noTravessao, noTravessaoHtml } from "./text-format.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, "../src/data");

function hasTravessao(text) {
  return /—|–|\u2013|\u2014|&#8211;|&#8212;|&ndash;|&mdash;/i.test(text);
}

function normalizeIndicacoes(data) {
  return data.map((item) => ({
    ...item,
    description: noTravessao(item.description),
  }));
}

function normalizeObras(data) {
  return {
    intro: noTravessao(data.intro),
    obras: data.obras.map((obra) => ({
      ...obra,
      description: noTravessao(obra.description),
    })),
  };
}

function normalizeProjetosLei(data) {
  return data.map((item) => ({
    ...item,
    ementa: noTravessao(item.ementa),
  }));
}

function normalizePosts(data) {
  return data.map((post) => ({
    ...post,
    title: noTravessao(post.title),
    excerpt: noTravessao(post.excerpt),
    content: noTravessaoHtml(post.content),
  }));
}

const jobs = [
  {
    file: "indicacoes.json",
    transform: normalizeIndicacoes,
    parse: (raw) => JSON.parse(raw),
  },
  {
    file: "obras.json",
    transform: normalizeObras,
    parse: (raw) => JSON.parse(raw),
  },
  {
    file: "projetos-lei.json",
    transform: normalizeProjetosLei,
    parse: (raw) => JSON.parse(raw),
  },
  {
    file: "posts-imported.json",
    transform: normalizePosts,
    parse: (raw) => JSON.parse(raw),
  },
];

let totalFixed = 0;

for (const { file, transform, parse } of jobs) {
  const filePath = path.join(dataDir, file);
  const raw = fs.readFileSync(filePath, "utf8");
  const hadBefore = hasTravessao(raw);
  const data = parse(raw);
  const next = transform(data);
  const out = JSON.stringify(next, null, file === "projetos-lei.json" ? 2 : 0);
  const hadAfter = hasTravessao(out);
  fs.writeFileSync(filePath, out + (file === "projetos-lei.json" ? "\n" : ""));
  if (hadBefore) totalFixed += 1;
  console.log(
    `${file}: ${hadBefore ? "atualizado" : "sem travessão"}${hadAfter ? " (AVISO: ainda há travessão)" : ""}`
  );
}

console.log(`\nArquivos com travessão corrigidos: ${totalFixed}`);
