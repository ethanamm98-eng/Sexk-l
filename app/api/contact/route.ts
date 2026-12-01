import { NextResponse } from "next/server";
import { inquiryTemplate } from "@/lib/email";
import { validateContact } from "@/lib/contact";

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const allowedOrigins = [new URL(request.url).origin];
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    try { allowedOrigins.push(new URL(process.env.NEXT_PUBLIC_SITE_URL).origin); } catch { /* Ignore a malformed optional site URL. */ }
  }
  if (origin && !allowedOrigins.includes(origin)) {
    return NextResponse.json({ error: "Solicitud no permitida." }, { status: 403 });
  }
  try {
    const raw = await request.text();
    if (raw.length > 20000) return NextResponse.json({ error: "El mensaje es demasiado largo." }, { status: 413 });
    let body: Record<string, unknown>;
    try { body = JSON.parse(raw); } catch {
      return NextResponse.json({ error: "Verifica los datos del formulario." }, { status: 400 });
    }
    if (body && typeof body.website === "string" && body.website.trim()) {
      return NextResponse.json({ success: true });
    }
    const contact = validateContact(body);
    if (!contact) return NextResponse.json({ error: "Verifica tu nombre, correo, tema y mensaje (10–5000 caracteres)." }, { status: 400 });
    const key = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_FROM_EMAIL;
    const to = process.env.CONTACT_TO_EMAIL;
    if (!key || !from || !to) return NextResponse.json({ error: "El formulario no está disponible por el momento. Escríbenos a sexed.mitchell@gmail.com." }, { status: 503 });
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from, to: [to], reply_to: contact.email,
        subject: `Sexkúl · ${contact.subject}`,
        html: inquiryTemplate(contact),
        text: `Nuevo mensaje desde Sexkúl MR\n\nNombre: ${contact.name}\nCorreo: ${contact.email}\nTema: ${contact.subject}\n\n${contact.message}`,
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) return NextResponse.json({ error: "No pudimos enviar tu mensaje. Intenta nuevamente o escríbenos por correo." }, { status: 502 });
    const result = await response.json();
    if (!result.id) return NextResponse.json({ error: "No pudimos confirmar el envío. Intenta nuevamente." }, { status: 502 });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "No pudimos conectar con el servicio de correo. Intenta nuevamente." }, { status: 502 });
  }
}
