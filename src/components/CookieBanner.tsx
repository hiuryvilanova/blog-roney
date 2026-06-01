"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const STORAGE_KEY = "roney-cookie-consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [prefsOpen, setPrefsOpen] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) setVisible(true);
  }, []);

  function save(choice: "all" | "essential") {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ choice, date: new Date().toISOString() })
    );
    setVisible(false);
    setPrefsOpen(false);
  }

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[70] border-t border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-2xl pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-6"
      role="dialog"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-desc"
    >
      <div className="mx-auto max-w-4xl">
        <h2 id="cookie-title" className="text-base font-semibold">
          Privacidade e cookies
        </h2>
        <p id="cookie-desc" className="mt-2 text-sm text-[var(--color-muted)]">
          Utilizamos cookies essenciais para o funcionamento do site e, com seu consentimento,
          cookies analíticos para melhorar a experiência. Consulte nossa{" "}
          <Link href="/privacidade" className="text-[var(--color-primary)] underline">
            política de privacidade
          </Link>
          .
        </p>

        {prefsOpen && (
          <div className="mt-4 space-y-3 rounded-lg border border-[var(--color-border)] p-4 text-sm">
            <label className="flex items-start gap-3">
              <input type="checkbox" checked disabled className="mt-1" />
              <span>
                <strong>Essenciais</strong> — necessários para navegação e segurança (sempre ativos).
              </span>
            </label>
            <label className="flex items-start gap-3">
              <input type="checkbox" id="analytics-cookies" className="mt-1" />
              <span>
                <strong>Analíticos</strong> — métricas agregadas (ex.: Google Analytics), apenas com
                consentimento.
              </span>
            </label>
          </div>
        )}

        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-3">
          <button
            type="button"
            onClick={() => save("all")}
            className="min-h-11 w-full rounded-md bg-[var(--color-primary)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--color-primary-light)] sm:w-auto"
          >
            Aceitar todos
          </button>
          <button
            type="button"
            onClick={() => save("essential")}
            className="min-h-11 w-full rounded-md border border-[var(--color-border)] px-4 py-2.5 text-sm font-semibold hover:bg-[var(--color-primary)]/5 sm:w-auto"
          >
            Apenas essenciais
          </button>
          <button
            type="button"
            onClick={() => setPrefsOpen(!prefsOpen)}
            className="min-h-11 w-full text-sm font-medium text-[var(--color-primary)] underline sm:w-auto"
          >
            Personalizar
          </button>
        </div>
      </div>
    </div>
  );
}
