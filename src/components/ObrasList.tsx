"use client";

import { useMemo, useState } from "react";
import {
  categoriaObraLabels,
  type Obra,
  type ObraCategoria,
} from "@/lib/obras";
import { PaginationNav } from "./PaginationNav";

const PAGE_SIZE = 20;

interface ObrasListProps {
  items: Obra[];
  regions: string[];
  categories: ObraCategoria[];
}

export function ObrasList({ items, regions, categories }: ObrasListProps) {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (region && item.region !== region) return false;
      if (category && item.category !== category) return false;
      if (!q) return true;
      return (
        item.description.toLowerCase().includes(q) ||
        item.region.toLowerCase().includes(q) ||
        categoriaObraLabels[item.category].toLowerCase().includes(q)
      );
    });
  }, [items, query, region, category]);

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
          <label htmlFor="busca-obra" className="block text-sm font-medium">
            Buscar
          </label>
          <input
            id="busca-obra"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              resetPage();
            }}
            placeholder="Região, hospital, quadra, avenida..."
            className="mt-1 min-h-11 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-base focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
          />
        </div>
        <div>
          <label htmlFor="regiao-obra" className="block text-sm font-medium">
            Região
          </label>
          <select
            id="regiao-obra"
            value={region}
            onChange={(e) => {
              setRegion(e.target.value);
              resetPage();
            }}
            className="mt-1 min-h-11 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2.5 text-base"
          >
            <option value="">Todas</option>
            {regions.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="cat-obra" className="block text-sm font-medium">
            Tipo
          </label>
          <select
            id="cat-obra"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              resetPage();
            }}
            className="mt-1 min-h-11 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2.5 text-base"
          >
            <option value="">Todos</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {categoriaObraLabels[cat]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mt-4 text-sm text-[var(--color-muted)]">
        {filtered.length === items.length
          ? `${items.length} obras registradas (período como Secretário de Obras do GDF)`
          : `${filtered.length} de ${items.length} obras`}
      </p>

      <ul className="mt-6 space-y-3">
        {pageItems.map((item) => (
          <li
            key={item.id}
            className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4"
          >
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="rounded-full bg-[var(--color-primary)]/10 px-2.5 py-0.5 font-medium text-[var(--color-primary)]">
                {item.region}
              </span>
              <span className="rounded-full bg-[var(--color-accent)]/20 px-2.5 py-0.5 text-[var(--color-primary-dark)]">
                {categoriaObraLabels[item.category]}
              </span>
              <span className="text-[var(--color-muted)]">{item.period}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
              {item.description}
            </p>
          </li>
        ))}
      </ul>

      {pageItems.length === 0 && (
        <p className="py-12 text-center text-[var(--color-muted)]">Nenhuma obra encontrada.</p>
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
