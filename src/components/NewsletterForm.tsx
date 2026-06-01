"use client";

import { useState } from "react";

interface NewsletterFormProps {
  variant?: "default" | "footer";
}

export function NewsletterForm({ variant = "default" }: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const isFooter = variant === "footer";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setStatus("error");
      setError("Informe um e-mail válido.");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Erro ao inscrever");
      setStatus("success");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Não foi possível concluir a inscrição.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className={isFooter ? "mt-4" : "mt-6"} noValidate>
      <div className={`flex flex-col gap-2 ${!isFooter ? "sm:flex-row" : "sm:flex-row"}`}>
        <label htmlFor={`newsletter-email-${variant}`} className="sr-only">
          Seu e-mail
        </label>
        <input
          id={`newsletter-email-${variant}`}
          type="email"
          name="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setStatus("idle");
          }}
          placeholder="seu@email.com"
          required
          autoComplete="email"
          aria-invalid={status === "error"}
          aria-describedby={error ? `newsletter-error-${variant}` : undefined}
          className={`min-h-11 min-w-0 flex-1 rounded-lg border px-4 py-2.5 text-base outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] sm:text-sm ${
            isFooter
              ? "border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-foreground)] placeholder:text-[var(--color-muted)]"
              : "border-[var(--color-border)] bg-[var(--color-surface)]"
          }`}
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className={`min-h-11 w-full rounded-lg px-5 py-2.5 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 sm:w-auto ${
            isFooter
              ? "border border-[var(--color-accent)]/40 bg-[var(--color-accent-muted)] text-[var(--color-primary)] hover:bg-[var(--color-accent-subtle)] focus-visible:outline-[var(--color-accent)]"
              : "bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-light)] focus-visible:outline-[var(--color-accent)]"
          }`}
        >
          {status === "loading" ? "Enviando…" : "Assinar"}
        </button>
      </div>
      {status === "error" && (
        <p id={`newsletter-error-${variant}`} className="mt-2 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
      {status === "success" && (
        <p className={`mt-2 text-sm ${isFooter ? "text-[var(--color-accent)]" : "text-[var(--color-accent-foreground)]"}`} role="status">
          Inscrição registrada. Obrigado!
        </p>
      )}
      <p className="mt-2 text-xs text-[var(--color-muted)]">
        Ao assinar, você concorda com nossa{" "}
        <a href="/privacidade" className="underline">
          política de privacidade
        </a>
        .
      </p>
    </form>
  );
}
