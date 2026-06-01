/**
 * Converte scripts/obras-raw.txt → src/data/obras.json
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { noTravessao } from "./text-format.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rawPath = path.join(__dirname, "obras-raw.txt");
const outPath = path.join(__dirname, "../src/data/obras.json");

const REGIONS = [
  "Recanto das Emas",
  "Ceilândia",
  "Samambaia",
  "Santa Maria",
  "São Sebastião",
  "Taguatinga",
  "Planaltina",
  "Brazlândia",
  "Sobradinho",
  "Riacho Fundo",
  "Águas Claras",
  "Gama",
  "Paranoá",
  "Brasília",
  "Plano Piloto",
  "Asa Sul",
  "Asa Norte",
  "Lago Sul",
  "Guará",
  "Sobradinho II",
];

function normalize(text) {
  return noTravessao(text.replace(/\s+/g, " "));
}

function detectRegion(text) {
  const lower = text.toLowerCase();
  for (const r of REGIONS) {
    if (lower.includes(r.toLowerCase())) return r;
  }
  if (lower.includes("plano piloto") || lower.includes("sqs ") || lower.includes("sqn "))
    return "Brasília";
  return "Distrito Federal";
}

function detectCategory(text) {
  const lower = text.toLowerCase();
  if (/hospital|centro de saúde|posto de saúde|saúde|hmib|policlínica/.test(lower))
    return "saude";
  if (/drenagem|boca de lobo|galeria/.test(lower)) return "drenagem";
  if (/pavimenta|asfáltic|meios-fios|calçada|recapeamento/.test(lower)) return "pavimentacao";
  if (/projeto executivo|elaboração de projeto|ante projeto|projeto básico/.test(lower))
    return "projeto";
  if (/reforma|recuperação emergencial/.test(lower)) return "reforma";
  if (/plantio de grama|praça|parque|quadra poliesportiva|urbanização|pergolado|ajardinamento/.test(lower))
    return "urbanizacao";
  if (/palácio|buriti|concha acústica|detran|presídio|biblioteca|restaurante comunitário|creche/.test(lower))
    return "equipamentos";
  return "outros";
}

const raw = fs.readFileSync(rawPath, "utf8");
const introMarker = "Confira algumas obras";
const introIdx = raw.indexOf(introMarker);
let intro = "";
let body = raw;

if (introIdx >= 0) {
  const afterIntro = raw.indexOf("\n", introIdx);
  const firstObra = raw.search(/Construção de|Execução de|Elaboração de|Pavimentação|Recuperação|Reforma|Dar cobertura|LOTE \d|Implantação|Serviços de|Obras de|Complementação|Recursos destinados|Demarcação|Projetos|Instalação|Ampliação|Construção do|Urbanização|Drenagem|Fornecimento|Realização|Contratação/i);
  intro = raw.slice(0, firstObra > 0 ? firstObra : afterIntro).replace(introMarker, introMarker).trim();
  body = raw.slice(firstObra > 0 ? firstObra : afterIntro);
}

const lines = body
  .split(/\n+/)
  .map((l) => normalize(l))
  .filter((l) => l.length > 25);

const seen = new Set();
const obras = [];

for (const description of lines) {
  const key = description.toLowerCase().slice(0, 120);
  if (seen.has(key)) continue;
  seen.add(key);
  obras.push({
    id: `obra-${obras.length + 1}`,
    description,
    region: detectRegion(description),
    category: detectCategory(description),
    period: "2003-2006",
  });
}

const introClean = normalize(
  intro ||
    "Em dezembro de 2003 o deputado Rôney Nemer licenciou-se na CLDF e assumiu a secretaria de obras do DF, levando benfeitorias e benefícios para toda a população do DF."
);

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(
  outPath,
  JSON.stringify({ intro: introClean, obras }, null, 0)
);

console.log(`✓ ${obras.length} obras → ${outPath}`);
const byCat = {};
for (const o of obras) byCat[o.category] = (byCat[o.category] || 0) + 1;
console.log("Por categoria:", byCat);
