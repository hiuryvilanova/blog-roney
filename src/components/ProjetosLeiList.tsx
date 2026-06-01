"use client";

import { useMemo, useState } from "react";
import { ProjetoLeiCard } from "@/components/ProjetoLeiCard";
import {
  categoriaLabels,
  formatProjetoId,
  isLeiAprovada,
  sortProjetos,
  type ProjetoCategoria,
  type ProjetoLei,
  type ProjetoSort,
} from "@/lib/projetos-lei";
import {
  filterInputClass,
  filterLabelClass,
  filterSelectClass,
  ListFilterBar,
  ListResultsCount,
} from "./acervo/ListFilterBar";
import { PaginationNav } from "./PaginationNav";

const PAGE_SIZE = 12;

interface ProjetosLeiListProps {
  items: ProjetoLei[];
  years: number[];
  categories: ProjetoCategoria[];
}

export function ProjetosLeiList({ items, years, categories }: ProjetosLeiListProps) {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("");
  const [category, setCategory] = useState("");
  const [onlyApproved, setOnlyApproved] = useState(false);
  const [sort, setSort] = useState<ProjetoSort>("recente");
  const [page, setPage] = useState(1);

  const topCategories = useMemo(() => {
    const counts = new Map<ProjetoCategoria, number>();
    for (const item of items) {
      counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([cat]) => cat);
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = items.filter((item) => {
      if (onlyApproved && !isLeiAprovada(item)) return false;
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
    return sortProjetos(list, sort);
  }, [items, query, year, category, onlyApproved, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const hasActiveFilters = Boolean(query || year || category || onlyApproved);

  function resetPage() {
    setPage(1);
  }

  function clearFilters() {
    setQuery("");
    setYear("");
    setCategory("");
    setOnlyApproved(false);
    setSort("recente");
    setPage(1);
  }

  function toggleCategory(cat: ProjetoCategoria) {
    setCategory((c) => (c === cat ? "" : cat));
    resetPage();
  }

  return (
    <div>
      <ListFilterBar>
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="lg:col-span-2">
            <label htmlFor="busca-pl" className={filterLabelClass}>
              Buscar no acervo
            </label>
            <input
              id="busca-pl"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                resetPage();
              }}
              placeholder="Número do PL, ementa ou tema (educação, saúde, transporte…)"
              className={filterInputClass}
            />
          </div>
          <div>
            <label htmlFor="ano-pl" className={filterLabelClass}>
              Ano
            </label>
            <select
              id="ano-pl"
              value={year}
              onChange={(e) => {
                setYear(e.target.value);
                resetPage();
              }}
              className={filterSelectClass}
            >
              <option value="">Todos os anos</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="ordem-pl" className={filterLabelClass}>
              Ordenar por
            </label>
            <select
              id="ordem-pl"
              value={sort}
              onChange={(e) => {
                setSort(e.target.value as ProjetoSort);
                resetPage();
              }}
              className={filterSelectClass}
            >
              <option value="recente">Mais recentes</option>
              <option value="antigo">Mais antigos</option>
              <option value="id">Número do projeto</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setOnlyApproved((v) => !v);
              resetPage();
            }}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              onlyApproved
                ? "bg-[var(--color-accent)] text-[var(--color-on-accent)]"
                : "border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-muted)] hover:border-[var(--color-accent)]/40"
            }`}
            aria-pressed={onlyApproved}
          >
            Somente leis aprovadas
          </button>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="rounded-full px-3 py-1.5 text-xs font-medium text-[var(--color-primary)] underline-offset-2 hover:underline"
            >
              Limpar filtros
            </button>
          )}
        </div>

        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
            Temas frequentes
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {topCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => toggleCategory(cat)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                  category === cat
                    ? "bg-[var(--color-primary)] text-white"
                    : "border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-muted)] hover:border-[var(--color-primary)]/25"
                }`}
                aria-pressed={category === cat}
              >
                {categoriaLabels[cat]}
              </button>
            ))}
          </div>
        </div>
      </ListFilterBar>

      <ListResultsCount
        filtered={filtered.length}
        total={items.length}
        singular="projeto"
        plural="projetos"
      />

      {pageItems.length > 0 ? (
        <ul className="mt-6 grid gap-5 py-2 sm:grid-cols-2" role="list">
          {pageItems.map((item) => (
            <li key={`${item.code}-${item.number}`} className="min-w-0">
              <ProjetoLeiCard item={item} emphasized={isLeiAprovada(item)} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed border-[var(--color-border)] bg-[var(--color-surface-alt)] py-14 text-center">
          <p className="text-[var(--color-muted)]">Nenhum projeto encontrado com esses filtros.</p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="mt-3 text-sm font-semibold text-[var(--color-primary)] hover:underline"
            >
              Limpar filtros e ver todos
            </button>
          )}
        </div>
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
