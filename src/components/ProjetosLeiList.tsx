"use client";

import { useMemo, useState } from "react";
import {
  categoriaLabels,
  formatProjetoId,
  isLeiAprovada,
  type ProjetoCategoria,
  type ProjetoLei,
} from "@/lib/projetos-lei";
import { PaginationNav } from "./PaginationNav";

const PAGE_SIZE = 20;

interface ProjetosLeiListProps {
  items: ProjetoLei[];
  years: number[];
  categories: ProjetoCategoria[];
}

export function ProjetosLeiList({ items, years, categories }: ProjetosLeiListProps) {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (year && String(item.year) !== year) return false;
      if (category && item.category !== category) return false;
      if (!q) return true;
      const id = formatProjetoId(item).toLowerCase();
      return (
        id.includes(q) ||
        item.ementa.toLowerCase().includes(q) ||
        categoriaLabels[item.category].toLowerCase().includes(q)
      );
    });
  }, [items, query, year, category]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  function resetPage() {
    setPage(1);
  }

  return (
    <div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <div className="md:col-span-2 lg:col-span-1">
          <label htmlFor="busca-pl" className="block text-sm font-medium">
            Buscar
          </label>
          <input
            id="busca-pl"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              resetPage();
            }}
            placeholder="Número, ementa, tema..."
            className="mt-1 min-h-11 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-base focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
          />
        </div>
        <div>
          <label htmlFor="ano-pl" className="block text-sm font-medium">
            Ano
          </label>
          <select
            id="ano-pl"
            value={year}
            onChange={(e) => {
              setYear(e.target.value);
              resetPage();
            }}
            className="mt-1 min-h-11 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2.5 text-base"
          >
            <option value="">Todos</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="cat-pl" className="block text-sm font-medium">
            Categoria
          </label>
          <select
            id="cat-pl"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              resetPage();
            }}
            className="mt-1 min-h-11 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2.5 text-base"
          >
            <option value="">Todas</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {categoriaLabels[cat]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mt-4 text-sm text-[var(--color-muted)]">
        {filtered.length === items.length
          ? `${items.length} projetos no acervo`
          : `${filtered.length} de ${items.length} projetos`}
      </p>

      <ul className="mt-6 space-y-4">
        {pageItems.map((item) => {
          const lei = isLeiAprovada(item);
          return (
          <li
            key={`${item.code}-${item.number}`}
            className={
              lei
                ? "rounded-xl border-2 border-[var(--color-accent)] bg-[var(--color-accent)]/8 p-5 shadow-sm"
                : "rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
            }
          >
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-md px-2.5 py-0.5 font-mono text-sm font-semibold ${
                  lei
                    ? "bg-[var(--color-accent)] text-[var(--color-primary-dark)]"
                    : "bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
                }`}
              >
                {formatProjetoId(item)}
              </span>
              <span className="text-xs text-[var(--color-muted)]">{item.year}</span>
              {lei && (
                <span className="rounded-full bg-[var(--color-accent)]/30 px-2 py-0.5 text-xs font-semibold text-[var(--color-primary-dark)]">
                  Lei aprovada
                </span>
              )}
            </div>
            <p className="mt-1 text-xs font-medium text-[var(--color-accent)]">
              {categoriaLabels[item.category]}
            </p>
            <p className="mt-2 text-[var(--color-muted)] leading-relaxed">{item.ementa}</p>
          </li>
          );
        })}
      </ul>

      {pageItems.length === 0 && (
        <p className="py-12 text-center text-[var(--color-muted)]">
          Nenhum projeto encontrado.
        </p>
      )}

      <PaginationNav
        currentPage={currentPage}
        totalPages={totalPages}
        onPrevious={() => setPage((p) => p - 1)}
        onNext={() => setPage((p) => p + 1)}
      />
    </div>
  );
}
