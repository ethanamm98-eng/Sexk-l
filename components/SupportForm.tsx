"use client";

import { useState, type FormEvent } from "react";
import { LifeBuoy, Send } from "lucide-react";
import Link from "next/link";

export default function SupportForm() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    setBusy(true); setMessage(""); setSuccess(false);
    try {
      const response = await fetch("/api/support", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "No pudimos enviar tu solicitud.");
      form.reset(); setSuccess(true);
      setMessage("Recibimos tu solicitud. Te responderemos al correo indicado.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "No pudimos conectar. Intenta nuevamente.");
    } finally { setBusy(false); }
  }
  return (
    <form
      onSubmit={submit}
      aria-busy={busy}
      className="!grid !gap-5 !font-readable [&_label]:!grid [&_label]:!gap-2 [&_label]:!font-semibold [&_input]:!w-full [&_input]:!rounded-xl [&_input]:!border
      [&_input]:!border-[#e7cfee] [&_input]:!bg-[#fffcff] [&_input]:!p-3 [&_input]:!font-readable [&_input]:!font-normal [&_select]:!rounded-xl [&_select]:!border
      [&_select]:!border-[#e7cfee] [&_select]:!bg-white [&_select]:!p-3 [&_select]:!font-readable [&_textarea]:!rounded-xl [&_textarea]:!border 
      [&_textarea]:!border-[#e7cfee] [&_textarea]:!p-3 [&_textarea]:!font-readable [&_textarea]:!font-normal">
      <h1 className="mb-0">Contacta al soporte técnico</h1>
      <p>Cuéntanos qué ocurrió y te ayudaremos. No compartas contraseñas, información íntima ni datos de tarjetas.</p>
      <div className="!grid !gap-5 sm:!grid-cols-2">
        <label>Nombre<input name="name" autoComplete="name" required minLength={2} maxLength={100} /></label>
        <label>Correo electrónico<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      </div>
      <label>Área del problema<select name="subject" required defaultValue=""><option value="" disabled>Selecciona una opción</option><option>Cuenta y acceso</option><option>Compra y pago</option><option>Producto digital</option><option>Error en el sitio</option><option>Accesibilidad</option><option>Otro problema técnico</option></select></label>
      <label>Página afectada (opcional)<input name="page" maxLength={300} placeholder="Por ejemplo: /store" /></label>
      <label>Dispositivo y navegador (opcional)<input name="device" maxLength={200} placeholder="Por ejemplo: iPhone · Safari" /></label>
      <label>¿Qué ocurrió?<textarea name="message" required minLength={10} maxLength={5000} rows={6} placeholder="Pasos para reproducir el problema, qué esperabas y qué ocurrió." /></label>
      <div aria-hidden="true" className="!absolute !-left-[9999px]"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <p className="!text-sm">Usaremos estos datos para atender tu solicitud. <Link href="/privacy">Política de privacidad</Link>.</p>
      <button className={`
        primary-button [&.primary-button]:inline-flex [&.primary-button]:items-center
        [&.primary-button]:justify-center [&.primary-button]:gap-[9px]
        [&.primary-button]:[border:1px_solid_transparent] [&.primary-button]:[font-weight:900]
        [&.primary-button]:tracking-[.04em] [&.primary-button]:rounded-[999px] [&.primary-button]:min-h-[50px]
        [&.primary-button]:[padding:13px_23px] [&.primary-button]:text-[.76rem]
        [&.primary-button]:[transition:transform_.2s,_background_.2s] [&.primary-button]:[background:var(--violet)]
        [&.primary-button]:text-[#fff] [&.primary-button_svg]:w-[17px] [&.primary-button:hover]:[background:#7014a2]
        [&.primary-button:hover]:[transform:translateY(-2px)] [&.primary-button:disabled]:opacity-[.6]
        [&.primary-button:disabled]:[cursor:wait] !justify-center !rounded-full !px-8 !py-4 !text-base
        disabled:!opacity-50
      `} disabled={busy}><Send aria-hidden="true" />{busy ? "Enviando…" : "Enviar solicitud"}</button>
      {message && <p role={success ? "status" : "alert"} className={success ? "!text-[#6f218f]" : "!text-red-700"}>{message}</p>}
    </form>);
}
