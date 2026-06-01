"use client";

import { useEffect, useState } from "react";
import { getWhatsAppUrl, whatsappConfig } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppLink";

const COOKIE_KEY = "roney-cookie-consent";

export function WhatsAppFloating() {
  const [cookieVisible, setCookieVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const href = getWhatsAppUrl();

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

  return (
    <div
      className={`fixed z-50 flex flex-col items-end gap-2 max-w-[calc(100vw-1rem)] ${
        cookieVisible
          ? "bottom-[max(9rem,calc(env(safe-area-inset-bottom)+7rem))] sm:bottom-28"
          : "bottom-[max(1rem,env(safe-area-inset-bottom))] sm:bottom-6"
      } right-[max(0.75rem,env(safe-area-inset-right))] sm:right-6`}
    >
      <div
        className={`max-w-[min(14rem,calc(100vw-5rem))] origin-bottom-right rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2.5 text-sm shadow-lg transition-all duration-300 sm:max-w-[14rem] sm:px-4 sm:py-3 ${
          expanded
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-2 opacity-0 max-sm:hidden"
        }`}
        role="tooltip"
        id="whatsapp-floating-hint"
      >
        <p className="font-semibold text-[var(--color-primary)]">{whatsappConfig.contactName}</p>
        <p className="mt-0.5 text-[var(--color-muted)]">{whatsappConfig.display}</p>
      </div>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={() => setExpanded(false)}
        onFocus={() => setExpanded(true)}
        onBlur={() => setExpanded(false)}
        className={`whatsapp-pulse flex min-h-14 min-w-14 items-center justify-center gap-2 overflow-hidden rounded-full bg-[var(--color-whatsapp)] text-white shadow-lg transition-all hover:bg-[var(--color-whatsapp-hover)] hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-whatsapp)] sm:min-h-[3.25rem] sm:pr-5 ${expanded ? "[animation-play-state:paused]" : ""}`}
        aria-describedby="whatsapp-floating-hint"
        aria-label={`Conversar no WhatsApp com ${whatsappConfig.contactName} — ${whatsappConfig.display}`}
      >
        <WhatsAppIcon className="h-7 w-7 shrink-0" />
        <span className="hidden pr-1 text-sm font-semibold sm:inline">
          {whatsappConfig.shortLabel}
        </span>
      </a>
    </div>
  );
}
