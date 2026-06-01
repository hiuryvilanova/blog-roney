import { NextResponse } from "next/server";
import { sendNewsletterSignup } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = String(body.email ?? "").trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Informe um e-mail válido." }, { status: 400 });
    }

    const result = await sendNewsletterSignup({ email });
    return NextResponse.json({ success: true, dev: "dev" in result && result.dev });
  } catch (err) {
    console.error("newsletter:", err);
    return NextResponse.json({ error: "Não foi possível concluir a inscrição." }, { status: 500 });
  }
}
