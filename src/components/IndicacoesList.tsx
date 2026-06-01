"use client";

import { useMemo, useState } from "react";
import type { Indicacao } from "@/lib/indicacoes";
import {
  filterInputClass,
  filterLabelClass,
  filterSelectClass,
  ListFilterBar,
  ListResultsCount,
} from "./acervo/ListFilterBar";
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
      <ListFilterBar>
        <div className="flex flex-col gap-4 md:flex-row md:items-end">
          <div className="min-w-0 flex-1">
            <label htmlFor="busca-indicacoes" className={filterLabelClass}>
              Buscar
            </label>
            <input
              id="busca-indicacoes"
              type="search"
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Número, região, escola, obra..."
              className={filterInputClass}
            />
          </div>
          <div className="w-full md:w-44">
            <label htmlFor="ano-indicacoes" className={filterLabelClass}>
              Ano
            </label>
            <select
              id="ano-indicacoes"
              value={year}
              onChange={(e) => handleYear(e.target.value)}
              className={filterSelectClass}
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
      </ListFilterBar>

      <ListResultsCount
        filtered={filtered.length}
        total={items.length}
        singular="indicação"
        plural="indicações"
      />

      <ul className="mt-6 space-y-3" role="list">
        {pageItems.map((item) => (
          <li
            key={`${item.id}-${item.description.slice(0, 40)}`}
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-[var(--color-surface-alt)] px-2.5 py-0.5 font-mono text-sm font-semibold text-[var(--color-primary)]">
                {item.id}
              </span>
              <span className="rounded-full bg-[var(--color-accent-muted)] px-2.5 py-0.5 text-xs font-medium text-[var(--color-accent-foreground)]">
                {item.year}
              </span>
            </div>
            <p className="mt-2 leading-relaxed text-[var(--color-muted)]">{item.description}</p>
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
