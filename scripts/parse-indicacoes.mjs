/**
 * Converte scripts/indicacoes-raw.txt → src/data/indicacoes.json
 * Formato: blocos IND-XXXX/AAAA + texto SUGERE...
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { noTravessao } from "./text-format.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rawPath = path.join(__dirname, "indicacoes-raw.txt");
const outPath = path.join(__dirname, "../src/data/indicacoes.json");

function normalize(text) {
  return noTravessao(
    text
      .replace(/\s+/g, " ")
      .replace(/\s+([,.;:])/g, "$1")
  );
}

function parse(raw) {
  const lines = raw.split(/\r?\n/);
  const items = [];
  let currentYear = null;
  let pendingId = null;
  let descLines = [];

  function flush() {
    if (!pendingId) return;
    const m = pendingId.match(/^IND-(\d+)\/(\d{4})$/i);
    const description = normalize(descLines.join(" "));
    if (description) {
      items.push({
        id: pendingId,
        number: m ? m[1] : pendingId,
        year: m ? parseInt(m[2], 10) : currentYear ?? 0,
        description,
      });
    }
    pendingId = null;
    descLines = [];
  }

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      if (pendingId && descLines.length) flush();
      continue;
    }

    if (/^\d{4}$/.test(trimmed)) {
      flush();
      currentYear = parseInt(trimmed, 10);
      continue;
    }

    const idMatch = trimmed.match(/^IND-\d+\/\d{4}$/i);
    if (idMatch) {
      flush();
      pendingId = trimmed.toUpperCase();
      continue;
    }

    if (pendingId) {
      descLines.push(trimmed);
    }
  }
  flush();

  // Remove duplicatas (ex.: IND-7724/2009 repetido)
  const seen = new Set();
  return items.filter((item) => {
    const key = `${item.id}|${item.description.slice(0, 80)}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

const raw = fs.readFileSync(rawPath, "utf8");
const items = parse(raw).sort((a, b) => b.year - a.year || b.number.localeCompare(a.number));

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(items, null, 0));

const byYear = items.reduce((acc, i) => {
  acc[i.year] = (acc[i.year] || 0) + 1;
  return acc;
}, {});

console.log(`✓ ${items.length} indicações → ${outPath}`);
console.log("Por ano:", byYear);
