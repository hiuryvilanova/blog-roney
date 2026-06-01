import { Resend } from "resend";
import { siteConfig } from "./site";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

const from = process.env.EMAIL_FROM ?? "onboarding@resend.dev";
const to = process.env.EMAIL_TO ?? siteConfig.organization.email;

export interface ContactPayload {
  nome: string;
  email: string;
  assunto: string;
  mensagem: string;
}

export interface NewsletterPayload {
  email: string;
}

export interface PressPayload {
  nome: string;
  email: string;
  veiculo: string;
  telefone?: string;
  tipo: string;
  mensagem: string;
}

export async function sendContactEmail(payload: ContactPayload) {
  if (!resend) {
    if (process.env.NODE_ENV === "development") {
      console.info("[dev] Contato (e-mail não enviado — configure RESEND_API_KEY):", payload);
      return { ok: true as const, dev: true };
    }
    throw new Error("Serviço de e-mail não configurado.");
  }

  const { error } = await resend.emails.send({
    from,
    to: [to],
    replyTo: payload.email,
    subject: `[Site] Contato: ${payload.assunto}, ${payload.nome}`,
    text: [
      `Nome: ${payload.nome}`,
      `E-mail: ${payload.email}`,
      `Assunto: ${payload.assunto}`,
      "",
      payload.mensagem,
    ].join("\n"),
  });

  if (error) throw new Error(error.message);
  return { ok: true as const };
}

export async function sendPressEmail(payload: PressPayload) {
  if (!resend) {
    if (process.env.NODE_ENV === "development") {
      console.info("[dev] Imprensa (e-mail não enviado — configure RESEND_API_KEY):", payload);
      return { ok: true as const, dev: true };
    }
    throw new Error("Serviço de e-mail não configurado.");
  }

  const { error } = await resend.emails.send({
    from,
    to: [to],
    replyTo: payload.email,
    subject: `[Site] Imprensa (${payload.tipo}): ${payload.veiculo}, ${payload.nome}`,
    text: [
      `Nome: ${payload.nome}`,
      `E-mail: ${payload.email}`,
      `Veículo: ${payload.veiculo}`,
      `Telefone: ${payload.telefone || "não informado"}`,
      `Tipo: ${payload.tipo}`,
      "",
      payload.mensagem,
    ].join("\n"),
  });

  if (error) throw new Error(error.message);
  return { ok: true as const };
}

export async function sendNewsletterSignup(payload: NewsletterPayload) {
  if (!resend) {
    if (process.env.NODE_ENV === "development") {
      console.info("[dev] Newsletter (e-mail não enviado):", payload.email);
      return { ok: true as const, dev: true };
    }
    throw new Error("Serviço de e-mail não configurado.");
  }

  const { error } = await resend.emails.send({
    from,
    to: [to],
    subject: `[Newsletter] Nova inscrição, ${siteConfig.name}`,
    text: `Novo e-mail na newsletter: ${payload.email}`,
  });

  if (error) throw new Error(error.message);
  return { ok: true as const };
}
