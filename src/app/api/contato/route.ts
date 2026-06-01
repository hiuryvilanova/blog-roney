import { NextResponse } from "next/server";
import { sendContactEmail } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const nome = String(body.nome ?? "").trim();
    const email = String(body.email ?? "").trim();
    const assunto = String(body.assunto ?? "geral").trim();
    const mensagem = String(body.mensagem ?? "").trim();

    if (!nome || !email || !mensagem) {
      return NextResponse.json({ error: "Preencha todos os campos obrigatórios." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "E-mail inválido." }, { status: 400 });
    }

    const result = await sendContactEmail({ nome, email, assunto, mensagem });
    return NextResponse.json({ success: true, dev: "dev" in result && result.dev });
  } catch (err) {
    console.error("contato:", err);
    return NextResponse.json(
      { error: "Não foi possível enviar. Tente novamente ou use o e-mail direto." },
      { status: 500 }
    );
  }
}
