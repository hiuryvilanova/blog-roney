"use client";

import { useState } from "react";

export function PressForm() {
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
      veiculo: String(data.get("veiculo")).trim(),
      telefone: String(data.get("telefone")).trim(),
      tipo: String(data.get("tipo") ?? "geral"),
      mensagem: String(data.get("mensagem")).trim(),
    };

    if (!payload.nome) next.nome = "Informe seu nome.";
    if (!payload.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
      next.email = "Informe um e-mail válido.";
    if (!payload.veiculo) next.veiculo = "Informe o veículo ou blog.";
    if (!payload.mensagem) next.mensagem = "Descreva o pedido.";

    if (Object.keys(next).length) {
      setErrors(next);
      setStatus("error");
      return;
    }

    setErrors({});
    setServerError("");
    setStatus("loading");

    try {
      const res = await fetch("/api/imprensa", {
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

  const fieldClass =
    "mt-1 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-base focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]";

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="press-nome" className="block text-sm font-medium">
            Nome completo
          </label>
          <input id="press-nome" name="nome" type="text" required className={fieldClass} />
          {errors.nome && (
            <p className="mt-1 text-sm text-red-600" role="alert">
              {errors.nome}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="press-email" className="block text-sm font-medium">
            E-mail profissional
          </label>
          <input id="press-email" name="email" type="email" required className={fieldClass} />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600" role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="press-veiculo" className="block text-sm font-medium">
            Veículo / blog
          </label>
          <input
            id="press-veiculo"
            name="veiculo"
            type="text"
            placeholder="Ex.: Rádio, portal, TV, podcast"
            required
            className={fieldClass}
          />
          {errors.veiculo && (
            <p className="mt-1 text-sm text-red-600" role="alert">
              {errors.veiculo}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="press-telefone" className="block text-sm font-medium">
            Telefone / WhatsApp <span className="text-[var(--color-muted)]">(opcional)</span>
          </label>
          <input id="press-telefone" name="telefone" type="tel" className={fieldClass} />
        </div>
      </div>

      <div>
        <label htmlFor="press-tipo" className="block text-sm font-medium">
          Tipo de solicitação
        </label>
        <select id="press-tipo" name="tipo" className={fieldClass} defaultValue="entrevista">
          <option value="entrevista">Pedido de entrevista</option>
          <option value="credenciamento">Credenciamento / cobertura</option>
          <option value="release">Release e materiais</option>
          <option value="dados">Dados e esclarecimentos</option>
          <option value="outro">Outro</option>
        </select>
      </div>

      <div>
        <label htmlFor="press-mensagem" className="block text-sm font-medium">
          Mensagem
        </label>
        <textarea
          id="press-mensagem"
          name="mensagem"
          rows={5}
          required
          placeholder="Prazo, pauta, formato da entrevista e outras informações."
          className={`${fieldClass} resize-y`}
        />
        {errors.mensagem && (
          <p className="mt-1 text-sm text-red-600" role="alert">
            {errors.mensagem}
          </p>
        )}
      </div>

      <p className="text-xs text-[var(--color-muted)]">
        Os dados serão tratados conforme a{" "}
        <a href="/privacidade" className="text-[var(--color-primary)] underline">
          política de privacidade
        </a>
        .
      </p>

      <button
        type="submit"
        disabled={status === "loading"}
        className="min-h-11 w-full rounded-md bg-[var(--color-primary)] px-6 py-3 font-semibold text-white transition hover:bg-[var(--color-primary-light)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] disabled:opacity-60 sm:w-auto"
      >
        {status === "loading" ? "Enviando…" : "Enviar para a assessoria"}
      </button>

      {serverError && (
        <p className="text-sm text-red-600" role="alert">
          {serverError}
        </p>
      )}

      {status === "success" && (
        <p className="text-sm font-medium text-[var(--color-accent-foreground)]" role="status">
          Pedido enviado. A assessoria de imprensa retornará em breve.
        </p>
      )}
    </form>
  );
}
