const TRAVESSAO_ENTITY = /&#8212;|&#8211;|&mdash;|&ndash;/gi;

function unifyTravessaoChars(text: string): string {
  return text
    .replace(TRAVESSAO_ENTITY, (entity) =>
      /8212|mdash/i.test(entity) ? "\u2014" : "\u2013"
    )
    .replace(/—/g, "\u2014")
    .replace(/–/g, "\u2013");
}

function applyTravessaoRules(text: string, trimEdges: boolean): string {
  const unified = unifyTravessaoChars(text);
  let result = unified
    .replace(/\s*\u2014\s*/g, ", ")
    .replace(/(\d)\s*\u2013\s*(\d)/g, "$1 a $2")
    .replace(/\s*\u2013\s*/g, ", ")
    .replace(/\s{2,}/g, " ");
  return trimEdges ? result.trim() : result;
}

/** Remove travessões (—, – e entidades HTML) em textos exibidos no site */
export function noTravessao(text: string): string {
  if (!text) return text;
  return applyTravessaoRules(text, true);
}

/** Mesma regra para HTML de posts (sem trim global) */
export function noTravessaoHtml(html: string): string {
  if (!html) return html;
  return applyTravessaoRules(html, false);
}

/** Intervalo de anos: "2003 a 2013" (sem travessão) */
export function formatYearRange(start: number, end: number): string {
  if (start === end) return String(start);
  return `${start} a ${end}`;
}
