import { HeartHandshake, MessageCircle, MoveUpRight } from "lucide-react";

export default function ContactTablet() {
  return (
    <div className="relative isolate mx-auto flex min-h-[460px] w-full max-w-[590px] items-center justify-center px-3 max-[650px]:min-h-[360px]">
      <div aria-hidden="true" className="absolute inset-x-[8%] inset-y-[12%] -z-10 rounded-full bg-[radial-gradient(ellipse,#f6da4b66,transparent_70%)]" />
      <div className="relative w-full rotate-3 motion-reduce:rotate-0">
        <img
          src="/images/contact-ipad.svg"
          alt="iPad con información para contactar a Mitchell sobre talleres, recursos y colaboraciones"
          className="relative z-10 w-full drop-shadow-xl"
        />
        <div aria-hidden="true" className="absolute bottom-[2%] left-[15%] h-7 w-[70%] rounded-full bg-[#71378d]/20 blur-xl" />
      </div>
      <div className="absolute left-0 top-3 z-20 flex max-w-[240px] items-center gap-3 rounded-2xl border border-white bg-white/95 px-4 py-3 shadow-lg max-[650px]:max-w-[200px]">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ff55b6]/15 text-[#b72c7d]"><MessageCircle className="h-5 w-5" /></span>
        <span className="text-sm leading-snug text-[#6a3d7c]">Tu curiosidad<br /><strong>abre conversaciones.</strong></span>
      </div>
      <div className="absolute bottom-4 right-0 z-20 flex items-center gap-3 rounded-full border border-white bg-[#fff9e5] px-5 py-3 shadow-lg">
        <HeartHandshake className="h-5 w-5 text-[#8b1ac8]" />
        <span className="text-sm text-[#6a3d7c]">Creemos conexiones</span>
        <MoveUpRight className="h-4 w-4 text-[#b72c7d]" />
      </div>
      <span aria-hidden="true" className="absolute right-8 top-6 h-6 w-6 rotate-12 rounded-md bg-[#ff55b6]/50" />
      <span aria-hidden="true" className="absolute bottom-9 left-8 h-4 w-4 -rotate-12 bg-[#8b1ac8]/30" />
    </div>
  );
}
