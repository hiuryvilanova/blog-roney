"use client";

import { useMemo, useState } from "react";
import { ProjetoLeiCard } from "@/components/ProjetoLeiCard";
import type { ProjetoLei } from "@/lib/projetos-lei";
import {
  filterInputClass,
  filterLabelClass,
  ListFilterBar,
  ListResultsCount,
} from "./acervo/ListFilterBar";
import { PaginationNav } from "./PaginationNav";

const PAGE_SIZE = 10;

interface LeisListProps {
  items: ProjetoLei[];
}

export function LeisList({ items }: LeisListProps) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.ementa.toLowerCase().includes(q) ||
        item.number.toLowerCase().includes(q) ||
        String(item.year).includes(q)
    );
  }, [items, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  return (
    <div>
      <ListFilterBar>
        <div>
          <label htmlFor="busca-leis" className={filterLabelClass}>
            Buscar lei
          </label>
          <input
            id="busca-leis"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Número, ementa, ano..."
            className={filterInputClass}
          />
        </div>
      </ListFilterBar>

      <ListResultsCount
        filtered={filtered.length}
        total={items.length}
        singular="lei"
        plural="leis"
      />

      <ul className="mt-6 space-y-4" role="list">
        {pageItems.map((item) => (
          <li key={`${item.code}-${item.number}`}>
            <ProjetoLeiCard item={item} />
          </li>
        ))}
      </ul>

      {pageItems.length === 0 && (
        <p className="py-12 text-center text-[var(--color-muted)]">
          Nenhuma lei encontrada para os filtros selecionados.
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
