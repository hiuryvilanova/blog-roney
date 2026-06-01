/**
 * Normalização de travessões (espelha src/lib/text-format.ts para scripts Node).
 */
export function noTravessao(text) {
  if (!text || typeof text !== "string") return text;

  const unified = text
    .replace(/&#8212;|&mdash;/gi, "\u2014")
    .replace(/&#8211;|&ndash;/gi, "\u2013")
    .replace(/—/g, "\u2014")
    .replace(/–/g, "\u2013");

  return unified
    .replace(/\s*\u2014\s*/g, ", ")
    .replace(/(\d)\s*\u2013\s*(\d)/g, "$1 a $2")
    .replace(/\s*\u2013\s*/g, ", ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

/** HTML: mesma regra, sem trim global */
export function noTravessaoHtml(html) {
  if (!html || typeof html !== "string") return html;

  const unified = html
    .replace(/&#8212;|&mdash;/gi, "\u2014")
    .replace(/&#8211;|&ndash;/gi, "\u2013")
    .replace(/—/g, "\u2014")
    .replace(/–/g, "\u2013");

  return unified
    .replace(/\s*\u2014\s*/g, ", ")
    .replace(/(\d)\s*\u2013\s*(\d)/g, "$1 a $2")
    .replace(/\s*\u2013\s*/g, ", ")
    .replace(/\s{2,}/g, " ");
}
