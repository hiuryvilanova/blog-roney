"use client";

import { useMemo, useState } from "react";
import type { Indicacao } from "@/lib/indicacoes";
import { PaginationNav } from "./PaginationNav";

const PAGE_SIZE = 25;

interface IndicacoesListProps {
  items: Indicacao[];
  years: number[];
}

export function IndicacoesList({ items, years }: IndicacoesListProps) {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState<string>("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (year && String(item.year) !== year) return false;
      if (!q) return true;
      return (
        item.id.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });
  }, [items, query, year]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  function handleSearch(value: string) {
    setQuery(value);
    setPage(1);
  }

  function handleYear(value: string) {
    setYear(value);
    setPage(1);
  }

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-end">
        <div className="min-w-0 flex-1">
          <label htmlFor="busca-indicacoes" className="block text-sm font-medium">
            Buscar
          </label>
          <input
            id="busca-indicacoes"
            type="search"
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Número, região, escola, obra..."
            className="mt-1 min-h-11 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-base focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
          />
        </div>
        <div className="w-full md:w-44">
          <label htmlFor="ano-indicacoes" className="block text-sm font-medium">
            Ano
          </label>
          <select
            id="ano-indicacoes"
            value={year}
            onChange={(e) => handleYear(e.target.value)}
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
      </div>

      <p className="mt-4 text-sm text-[var(--color-muted)]">
        {filtered.length === items.length
          ? `${items.length} indicações parlamentares registradas`
          : `${filtered.length} de ${items.length} indicações`}
      </p>

      <ul className="mt-6 divide-y divide-[var(--color-border)]">
        {pageItems.map((item) => (
          <li key={`${item.id}-${item.description.slice(0, 40)}`} className="py-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-[var(--color-primary)]/10 px-2.5 py-0.5 font-mono text-sm font-semibold text-[var(--color-primary)]">
                {item.id}
              </span>
              <span className="text-xs text-[var(--color-muted)]">{item.year}</span>
            </div>
            <p className="mt-2 text-[var(--color-muted)] leading-relaxed">{item.description}</p>
          </li>
        ))}
      </ul>

      {pageItems.length === 0 && (
        <p className="py-12 text-center text-[var(--color-muted)]">
          Nenhuma indicação encontrada para os filtros selecionados.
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
