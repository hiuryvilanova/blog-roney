import { NextResponse } from "next/server";
import { sendPressEmail } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const nome = String(body.nome ?? "").trim();
    const email = String(body.email ?? "").trim();
    const veiculo = String(body.veiculo ?? "").trim();
    const telefone = String(body.telefone ?? "").trim();
    const tipo = String(body.tipo ?? "geral").trim();
    const mensagem = String(body.mensagem ?? "").trim();

    if (!nome || !email || !veiculo || !mensagem) {
      return NextResponse.json(
        { error: "Preencha nome, e-mail, veículo e mensagem." },
        { status: 400 }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "E-mail inválido." }, { status: 400 });
    }

    const result = await sendPressEmail({
      nome,
      email,
      veiculo,
      telefone: telefone || undefined,
      tipo,
      mensagem,
    });
    return NextResponse.json({ success: true, dev: "dev" in result && result.dev });
  } catch (err) {
    console.error("imprensa:", err);
    return NextResponse.json(
      { error: "Não foi possível enviar. Tente novamente ou use o e-mail direto." },
      { status: 500 }
    );
  }
}
