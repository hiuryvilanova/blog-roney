"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/site";
import { SearchOverlay } from "./SearchOverlay";
import { WhatsAppLink } from "./WhatsAppLink";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const navLinkClass = (active: boolean) =>
    `shrink-0 rounded-md px-2.5 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] ${
      active
        ? "bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
        : "text-[var(--color-foreground)] hover:bg-[var(--color-primary)]/5"
    }`;

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-surface)]/95 backdrop-blur-md pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="group flex min-w-0 shrink items-center gap-2.5 sm:gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)]"
            aria-label={`${siteConfig.name} — página inicial`}
          >
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-base font-bold text-white sm:h-11 sm:w-11 sm:text-lg"
              aria-hidden="true"
            >
              RN
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="truncate text-sm font-bold tracking-tight text-[var(--color-primary)] sm:text-base">
                {siteConfig.name}
              </span>
              <span className="truncate text-xs text-[var(--color-muted)]">
                Distrito Federal
              </span>
            </span>
          </Link>

          {/* Tablet: navegação horizontal com rolagem */}
          <nav
            className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 overflow-x-auto px-1 md:flex lg:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            aria-label="Navegação principal"
          >
            {siteConfig.nav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={navLinkClass(active)}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop */}
          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Navegação principal"
          >
            {siteConfig.nav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] ${
                    active
                      ? "bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
                      : "text-[var(--color-foreground)] hover:bg-[var(--color-primary)]/5"
                  }`}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex min-h-11 min-w-11 items-center justify-center rounded-md p-2 text-[var(--color-foreground)] hover:bg-[var(--color-primary)]/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
              aria-label="Abrir busca"
            >
              <SearchIcon />
            </button>
            <WhatsAppLink
              variant="compact"
              className="hidden min-h-11 sm:inline-flex"
            />
            <Link
              href={siteConfig.cta.href}
              className="hidden min-h-11 items-center rounded-md bg-[var(--color-accent)] px-3 py-2 text-sm font-semibold text-[var(--color-primary-dark)] transition hover:bg-[var(--color-accent-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] lg:inline-flex xl:px-4"
            >
              <span className="hidden xl:inline">{siteConfig.cta.label}</span>
              <span className="xl:hidden">Contato</span>
            </Link>
            <button
              type="button"
              className="flex min-h-11 min-w-11 items-center justify-center rounded-md p-2 lg:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="menu-mobile"
            className="max-h-[min(70dvh,calc(100dvh-4rem))] overflow-y-auto border-t border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-4 lg:hidden"
            aria-label="Navegação mobile"
          >
            <ul className="flex flex-col gap-1">
              {siteConfig.nav.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`block min-h-11 rounded-md px-3 py-3 text-base font-medium ${
                        active
                          ? "bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
                          : "hover:bg-[var(--color-primary)]/5"
                      }`}
                      aria-current={active ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
              <li className="border-t border-[var(--color-border)] pt-3">
                <WhatsAppLink variant="button" className="w-full min-h-11" showNumber />
              </li>
              <li className="pt-2">
                <Link
                  href={siteConfig.cta.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-11 items-center justify-center rounded-md bg-[var(--color-accent)] px-4 py-3 text-center font-semibold text-[var(--color-primary-dark)]"
                >
                  {siteConfig.cta.label}
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </header>
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.35-4.35"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
