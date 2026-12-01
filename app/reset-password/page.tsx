import Link from "next/link";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { recoveryCookie } from "@/lib/passwords";
import ResetPasswordForm from "@/components/ResetPasswordForm";

export default async function ResetPasswordPage() {
  const client = await createClient();
  const store = await cookies();
  const user = client ? (await client.auth.getUser()).data.user : null;
  const valid = !!user && store.get(recoveryCookie)?.value === user.id;

  return (
    <main className="relative isolate flex min-h-[75svh] items-center justify-center overflow-hidden bg-[#fff8fc] px-6 py-20">
      <div aria-hidden="true" className="absolute -left-24 -top-24 -z-10 h-96 w-96 rounded-full bg-[#ffcae6]/70" />
      <div aria-hidden="true" className="absolute -bottom-32 -right-32 -z-10 h-[500px] w-[500px] rounded-full bg-[#ead5fc]/75" />
      {valid ? <ResetPasswordForm /> : (
        <section className="max-w-md rounded-[32px] border border-white bg-white p-9 text-center shadow-xl">
          <h1 className="font-serif text-4xl text-[#603475]">Solicita un nuevo enlace</h1>
          <p>El enlace de recuperación expiró o ya fue utilizado.</p>
          <Link href="/login?mode=reset" className={`
            primary-button [&.primary-button]:inline-flex [&.primary-button]:items-center
            [&.primary-button]:justify-center [&.primary-button]:gap-[9px]
            [&.primary-button]:[border:1px_solid_transparent] [&.primary-button]:[font-weight:900]
            [&.primary-button]:tracking-[.04em] [&.primary-button]:rounded-[999px] [&.primary-button]:min-h-[50px]
            [&.primary-button]:[padding:13px_23px] [&.primary-button]:text-[.76rem]
            [&.primary-button]:[transition:transform_.2s,_background_.2s] [&.primary-button]:[background:var(--violet)]
            [&.primary-button]:text-[#fff] [&.primary-button_svg]:w-[17px] [&.primary-button:hover]:[background:#7014a2]
            [&.primary-button:hover]:[transform:translateY(-2px)] [&.primary-button:disabled]:opacity-[.6]
            [&.primary-button:disabled]:[cursor:wait] rounded-full
          `}>Recuperar mi contraseña</Link>
        </section>
      )}
    </main>
  );
}
