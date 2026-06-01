"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/site";
import { getWhatsAppUrl, whatsappConfig } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppLink";

const COOKIE_KEY = "roney-cookie-consent";

const FLOATING_BTN =
  "flex h-14 w-14 shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full shadow-lg transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:h-[3.25rem] sm:w-full sm:justify-center sm:px-5";

const FLOATING_LABEL = "hidden max-w-[12rem] truncate text-sm font-semibold sm:inline";

export function FloatingActions() {
  const [cookieVisible, setCookieVisible] = useState(false);
  const [hint, setHint] = useState<"whatsapp" | "team" | null>(null);

  useEffect(() => {
    const check = () => {
      setCookieVisible(!localStorage.getItem(COOKIE_KEY));
    };
    check();
    window.addEventListener("storage", check);
    const interval = setInterval(check, 800);
    return () => {
      window.removeEventListener("storage", check);
      clearInterval(interval);
    };
  }, []);

  const bottomClass = cookieVisible
    ? "bottom-[max(9rem,calc(env(safe-area-inset-bottom)+7rem))] sm:bottom-28"
    : "bottom-[max(1rem,env(safe-area-inset-bottom))] sm:bottom-6";

  return (
    <div
      className={`fixed z-50 flex w-14 flex-col items-end gap-3 max-w-[calc(100vw-1.5rem)] sm:w-[15rem] sm:items-stretch ${bottomClass} right-[max(0.75rem,env(safe-area-inset-right))] sm:right-6`}
      role="group"
      aria-label="Atalhos de contato"
    >
      <div
        className={`w-full max-w-[14rem] origin-bottom-right rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2.5 text-sm shadow-lg transition-all duration-300 sm:px-4 sm:py-3 ${
          hint
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-2 opacity-0 max-sm:hidden"
        }`}
        role="tooltip"
      >
        {hint === "whatsapp" && (
          <>
            <p className="font-semibold text-[var(--color-primary)]">{whatsappConfig.contactName}</p>
            <p className="mt-0.5 text-[var(--color-muted)]">{whatsappConfig.display}</p>
          </>
        )}
        {hint === "team" && (
          <>
            <p className="font-semibold text-[var(--color-primary)]">{siteConfig.cta.label}</p>
            <p className="mt-0.5 text-[var(--color-muted)]">Formulário, e-mail e WhatsApp</p>
          </>
        )}
      </div>

      {/* WhatsApp — acima */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHint("whatsapp")}
        onMouseLeave={() => setHint(null)}
        onFocus={() => setHint("whatsapp")}
        onBlur={() => setHint(null)}
        className={`whatsapp-pulse ${FLOATING_BTN} bg-[var(--color-whatsapp)] text-white hover:bg-[var(--color-whatsapp-hover)] hover:shadow-xl focus-visible:outline-[var(--color-whatsapp)] ${hint === "whatsapp" ? "[animation-play-state:paused]" : ""}`}
        aria-label={`${whatsappConfig.shortLabel}, ${whatsappConfig.display}`}
      >
        <WhatsAppIcon className="h-6 w-6 shrink-0" />
        <span className={FLOATING_LABEL}>{whatsappConfig.shortLabel}</span>
      </a>

      {/* Equipe — abaixo, alinhado */}
      <Link
        href={siteConfig.cta.href}
        onMouseEnter={() => setHint("team")}
        onMouseLeave={() => setHint(null)}
        onFocus={() => setHint("team")}
        onBlur={() => setHint(null)}
        className={`${FLOATING_BTN} bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-light)] hover:shadow-xl focus-visible:outline-[var(--color-accent)]`}
        aria-label={`${siteConfig.cta.label}, página de contato`}
      >
        <ChatIcon className="h-6 w-6 shrink-0" />
        <span className={FLOATING_LABEL}>{siteConfig.cta.label}</span>
      </Link>
    </div>
  );
}

function ChatIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
