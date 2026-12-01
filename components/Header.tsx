"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { navIconButton } from "@/lib/styles/controls";
import ProfileMenu from "./ProfileMenu";
import type { User } from "@supabase/supabase-js";
import CartDrawer from "./CartDrawer";

export default function Header() {
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [admin, setAdmin] = useState(false);
  useEffect(() => {
    const supabase = createClient(); if (!supabase) return;
    const sync = async () => {
      const { data } = await supabase.auth.getUser(); setUser(data.user);
      if (!data.user) setAdmin(false);
      if (data.user) { const { data: profile } = await supabase.from("profiles").select("role").eq("id", data.user.id).maybeSingle(); setAdmin(profile?.role === "admin"); }
    };
    void sync(); const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
      if (!session?.user) setAdmin(false);
      else setTimeout(() => void sync(), 0);
    }); return () => data.subscription.unsubscribe();
  }, []);
  const items = [{ href: "/", label: "Inicio" }, { href: "/about", label: "Sobre Sexkúl" }, { href: "/store", label: "Tiendita" }, { href: "/blog", label: "Blog" }, { href: "/contact", label: "Contacto" }];
  const links = items.map(({ href, label }) => {
    const active = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
    return <Link key={href} href={href} aria-current={active ? "page" : undefined} onClick={() => setMenu(false)} className={`relative !text-base max-[1250px]:!text-2xl !rounded-full !px-3 !py-2.5 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-[#8b1ac8] ${active ? "!bg-[#ff55b6]/10 !text-[#ff55b6] !font-bold after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:w-5 after:-translate-x-1/2 after:rounded-full after:bg-[#ff55b6]" : "hover:bg-[#8b1ac8]/5"}`}>{label}</Link>;
  });
  useEffect(() => { setMenu(false); }, [pathname]);
  useEffect(() => {
    if (!menu) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu(false);
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [menu]);

  return (
    <header className={`
      site-header [&.site-header]:sticky [&.site-header]:z-[50] [&.site-header]:top-0 [&.site-header]:flex
      [&.site-header]:items-center [&.site-header]:justify-between [&.site-header]:h-[82px]
      [&.site-header]:[padding:0_clamp(22px,5vw,76px)] [&.site-header]:[backdrop-filter:blur(16px)]
      [&.site-header]:text-[var(--ink)] [&.site-header]:[background:rgba(255,_255,_255,_.97)]
      [&.site-header]:[border-bottom:1px_solid_var(--line)] [&.site-header_nav]:flex [&.site-header_nav]:font-bold
      [&.site-header_nav]:text-[.8rem] [&.site-header_nav]:gap-[25px] [&.site-header_nav_a]:relative
      [&.site-header_nav_a]:[padding:30px_0] 
       
       
       
       
       max-[900px]:[&.site-header_nav]:hidden
      max-[650px]:[&.site-header]:h-[70px] max-[650px]:[&.site-header]:[padding:0_16px]
      max-[650px]:[&.site-header]:pl-[16px] max-[650px]:[&.site-header]:pr-[16px]
      max-[1100px]:[&.site-header_nav]:gap-[16px] max-[1100px]:[&.site-header_nav]:text-[.72rem]
      max-[1100px]:[&.site-header]:pl-[25px] max-[1100px]:[&.site-header]:pr-[25px] [&_.header-actions_svg]:!h-6
      [&_.header-actions_svg]:!w-6 [&_.header-actions_button]:min-h-11 [&_.header-actions_button]:min-w-11
      max-[1250px]:[&>nav]:!hidden max-[1250px]:[&_.menu-button]:!flex
    `}>
      <Link className={`
        brand-logo [&.brand-logo]:flex [&.brand-logo]:items-center [&.brand-logo]:[flex:0_0_auto]
        [&.brand-logo]:gap-[12px] [&.brand-logo_img]:block [&.brand-logo_img]:object-contain
        [&.brand-logo_img]:w-[43px] [&.brand-logo_img]:h-[59px] max-[650px]:[&.brand-logo_img]:w-[32px]
        max-[650px]:[&.brand-logo_img]:h-[47px]
      `} href="/">
        <img src="/images/pen-icon-pink.svg" className="!h-12 !w-12 !shrink-0" alt="" />
        <span className={`
          brand-name [&.brand-name]:font-serif [&.brand-name]:text-[1.8rem] [&.brand-name]:font-bold
          [&.brand-name]:whitespace-nowrap [&.brand-name]:tracking-[-.035em] [&.brand-name_small]:text-[.65rem]
          [&.brand-name_small]:tracking-[.03em] max-[650px]:[&.brand-name]:text-[1.5rem]
        `}>Sexkúl <small>MR</small></span>
      </Link>
      <nav aria-label="Navegación principal">{links}</nav>
      <div className={`
        header-actions [&.header-actions]:flex [&.header-actions]:items-center [&.header-actions]:gap-[10px]
      `}>
        <div className="max-[1250px]:!hidden">
          {user ? <ProfileMenu user={user} admin={admin} /> : (
            <Link className={`account-link
[&.account-link]:flex [&.account-link]:items-center [&.account-link]:gap-[7px] [&.account-link]:[border:0] [&.account-link]:[background:transparent] [&.account-link]:text-[var(--ink)] [&.account-link_svg]:w-[19px] [&.account-link_span]:text-[.7rem] [&.account-link_span]:font-extrabold max-[900px]:[&.account-link_span]:hidden ${navIconButton}`} href="/login" aria-label="Iniciar sesión">
              <img src="/images/user-sexkul.svg" alt="" className="h-7 w-7" />
            </Link>
          )}
        </div>
        <CartDrawer />
        <button type="button" className={`
          menu-button [&.menu-button]:items-center [&.menu-button]:gap-[7px] [&.menu-button]:[border:0]
          [&.menu-button]:[background:transparent] [&.menu-button]:hidden [&.menu-button]:text-[var(--ink)]
          [&.menu-button_svg]:w-[19px] max-[900px]:[&.menu-button]:flex
        `} aria-controls="mobile-navigation" aria-label={menu ? "Cerrar menú" : "Abrir menú"} aria-expanded={menu} onClick={() => setMenu(!menu)}>
          {menu ? <X /> : <Menu />}
        </button>
      </div>
      {menu && (
        <div id="mobile-navigation" className={`
          mobile-menu [&.mobile-menu]:hidden max-[900px]:[&.mobile-menu]:absolute
          max-[900px]:[&.mobile-menu]:top-[82px] max-[900px]:[&.mobile-menu]:right-0 max-[900px]:[&.mobile-menu]:left-0
          max-[900px]:[&.mobile-menu]:grid max-[900px]:[&.mobile-menu]:[padding:20px_25px]
          max-[900px]:[&.mobile-menu]:text-[var(--wine)] max-[900px]:[&.mobile-menu]:[background:var(--paper)]
          max-[900px]:[&.mobile-menu]:[box-shadow:0_20px_40px_rgba(38,13,28,.18)]
          max-[900px]:[&.mobile-menu_a]:p-[13px] max-[900px]:[&.mobile-menu_a]:[border-bottom:1px_solid_var(--line)]
          max-[900px]:[&.mobile-menu_a]:font-serif max-[900px]:[&.mobile-menu_a]:text-[1.35rem]
          max-[650px]:[&.mobile-menu]:top-[70px] !max-h-[calc(100dvh-82px)] max-[650px]:!max-h-[calc(100dvh-70px)]
          !overflow-y-auto !overscroll-contain !absolute !top-full !inset-x-0 !grid !bg-[#fffdf9] !px-6 !py-5
          !shadow-xl min-[1251px]:!hidden [&_a]:!w-full
        `}>
          {links}
          {user ? <ProfileMenu user={user} admin={admin} embedded onNavigate={() => setMenu(false)} /> : (
            <Link href="/login" onClick={() => setMenu(false)} className="!mt-4 !flex !items-center !gap-3 !rounded-2xl !border !border-[#ff55b6]/20 !bg-white !p-4 !text-lg !text-[#8b1ac8]">
              <img src="/images/user-sexkul.svg" alt="" className="!h-8 !w-8 !shrink-0" />
              Iniciar sesión
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
