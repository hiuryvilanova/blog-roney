"use client";

import { useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const next: Record<string, string> = {};

    const payload = {
      nome: String(data.get("nome")).trim(),
      email: String(data.get("email")).trim(),
      assunto: String(data.get("assunto") ?? "geral"),
      mensagem: String(data.get("mensagem")).trim(),
    };

    if (!payload.nome) next.nome = "Informe seu nome.";
    if (!payload.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
      next.email = "Informe um e-mail válido.";
    if (!payload.mensagem) next.mensagem = "Escreva sua mensagem.";

    if (Object.keys(next).length) {
      setErrors(next);
      setStatus("error");
      return;
    }

    setErrors({});
    setServerError("");
    setStatus("loading");

    try {
      const res = await fetch("/api/contato", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Erro ao enviar");
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setServerError(err instanceof Error ? err.message : "Erro ao enviar mensagem.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <label htmlFor="nome" className="block text-sm font-medium">
          Nome completo
        </label>
        <input
          id="nome"
          name="nome"
          type="text"
          autoComplete="name"
          required
          aria-invalid={!!errors.nome}
          aria-describedby={errors.nome ? "nome-error" : undefined}
          className="mt-1 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-base focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
        />
        {errors.nome && (
          <p id="nome-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.nome}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium">
          E-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          className="mt-1 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-base focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
        />
        {errors.email && (
          <p id="email-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="assunto" className="block text-sm font-medium">
          Assunto
        </label>
        <select
          id="assunto"
          name="assunto"
          className="mt-1 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-base focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
          defaultValue="geral"
        >
          <option value="geral">Mensagem geral</option>
          <option value="projeto">Projeto de lei</option>
          <option value="indicacao">Indicação</option>
          <option value="obra">Obras</option>
          <option value="imprensa">Imprensa</option>
        </select>
      </div>

      <div>
        <label htmlFor="mensagem" className="block text-sm font-medium">
          Mensagem
        </label>
        <textarea
          id="mensagem"
          name="mensagem"
          rows={5}
          required
          aria-invalid={!!errors.mensagem}
          aria-describedby={errors.mensagem ? "mensagem-error" : undefined}
          className="mt-1 w-full resize-y rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-base focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
        />
        {errors.mensagem && (
          <p id="mensagem-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.mensagem}
          </p>
        )}
      </div>

      <p className="text-xs text-[var(--color-muted)]">
        Os dados serão tratados conforme a{" "}
        <a href="/privacidade" className="text-[var(--color-primary)] underline">
          política de privacidade
        </a>
        . Não compartilhamos suas informações com terceiros sem consentimento.
      </p>

      <button
        type="submit"
        disabled={status === "loading"}
        className="min-h-11 w-full rounded-md bg-[var(--color-primary)] px-6 py-3 font-semibold text-white transition hover:bg-[var(--color-primary-light)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] disabled:opacity-60 sm:w-auto"
      >
        {status === "loading" ? "Enviando…" : "Enviar mensagem"}
      </button>

      {serverError && (
        <p className="text-sm text-red-600" role="alert">
          {serverError}
        </p>
      )}

      {status === "success" && (
        <p className="text-sm font-medium text-[var(--color-accent-foreground)]" role="status">
          Mensagem enviada com sucesso. Retornaremos em breve.
        </p>
      )}
    </form>
  );
}
