import BrandDecoration from "@/components/BrandDecoration";
import { redirect } from "next/navigation";
import AdminDashboard from "@/components/AdminDashboard";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const supabase = await createClient(); if (!supabase) return <main className={`
    protected-message [&.protected-message]:grid [&.protected-message]:[place-items:center]
    [&.protected-message]:[align-content:center] [&.protected-message]:min-h-[65vh]
    [&.protected-message]:p-[40px] [&.protected-message]:text-center [&.protected-message_h1]:text-[4rem]
    max-[650px]:[&.protected-message_h1]:text-[3rem]
  `}><h1>Configura Supabase</h1><p>Añade las variables del archivo .env.example para activar el panel.</p></main>;
  const { data: auth } = await supabase.auth.getUser(); if (!auth.user) redirect("/login?next=/admin");
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", auth.user.id).single(); if (profile?.role !== "admin") redirect("/");
  return <main className={`
    admin-page [&.admin-page_h1_em]:font-medium [&.admin-page_h1_em]:text-[var(--violet)]
    [&.admin-page>header_h1]:text-[clamp(4.3rem,8vw,8rem)] [&.admin-page>header_h1]:font-medium
    [&.admin-page>header_h1]:tracking-[-.06em] [&.admin-page>header_h1]:leading-[1]
    [&.admin-page>header]:[padding:clamp(75px,10vw,150px)_clamp(25px,7vw,110px)_55px]
    [&.admin-page>header]:[background:#fff9d8] [&.admin-page>header]:[border-bottom:1px_solid_var(--line)]
    [&.admin-page>header_p]:max-w-[650px] max-[650px]:[&.admin-page>header]:[padding:65px_20px_40px]
    [&_.brand-decoration]:!opacity-50
  `}><header className="branded-banner"><BrandDecoration variant="banner" /><span className={`
  eyebrow [&.eyebrow]:block [&.eyebrow]:mb-[18px] [&.eyebrow]:text-[.64rem] [&.eyebrow]:[font-weight:900]
  [&.eyebrow]:tracking-[.16em] [&.eyebrow]:uppercase [&.eyebrow.dark]:text-[var(--rose)] dark
`}>Panel privado</span><h1 className="max-[650px]:!text-[clamp(2.25rem,8vw,3.25rem)] max-[650px]:!leading-tight max-[650px]:!break-words">Administra <em>Sexkúl</em></h1><p>Publica productos y artículos. Las políticas de Supabase protegen todas las escrituras.</p></header><AdminDashboard /></main>;
}
