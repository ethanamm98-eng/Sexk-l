"use client";

import { ArrowRight, Eye, EyeOff, LoaderCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { passwordError } from "@/lib/passwords";
import { createClient } from "@/lib/supabase/client";

const fieldStyle = "box-border w-full appearance-none rounded-xl border border-solid border-[#dac6e3] bg-white px-4 py-4 !font-readable text-base !font-normal leading-6 text-[#493451] shadow-sm outline-none transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-[#a28ba9] hover:border-[#b899ca] focus:border-[#ed168c] focus:bg-[#fffafd] focus:ring-2 focus:ring-inset focus:ring-[#ff55b6]/25 disabled:opacity-60";

export default function AuthForm() {
  const params = useSearchParams();
  const id = useId();
  const [mode, setMode] = useState<"login" | "signup" | "reset">(params.get("mode") === "reset" ? "reset" : "login");
  const signup = mode === "signup";
  const recovery = mode === "reset";
  const panel = useRef<HTMLDivElement>(null);
  const [panelHeight, setPanelHeight] = useState<number>();
  useEffect(() => {
    if (!panel.current) return;
    if (!("ResizeObserver" in window)) return;
    const update = () => setPanelHeight(panel.current?.getBoundingClientRect().height);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(panel.current);
    return () => observer.disconnect();
  }, []);
  const [show, setShow] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(params.get("error") === "expired" ? "El enlace expiró. Solicita uno nuevo." : params.get("error") === "confirmation" ? "El enlace de confirmación expiró o no es válido." : params.get("reset") === "success" ? "Contraseña actualizada. Inicia sesión para continuar." : "");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    setLoading(true);
    setMessage("");
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email"));
    const password = String(data.get("password"));
    const name = String(data.get("name") || "");
    if (signup) {
      const validation = passwordError(password, String(data.get("confirmation") || ""));
      if (validation) { setMessage(validation); setLoading(false); return; }
    }
    const supabase = createClient();

    if (!supabase) {
      setMessage("Configura Supabase en .env.local para activar las cuentas.");
      setLoading(false);
      return;
    }

    try {
      if (recovery) {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/api/auth/callback?flow=recovery`,
        });
        setMessage(error ? "No pudimos enviar el enlace. Intenta nuevamente en unos minutos." : "Si existe una cuenta con ese correo, recibirás un enlace para restablecer tu contraseña. Ábrelo en este navegador.");
      } else if (signup) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: name }, emailRedirectTo: `${window.location.origin}/api/auth/callback` },
        });
        setMessage(error?.message || "Revisa tu correo para confirmar la cuenta.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) setMessage(error.message);
        else {
          const next = params.get("next");
          const destination = new URL(next || "/account/orders", window.location.origin);
          window.location.href = destination.origin === window.location.origin ? destination.href : "/account/orders";
        }
      }
    } catch {
      setMessage("No pudimos conectar. Intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  }

  function switchMode(value: boolean) {
    setMode(value ? "signup" : "login");
    setShow(false);
    setShowConfirmation(false);
    setMessage("");
  }

  return (
    <div className="relative mx-auto w-full max-w-[490px] rounded-[32px] border border-white bg-white/95 p-7 shadow-[0_24px_90px_-28px_rgba(106,47,133,.3)] sm:p-10">
      <div aria-hidden="true" className="absolute -right-3 -top-3 h-8 w-8 rotate-12 rounded-lg border-[6px] border-[#fff8fc] bg-[#f6da4b]" />
      <div className="mb-8 flex gap-2 rounded-2xl bg-[#f8f0fc] p-1.5" aria-label="Opciones de acceso">
        {[false, true].map((value) => (
          <button key={String(value)} type="button" disabled={loading} aria-pressed={signup === value} onClick={() => switchMode(value)} className={`flex-1 rounded-xl border-0 px-3 py-3 text-sm transition-colors ${signup === value ? "bg-white text-[#9c2170] shadow-sm" : "bg-transparent text-[#80648b] hover:text-[#9c2170]"}`}>
            {value ? "Crear cuenta" : "Iniciar sesión"}
          </button>
        ))}
      </div>
      <div className="overflow-hidden transition-[height] duration-500 ease-in-out motion-reduce:transition-none" style={panelHeight ? { height: panelHeight } : undefined}>
        <div ref={panel}>
          <div key={mode} className="p-2 motion-safe:animate-auth-panel">
          <h2 className="mb-3 font-serif text-[clamp(2.2rem,3vw,3rem)] font-normal leading-tight text-[#603475]">{recovery ? "Recupera tu acceso" : signup ? "Crea tu cuenta" : "Bienvenides"}</h2>
          <p className="mb-7 text-base leading-relaxed text-[#80648b]">{recovery ? "Te enviaremos un enlace para elegir una nueva contraseña." : signup ? "Guarda tus órdenes y compra de forma segura." : "Entra para ver tus órdenes o continuar tu compra."}</p>
          <form onSubmit={submit} className="grid gap-5" aria-busy={loading}>
            {signup && (
              <div className="grid gap-2">
                <label htmlFor={`${id}-name`} className="text-sm text-[#6f4a7d]">Nombre</label>
                <input id={`${id}-name`} name="name" autoComplete="name" required placeholder="Tu nombre" className={fieldStyle} />
              </div>
            )}
            <div className="grid gap-2">
              <label htmlFor={`${id}-email`} className="text-sm text-[#6f4a7d]">Correo electrónico</label>
              <input id={`${id}-email`} name="email" type="email" autoComplete="email" required placeholder="tu@correo.com" className={fieldStyle} />
            </div>
            {!recovery && <div className="grid gap-2">
              <label htmlFor={`${id}-password`} className="text-sm text-[#6f4a7d]">Contraseña</label>
              <div className="relative">
                <input id={`${id}-password`} name="password" type={show ? "text" : "password"} autoComplete={signup ? "new-password" : "current-password"} minLength={8} required className={`${fieldStyle} !pr-14`} />
                <button type="button" aria-label={show ? "Ocultar contraseña" : "Mostrar contraseña"} aria-pressed={show} onClick={() => setShow(!show)} className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg border-0 bg-transparent p-2 text-[#8b1ac8] transition-colors hover:bg-[#faf0ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ed168c]">
                  {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>
            }
            {signup && (
              <div className="grid gap-2">
                <label htmlFor={`${id}-confirmation`} className="text-sm text-[#6f4a7d]">Confirmar contraseña</label>
                <div className="relative">
                  <input id={`${id}-confirmation`} name="confirmation" type={showConfirmation ? "text" : "password"} autoComplete="new-password" minLength={8} required className={`${fieldStyle} !pr-14`} />
                  <button
                    type="button"
                    aria-label={showConfirmation ? "Ocultar confirmación de contraseña" : "Mostrar confirmación de contraseña"}
                    aria-pressed={showConfirmation}
                    onClick={() => setShowConfirmation(!showConfirmation)}
                    className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg border-0 bg-transparent p-2 text-[#8b1ac8] transition-colors hover:bg-[#faf0ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ed168c]"
                  >
                    {showConfirmation ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>
            )}
            {!signup && !recovery && <button type="button" disabled={loading} onClick={() => { setMode("reset"); setMessage(""); setShow(false); }} className="justify-self-center text-center border-0 bg-transparent p-0 text-sm text-[#ac2377] underline underline-offset-4">¿Olvidaste tu contraseña?</button>}
            {message && <p role="status" className="m-0 rounded-xl border border-[#ead5fc] bg-[#faf4ff] p-3 font-readable text-sm leading-relaxed text-[#70417f]">{message}</p>}
            <button disabled={loading} className="mt-2 flex min-h-14 items-center justify-center gap-3 rounded-full border-0 bg-gradient-to-r from-[#c72a85] to-[#8b1ac8] px-6 text-base text-white shadow-lg shadow-[#8b1ac8]/15 transition hover:brightness-110 disabled:opacity-60">
              {loading ? <><LoaderCircle className="h-5 w-5 motion-safe:animate-spin" />Un momento…</> : <>{recovery ? "Enviar enlace" : signup ? "Crear mi cuenta" : "Entrar a mi espacio"}<ArrowRight className="h-4 w-4" /></>}
            </button>
          </form>
      </div>
      </div>
      </div>
      <p className="mb-0 mt-10 text-center text-lg leading-relaxed text-[#80648b]">{recovery ? "¿Recordaste tu contraseña?" : signup ? "¿Ya eres parte de Sexkúl?" : "¿Primera vez por aquí?"}{" "}<button type="button" disabled={loading} onClick={() => switchMode(recovery ? false : !signup)} className="border-0 bg-transparent p-0 text-[#ac2377] underline decoration-[#ff55b6]/40 underline-offset-4">{signup || recovery ? "Inicia sesión" : "Crea tu cuenta"}</button></p>
    </div>
  );
}
