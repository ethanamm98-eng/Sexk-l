import { Suspense } from "react";
import { Heart, MessageCircle, ShieldCheck } from "lucide-react";
import AuthForm from "@/components/AuthForm";

export default function LoginPage() {
  return (
    <main className="relative isolate overflow-hidden min-h-[calc(100svh-82px)] bg-[#fff7fc] px-6 py-28 sm:px-10 sm:py-32 lg:py-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <span className="absolute -left-36 -top-48 h-[560px] w-[560px] rounded-[18px] rotate-12 bg-gradient-to-br from-[#ff55b6]/35 to-[#ffcae6]/45" />
        <span className="absolute -bottom-60 right-[-140px] h-[650px] w-[650px] rounded-[18px] -rotate-12 bg-gradient-to-tr from-[#8b1ac8]/25 to-[#e5d0fc]/45" />
        <span className="absolute left-[42%] top-14 h-28 w-28 rotate-12 rounded-[12px] bg-[#f6da4b]/70" />
        <span className="absolute bottom-12 left-[26%] h-16 w-16 -rotate-12 rounded-[8px] border-2 border-[#ff55b6]/50" />
        <span className="absolute right-12 top-16 h-10 w-10 rotate-6 rounded-[6px] border border-[#8b1ac8]/35" />
        <span className="absolute left-10 top-1/2 h-5 w-5 -rotate-6 rounded-[3px] bg-[#ff55b6]/40" />
      </div>
      <div className="mx-auto grid max-w-[1120px] items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div className="relative max-w-[510px] max-lg:mx-auto max-lg:text-center">
          <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#8b1ac8]/15 bg-white/70 px-4 py-2 text-xs tracking-wider text-[#8b1ac8]">
            <Heart className="h-4 w-4" />COMUNIDAD SEXKÚL
          </span>
          <h1 className="mb-6 font-serif text-[clamp(3.2rem,5.6vw,5.5rem)] font-normal leading-[1.08] text-[#603475]">
            Un espacio para<br /><em className="text-[#ed168c]">seguir explorando.</em>
          </h1>
          <p className="max-w-[400px] text-xl leading-relaxed text-[#765c80] max-lg:mx-auto">
            Aprender, jugar y crear conexiones empieza con la curiosidad. Que bueno que est
            <span className="!font-[Georgia,serif] !font-normal">á</span>s aqu
            <span className="!font-[Georgia,serif] !font-normal">í</span>.
          </p>
          <div className="mt-9 flex flex-wrap gap-3 max-lg:justify-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm text-[#795582]">
              <MessageCircle className="h-4 w-4 text-[#ed168c]" />Conversaciones que conectan
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm text-[#795582]">
              <ShieldCheck className="h-4 w-4 text-[#8b1ac8]" />Tu cuenta, tu espacio
            </span>
          </div>
        </div>
        <Suspense
          fallback={
            <div role="status" className="min-h-[520px] rounded-[32px] border border-white bg-white/80 p-10 text-[#8b1ac8]">Preparando tu espacio…</div>
          }>
          <AuthForm />
        </Suspense>
      </div>
    </main>
  );
}
