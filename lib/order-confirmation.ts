import "server-only";
import type Stripe from "stripe";
import { createAdminClient } from "./supabase/admin";
import { emailLayout, escapeHtml, sendEmail } from "./email";
import { isPaidSession } from "./order-fulfillment";

export async function sendOrderConfirmation(stripe: Stripe, sessionId: string, orderId: string) {
  const admin = createAdminClient();
  const { data: order, error } = await admin.from("orders").select("confirmation_sent_at").eq("id", orderId).single();
  if (error) throw new Error("No se pudo consultar la notificación del pedido.");
  if (order.confirmation_sent_at) return;
  // Refetch because invoice creation may finish after checkout.session.completed.
  const session = await stripe.checkout.sessions.retrieve(sessionId, { expand: ["invoice"] });
  if (!isPaidSession(session)) return;
  const invoice = session.invoice && typeof session.invoice !== "string" ? session.invoice : null;
  if (!invoice?.hosted_invoice_url || !invoice.invoice_pdf) {
    throw new Error("La factura aún se está preparando; Stripe reintentará el evento.");
  }
  const email = session.customer_details?.email || session.customer_email;
  if (!email) throw new Error("El pedido no tiene correo de entrega.");
  const e = escapeHtml;
  const money = (cents: number) => new Intl.NumberFormat("es-PR", { style: "currency", currency: session.currency || "usd" }).format(cents / 100);
  const lines = [];
  const plain = [];
  for await (const line of stripe.checkout.sessions.listLineItems(session.id, { limit: 100 })) {
    lines.push(`<tr><td style="padding:12px 0;border-bottom:1px solid #f0d8ee">${e(line.description || "Producto")} × ${line.quantity || 1}</td><td style="text-align:right">${e(money(line.amount_subtotal))}</td></tr>`);
    plain.push(`${line.description} × ${line.quantity || 1}: ${money(line.amount_subtotal)}`);
  }
  const summary = `Subtotal: ${money(session.amount_subtotal || 0)}\nEnvío: ${money(session.total_details?.amount_shipping || 0)}\nImpuestos: ${money(session.total_details?.amount_tax || 0)}\nTotal: ${money(session.amount_total || 0)}`;
  const shipping = session.collected_information?.shipping_details;
  const address = shipping?.address;
  const destination = [shipping?.name, address?.line1, address?.line2, address?.city, address?.state, address?.postal_code, address?.country].filter(Boolean).join(", ");
  const number = invoice.number || orderId;
  await sendEmail({
    to: email,
    subject: `Sexkúl · Confirmación de pedido ${number}`,
    idempotencyKey: `order-confirmation-${session.id}`,
    html: emailLayout("¡Gracias por tu compra!", `<p>Tu pago fue confirmado. Nos alegra acompañar tu curiosidad.</p><p><strong>Pedido:</strong> ${e(number)}<br><strong>Fecha:</strong> ${e(new Date(session.created * 1000).toLocaleDateString("es-PR", { timeZone: "America/Puerto_Rico" }))}</p><table width="100%" cellpadding="0" cellspacing="0">${lines.join("")}</table><p style="white-space:pre-line">${e(summary)}</p>${destination ? `<p><strong>Envío a:</strong> ${e(destination)}</p>` : ""}<p><a style="display:inline-block;padding:14px 22px;border-radius:30px;background:#8b1ac8;color:#fff;text-decoration:none" href="${e(invoice.hosted_invoice_url)}">Ver factura</a></p><p><a href="${e(invoice.invoice_pdf)}">Descargar factura PDF</a></p><p>¿Necesitas ayuda? Responde a este correo.</p>`),
    text: `Gracias por tu compra en Sexkúl.\nPedido: ${number}\n${plain.join("\n")}\n${summary}\n${destination}\nFactura: ${invoice.hosted_invoice_url}\nPDF: ${invoice.invoice_pdf}`,
    replyTo: process.env.CONTACT_TO_EMAIL || "sexed.mitchell@gmail.com",
  });
  const { error: updateError } = await admin.from("orders").update({ confirmation_sent_at: new Date().toISOString() }).eq("id", orderId);
  if (updateError) throw new Error("No se pudo registrar el envío de la confirmación.");
}
