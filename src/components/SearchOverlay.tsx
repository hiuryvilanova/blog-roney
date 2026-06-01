"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { posts } from "@/lib/posts";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return posts
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [query]);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      setQuery("");
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center bg-black/50 p-4 pt-[max(1rem,env(safe-area-inset-top))] sm:pt-[10vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Busca no site"
      onClick={onClose}
    >
      <div
        className="flex max-h-[min(85dvh,32rem)] w-full max-w-xl flex-col rounded-xl bg-[var(--color-surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--color-border)] px-4 py-3">
          <SearchIcon />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar notícias e projetos..."
            className="flex-1 bg-transparent text-base outline-none"
            aria-label="Termo de busca"
            autoComplete="off"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md px-2 py-1 text-sm text-[var(--color-muted)] hover:text-[var(--color-foreground)]"
          >
            Esc
          </button>
        </div>
        <ul className="min-h-0 flex-1 overflow-y-auto p-2" role="listbox">
          {query.length >= 2 && results.length === 0 && (
            <li className="px-4 py-6 text-center text-sm text-[var(--color-muted)]">
              Nenhum resultado para &ldquo;{query}&rdquo;
            </li>
          )}
          {results.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/noticias/${post.slug}`}
                onClick={onClose}
                className="block rounded-lg px-4 py-3 hover:bg-[var(--color-primary)]/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
                role="option"
              >
                <span className="font-medium text-[var(--color-foreground)]">{post.title}</span>
                <span className="mt-1 block line-clamp-1 text-sm text-[var(--color-muted)]">
                  {post.excerpt}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-[var(--color-muted)]">
      <path
        d="M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.35-4.35"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
