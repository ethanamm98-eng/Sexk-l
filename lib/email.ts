import "server-only";

export function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]!));
}

export function emailLayout(title: string, content: string) {
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;background:#fff6fb;color:#51305f;font-family:Arial,sans-serif"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="padding:32px 16px"><table role="presentation" width="100%" style="max-width:600px;margin:auto;background:white;border:1px solid #f0d8ee;border-radius:24px" cellpadding="28"><tr><td><div style="font-size:28px;font-weight:bold;color:#8b1ac8">Sexkúl <span style="font-size:14px;color:#ed168c">MR</span></div><div style="height:5px;background:linear-gradient(90deg,#ff55b6,#8b1ac8,#f6da4b);margin:20px 0"></div><h1 style="font-size:26px;line-height:1.3">${escapeHtml(title)}</h1><div style="font-size:16px;line-height:1.7">${content}</div><hr style="border:0;border-top:1px solid #f0d8ee;margin-top:28px"><p style="font-size:13px;color:#78627e">Con evidencia, creatividad y cuidado.<br>Sexkúl MR · Puerto Rico</p></td></tr></table></td></tr></table></body></html>`;
}

export async function sendEmail(message: {
  to: string; subject: string; html: string; text: string; replyTo?: string; idempotencyKey?: string;
}) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!key || !from) throw new Error("El servicio de correo no está configurado.");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`, "Content-Type": "application/json",
      ...(message.idempotencyKey ? { "Idempotency-Key": message.idempotencyKey } : {}),
    },
    body: JSON.stringify({ from, to: [message.to], reply_to: message.replyTo, subject: message.subject, html: message.html, text: message.text }),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error("No se pudo enviar el correo.");
  const result = await response.json();
  if (!result.id) throw new Error("No se pudo confirmar el envío del correo.");
}

export function inquiryTemplate(contact: { name: string; email: string; subject: string; message: string }, support = false) {
  const e = escapeHtml;
  return emailLayout(support ? "Nueva solicitud de soporte técnico" : "Una nueva conversación", `<p><strong>${e(contact.name)}</strong> te ha escrito desde ${support ? "el formulario de soporte" : "Sexkúl"}.</p><p><strong>Correo:</strong> ${e(contact.email)}<br><strong>Tema:</strong> ${e(contact.subject)}</p><div style="padding:20px;background:#fff6fb;border:1px solid #f0d8ee;border-radius:16px;white-space:pre-wrap">${e(contact.message)}</div><p>Responde a este correo para contactar a la persona.</p>`);
}
