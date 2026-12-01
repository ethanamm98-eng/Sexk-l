"use client";
import InstagramLink from "./InstagramLink";

import { ArrowUpRight, CheckCircle2, Mail, Send } from "lucide-react";
import { useId, useState, type FormEvent } from "react";

export default function ContactSection() {
  const id = useId();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    setLoading(true);
    setStatus("idle");
    setMessage("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(fields)),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "No pudimos enviar tu mensaje.");
      setStatus("success");
      setMessage("¡Gracias por escribirnos! Recibimos tu mensaje y te responderemos por correo.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "No pudimos conectar. Intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className={`
      contact-section [&.contact-section]:grid [&.contact-section]:[grid-template-columns:1fr_1fr]
      [&.contact-section]:items-center [&.contact-section]:gap-[clamp(35px,_6vw,_90px)]
      [&.contact-section]:[background:radial-gradient(ellipse_at_0_100%,_#ffedf7,_transparent_60%),_linear-gradient(120deg,_#fffaf0,_#fff_50%,_#f8efff)]
      [&.contact-section]:[border-top:1px_solid_var(--line)] max-[1100px]:[&.contact-section]:gap-[30px]
      max-[900px]:[&.contact-section]:[grid-template-columns:1fr] max-[650px]:[&.contact-section]:gap-[30px]
      section [&.section]:[padding:clamp(70px,9vw,130px)_clamp(20px,6vw,90px)]
      max-[650px]:[&.section]:[padding:65px_18px]
    `} id="contact">
      <div className={`
        contact-copy [&.contact-copy_h2]:text-[clamp(2.6rem,_4.4vw,_4.6rem)] [&.contact-copy_h2]:leading-[1.05]
        [&.contact-copy_h2]:font-medium [&.contact-copy_h2]:tracking-[-.04em] [&.contact-copy_h2]:mb-[24px]
        [&.contact-copy_h2_em]:text-[var(--violet)] [&.contact-copy>p]:max-w-[490px] [&.contact-copy>p]:text-[1rem]
        [&.contact-copy>p]:leading-[1.8] [&.contact-copy>p]:text-[#65596c] max-[900px]:[&.contact-copy]:max-w-[650px]
        max-[650px]:[&.contact-copy_h2]:text-[2.9rem]
      `}>
        <img className={`
          contact-pen [&.contact-pen]:w-[90px] [&.contact-pen]:h-[90px] [&.contact-pen]:mb-[25px]
          [&.contact-pen]:object-contain [&.contact-pen]:[transform:rotate(-10deg)]
        `} src="/images/pen-icon-pink.svg" alt="" />
        <span className={`
          eyebrow [&.eyebrow]:block [&.eyebrow]:mb-[18px] [&.eyebrow]:text-[.64rem] [&.eyebrow]:[font-weight:900]
          [&.eyebrow]:tracking-[.16em] [&.eyebrow]:uppercase [&.eyebrow.dark]:text-[var(--rose)] dark
        `}>Sigamos la conversación</span>
        <h2>Una pregunta puede abrir <em>muchas posibilidades.</em></h2>
        <p>¿Te interesa un taller, nuestras herramientas o una colaboración? Cuéntame tu idea.</p>
        <div className="!flex !flex-col !items-start !gap-4"><a className={`
          contact-email [&.contact-email]:inline-flex [&.contact-email]:items-center [&.contact-email]:gap-[10px]
          [&.contact-email]:text-[.88rem] [&.contact-email]:text-[var(--violet)]
          [&.contact-email]:[overflow-wrap:anywhere] [&.contact-email_svg]:w-[18px]
          [&.contact-email_svg]:[flex-shrink:0] !m-0 !font-readable !text-base !text-[#8b1ac8]
        `} href="mailto:sexed.mitchell@gmail.com"><Mail />sexed.mitchell@gmail.com</a>
        <InstagramLink className="!text-base !leading-relaxed !text-[#8b1ac8]" /></div>
      </div>
      <form className={`
        contact-form [&.contact-form]:relative [&.contact-form]:grid [&.contact-form]:gap-[20px]
        [&.contact-form]:[padding:clamp(23px,_3vw,_42px)] [&.contact-form]:[border:1px_solid_rgba(139,26,200,.15)]
        [&.contact-form]:rounded-[24px] [&.contact-form]:[background:rgba(255,255,255,.9)]
        [&.contact-form]:[box-shadow:0_15px_45px_rgba(48,16,68,.06)] [&.contact-form_label]:grid
        [&.contact-form_label]:gap-[9px] [&.contact-form_label]:text-[var(--ink)] [&.contact-form_label]:text-[.8rem]
        [&.contact-form_label]:font-bold [&.contact-form_input]:w-full [&.contact-form_input]:min-w-0
        [&.contact-form_input]:[font:inherit] [&.contact-form_input]:font-normal [&.contact-form_input]:p-[14px]
        [&.contact-form_input]:[border:1px_solid_var(--line)] [&.contact-form_input]:rounded-[10px]
        [&.contact-form_input]:text-[var(--ink)] [&.contact-form_input]:[background:#fff]
        [&.contact-form_select]:w-full [&.contact-form_select]:min-w-0 [&.contact-form_select]:[font:inherit]
        [&.contact-form_select]:font-normal [&.contact-form_select]:p-[14px]
        [&.contact-form_select]:[border:1px_solid_var(--line)] [&.contact-form_select]:rounded-[10px]
        [&.contact-form_select]:text-[var(--ink)] [&.contact-form_select]:[background:#fff]
        [&.contact-form_textarea]:w-full [&.contact-form_textarea]:min-w-0 [&.contact-form_textarea]:[font:inherit]
        [&.contact-form_textarea]:font-normal [&.contact-form_textarea]:p-[14px]
        [&.contact-form_textarea]:[border:1px_solid_var(--line)] [&.contact-form_textarea]:rounded-[10px]
        [&.contact-form_textarea]:text-[var(--ink)] [&.contact-form_textarea]:[background:#fff]
        [&.contact-form_textarea]:[resize:vertical] [&.contact-form_textarea]:min-h-[135px]
        [&.contact-form_.primary-button]:w-full [&.contact-form_.primary-button_svg]:w-[17px]
        max-[1100px]:[&.contact-form_.form-row]:[grid-template-columns:1fr]
        max-[900px]:[&.contact-form_.form-row]:[grid-template-columns:1fr_1fr]
        max-[650px]:[&.contact-form_.form-row]:[grid-template-columns:1fr] !font-readable !text-base !font-normal
        [&_label]:!font-readable [&_label]:!text-base [&_label]:!font-medium [&_input]:!font-readable
        [&_input]:!text-base [&_input]:!font-normal [&_select]:!font-readable [&_select]:!text-base
        [&_select]:!font-normal [&_textarea]:!font-readable [&_textarea]:!text-base [&_textarea]:!font-normal
        [&_button]:!font-sans [&_button]:!text-base [&_p:not(.contact-privacy)]:!font-readable [&_p]:!text-base
        [&_p]:!leading-relaxed
      `} onSubmit={submit} aria-busy={loading}>
        <div className={`
          form-row [&.form-row]:grid [&.form-row]:[grid-template-columns:1fr_1fr] [&.form-row]:gap-[12px]
          max-[650px]:[&.form-row]:[grid-template-columns:1fr]
        `}>
          <label htmlFor={`${id}-name`}>Tu nombre<input id={`${id}-name`} name="name" autoComplete="name" required minLength={2} maxLength={100} placeholder="¿Cómo te llamas?" /></label>
          <label htmlFor={`${id}-email`}>Correo electrónico<input id={`${id}-email`} name="email" type="email" autoComplete="email" required maxLength={254} placeholder="tu@email.com" /></label>
        </div>
        <label htmlFor={`${id}-subject`}>¿De qué quieres hablar?
          <select id={`${id}-subject`} name="subject" required defaultValue="">
            <option value="" disabled>Selecciona un tema</option>
            <option>Talleres y actividades</option>
            <option>Productos y pedidos</option>
            <option>Colaboraciones</option>
            <option>Otra consulta</option>
          </select>
        </label>
        <label htmlFor={`${id}-message`}>Tu mensaje<textarea id={`${id}-message`} name="message" rows={5} minLength={10} maxLength={5000} required placeholder="Cuéntame un poco más…" /></label>
        <div className={`
          contact-honeypot [&.contact-honeypot]:absolute [&.contact-honeypot]:left-[-10000px]
          [&.contact-honeypot]:w-[1px] [&.contact-honeypot]:h-[1px] [&.contact-honeypot]:overflow-hidden
        `} aria-hidden="true"><label htmlFor={`${id}-website`}>Website<input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" /></label></div>
        <button className={`
          primary-button [&.primary-button]:inline-flex [&.primary-button]:items-center
          [&.primary-button]:justify-center [&.primary-button]:gap-[9px]
          [&.primary-button]:[border:1px_solid_transparent] [&.primary-button]:[font-weight:900]
          [&.primary-button]:tracking-[.04em] [&.primary-button]:rounded-[999px] [&.primary-button]:min-h-[50px]
          [&.primary-button]:[padding:13px_23px] [&.primary-button]:text-[.76rem]
          [&.primary-button]:[transition:transform_.2s,_background_.2s] [&.primary-button]:[background:var(--violet)]
          [&.primary-button]:text-[#fff] [&.primary-button_svg]:w-[17px] [&.primary-button:hover]:[background:#7014a2]
          [&.primary-button:hover]:[transform:translateY(-2px)] [&.primary-button:disabled]:opacity-[.6]
          [&.primary-button:disabled]:[cursor:wait]
        `} type="submit" disabled={loading}><Send />{loading ? "Enviando…" : "Enviar mensaje"}</button>
        <p className={`
          contact-privacy [&.contact-privacy]:m-0 [&.contact-privacy]:text-[.73rem] [&.contact-privacy]:text-[#726179]
          [&.contact-privacy]:text-center !font-[Georgia,serif] !text-base !font-normal !italic !leading-relaxed
          !text-[#765c80]
        `}>Usaremos tu correo para responder a tu consulta.</p>
        {message && <p className={`contact-status
[&.contact-status]:flex [&.contact-status]:items-start [&.contact-status]:gap-[9px] [&.contact-status]:p-[14px] [&.contact-status]:rounded-[10px] [&.contact-status]:text-[.85rem] [&.contact-status]:m-0 [&.contact-status.success]:text-[#3f2260] [&.contact-status.success]:[background:#f3e8ff] [&.contact-status.error]:text-[#90204e] [&.contact-status.error]:[background:#ffeaf3] [&.contact-status_svg]:w-[20px] [&.contact-status_svg]:[flex-shrink:0] ${status}`} role={status === "error" ? "alert" : "status"}>{status === "success" && <CheckCircle2 />}{message}</p>}
      </form>
    </section>
  );
}
