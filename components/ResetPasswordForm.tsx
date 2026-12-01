"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { Eye, EyeOff, LoaderCircle } from "lucide-react";
import { resetPassword } from "@/app/reset-password/actions";
import { passwordError } from "@/lib/passwords";

export default function ResetPasswordForm() {
  const id = useId();
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    const password = String(form.get("password") || "");
    const confirmation = String(form.get("confirmation") || "");
    const validation = passwordError(password, confirmation);
    if (validation) { setMessage(validation); return; }
    setBusy(true);
    setMessage("");
    try {
      const result = await resetPassword(password, confirmation);
      if (result.error) setMessage(result.error);
      else {
        setDone(true);
        setMessage(result.signOutFailed ? "Contraseña actualizada. Cierra tu sesión desde el menú de cuenta y vuelve a entrar." : "Tu contraseña fue actualizada. Inicia sesión con la nueva contraseña.");
      }
    } catch { setMessage("No pudimos conectar. Intenta nuevamente."); }
    finally { setBusy(false); }
  }

  return (
    <section className="w-full max-w-[490px] rounded-[32px] border border-white bg-white p-8 shadow-xl sm:p-10">
      <span className={`
        eyebrow [&.eyebrow]:block [&.eyebrow]:mb-[18px] [&.eyebrow]:text-[.64rem] [&.eyebrow]:[font-weight:900]
        [&.eyebrow]:tracking-[.16em] [&.eyebrow]:uppercase [&.eyebrow.dark]:text-[var(--rose)] dark
      `}>Tu espacio Sexkúl</span>
      <h1 className="font-serif text-4xl text-[#603475]">{done ? "Todo listo" : "Una nueva contraseña"}</h1>
      {!done && (
        <form onSubmit={submit} className="grid gap-5" aria-busy={busy}>
          <p className="m-0 text-[#80648b]">Usa al menos 8 caracteres y confirma tu nueva contraseña.</p>
          {[{ name: "password", label: "Nueva contraseña" }, { name: "confirmation", label: "Confirmar contraseña" }].map(({ name, label }) => (
            <div key={name} className="grid gap-2">
              <label htmlFor={`${id}-${name}`}>{label}</label>
              <input id={`${id}-${name}`} name={name} type={show ? "text" : "password"} autoComplete="new-password" minLength={8} required className="w-full rounded-2xl border border-[#e5d5ec] bg-[#fdfaff] px-4 py-3 !font-readable !font-normal outline-none focus:ring-4 focus:ring-[#ff55b6]/10" />
            </div>
          ))}
          <button type="button" aria-pressed={show} onClick={() => setShow(!show)} className="flex items-center gap-2 border-0 bg-transparent p-0 text-sm text-[#8b1ac8]">{show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}{show ? "Ocultar contraseñas" : "Mostrar contraseñas"}</button>
          <button disabled={busy} className={`
            primary-button [&.primary-button]:inline-flex [&.primary-button]:items-center
            [&.primary-button]:justify-center [&.primary-button]:gap-[9px]
            [&.primary-button]:[border:1px_solid_transparent] [&.primary-button]:[font-weight:900]
            [&.primary-button]:tracking-[.04em] [&.primary-button]:rounded-[999px] [&.primary-button]:min-h-[50px]
            [&.primary-button]:[padding:13px_23px] [&.primary-button]:text-[.76rem]
            [&.primary-button]:[transition:transform_.2s,_background_.2s] [&.primary-button]:[background:var(--violet)]
            [&.primary-button]:text-[#fff] [&.primary-button_svg]:w-[17px] [&.primary-button:hover]:[background:#7014a2]
            [&.primary-button:hover]:[transform:translateY(-2px)] [&.primary-button:disabled]:opacity-[.6]
            [&.primary-button:disabled]:[cursor:wait] min-h-14 rounded-full
          `}>{busy ? <><LoaderCircle className="h-4 w-4 motion-safe:animate-spin" />Guardando…</> : "Guardar nueva contraseña"}</button>
        </form>
      )}
      {message && <p role="status" className="mt-5 rounded-xl bg-[#faf4ff] p-4 text-sm text-[#70417f]">{message}</p>}
      {done && <Link href="/login?reset=success" className={`
        primary-button [&.primary-button]:inline-flex [&.primary-button]:items-center
        [&.primary-button]:justify-center [&.primary-button]:gap-[9px]
        [&.primary-button]:[border:1px_solid_transparent] [&.primary-button]:[font-weight:900]
        [&.primary-button]:tracking-[.04em] [&.primary-button]:rounded-[999px] [&.primary-button]:min-h-[50px]
        [&.primary-button]:[padding:13px_23px] [&.primary-button]:text-[.76rem]
        [&.primary-button]:[transition:transform_.2s,_background_.2s] [&.primary-button]:[background:var(--violet)]
        [&.primary-button]:text-[#fff] [&.primary-button_svg]:w-[17px] [&.primary-button:hover]:[background:#7014a2]
        [&.primary-button:hover]:[transform:translateY(-2px)] [&.primary-button:disabled]:opacity-[.6]
        [&.primary-button:disabled]:[cursor:wait] mt-4 rounded-full
      `}>Volver a iniciar sesión</Link>}
    </section>
  );
}
