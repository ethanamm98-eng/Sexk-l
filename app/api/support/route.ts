import { NextResponse } from "next/server";
import { inquiryTemplate, sendEmail } from "@/lib/email";

const topics = ["Cuenta y acceso", "Compra y pago", "Producto digital", "Error en el sitio", "Accesibilidad", "Otro problema técnico"];
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const site = process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin;
  if (origin && origin !== new URL(site).origin) return NextResponse.json({ error: "Solicitud no permitida." }, { status: 403 });
  try {
    const raw = await request.text();
    if (raw.length > 20000) return NextResponse.json({ error: "Solicitud demasiado larga." }, { status: 413 });
    let body: Record<string, unknown>;
    try { body = JSON.parse(raw); } catch { return NextResponse.json({ error: "Verifica el formulario." }, { status: 400 }); }
    if (!body || typeof body !== "object") return NextResponse.json({ error: "Verifica el formulario." }, { status: 400 });
    if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ success: true });
    const field = (name: string) => typeof body[name] === "string" ? (body[name] as string).trim() : "";
    const contact = { name: field("name"), email: field("email"), subject: field("subject"), message: field("message") };
    if (contact.name.length < 2 || contact.name.length > 100 || /[\r\n]/.test(contact.name) || contact.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email) || !topics.includes(contact.subject) || contact.message.length < 10 || contact.message.length > 5000 || field("page").length > 300 || field("device").length > 200) {
      return NextResponse.json({ error: "Verifica tu nombre, correo, tema y descripción (10–5000 caracteres)." }, { status: 400 });
    }
    const to = process.env.SUPPORT_TO_EMAIL || process.env.CONTACT_TO_EMAIL;
    if (!to) return NextResponse.json({ error: "El soporte no está disponible. Escribe a sexed.mitchell@gmail.com." }, { status: 503 });
    contact.message += `\n\nPágina: ${field("page") || "No indicada"}\nDispositivo: ${field("device") || "No indicado"}`;
    await sendEmail({ to, replyTo: contact.email, subject: `Sexkúl · Soporte · ${contact.subject}`, html: inquiryTemplate(contact, true), text: `${contact.name} (${contact.email})\n${contact.subject}\n\n${contact.message}` });
    return NextResponse.json({ success: true });
  } catch { return NextResponse.json({ error: "No pudimos enviar tu solicitud. Intenta nuevamente." }, { status: 502 }); }
}
