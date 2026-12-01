"use client";

import { confirmAction } from "./confirm-action";
import { confirmUnsavedNavigation } from "./useUnsavedChanges";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LogOut, Package, Settings2 } from "lucide-react";
import type { User } from "@supabase/supabase-js";
import { navIconButton } from "@/lib/styles/controls";
import { createClient } from "@/lib/supabase/client";

type Props = {
  user: User;
  admin?: boolean;
  embedded?: boolean;
  onNavigate?: () => void;
};

export default function ProfileMenu({ user, admin = false, embedded = false, onNavigate }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const name = user.user_metadata?.full_name || user.user_metadata?.name || "Tu cuenta";

  useEffect(() => {
    if (!open || embedded) return;
    function outside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") { setOpen(false); trigger.current?.focus(); }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open, embedded]);

  function closeMenu() {
    setOpen(false);
    onNavigate?.();
  }

  async function logout() {
    if (busy || !await confirmUnsavedNavigation()) return;
    const confirmed = await confirmAction({
      title: "¿Cerrar sesión?",
      text: "Podrás volver a entrar a tu cuenta cuando quieras.",
      confirmText: "Sí, cerrar sesión",
    });
    if (!confirmed) return;
    setBusy(true);
    setError("");
    const client = createClient();
    if (!client) { setError("No pudimos conectar."); setBusy(false); return; }
    const { error } = await client.auth.signOut();
    if (error) { setError("No pudimos cerrar la sesión. Intenta nuevamente."); setBusy(false); return; }
    closeMenu();
    router.replace("/");
    router.refresh();
  }

  const options = (
    <>
      <p className="mb-1 text-xs text-[#8b1ac8]">Sesión iniciada como</p>
      <strong className="block break-words text-xl text-[#8b1ac8]">{name}</strong>
      <p className="mt-1 break-all font-readable text-sm text-[#6c5872]">{user.email}</p>
      <Link href="/account/orders" onClick={closeMenu} className="!border-b-0 !font-readable !text-base flex items-center gap-2 rounded-xl border border-[#f6da4b]/50 bg-[#fff8d9] px-3 py-3 text-[#743c83] hover:bg-[#fff0b0]">
        <Package className="h-4 w-4 shrink-0" />Mis órdenes
      </Link>
      {admin && (
        <Link href="/admin" onClick={closeMenu} className="!border-b-0 !font-readable !text-base mt-2 flex items-center gap-2 rounded-xl border border-[#ead5fc] bg-[#faf4ff] px-3 py-3 text-[#743c83] hover:bg-[#f2e3ff]">
          <Settings2 className="h-4 w-4 shrink-0" />Administrar Sexkúl
        </Link>
      )}
      <button type="button" disabled={busy} onClick={() => void logout()} className="mt-2 flex w-full items-center gap-2 rounded-xl border-0 bg-[#fff0f8] px-3 py-3 text-left text-base text-[#a62b72] disabled:opacity-50">
        <LogOut className="h-4 w-4 shrink-0" />{busy ? "Cerrando sesión…" : "Cerrar sesión"}
      </button>
      {error && <p role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
    </>
  );

  if (embedded) {
    return (
      <div className="!mt-4 !min-w-0 !rounded-2xl !border !border-[#ff55b6]/20 !bg-white !p-4">
        <div className="!mb-3 !flex !items-center !gap-3 !text-[#8b1ac8]">
          <img src="/images/user-sexkul.svg" alt="" className="!h-8 !w-8 !shrink-0" />
          <span className="!text-lg !font-semibold">Tu cuenta</span>
        </div>
        {options}
      </div>
    );
  }

  return (
    <div className="relative" ref={root} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node)) setOpen(false);
    }}>
      <button ref={trigger} type="button" aria-label="Abrir opciones de tu cuenta" aria-expanded={open} aria-controls="profile-options" onClick={() => setOpen(!open)} className={navIconButton}>
        <img src="/images/user-sexkul.svg" alt="" className="h-7 w-7" />
      </button>
      {open && (
        <div id="profile-options" className="absolute right-0 top-full z-50 mt-3 w-[min(280px,90vw)] rounded-3xl border border-[#ff55b6]/25 bg-white p-5 shadow-xl motion-safe:animate-auth-panel">
          {options}
        </div>
      )}
    </div>
  );
}
