import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BrandDecoration from "./BrandDecoration";

const heroButton =
  "grid min-h-[76px] w-full grid-cols-[1fr_24px] items-center gap-5 rounded-full border border-solid px-7 py-5 text-left text-lg leading-snug no-underline shadow-sm transition duration-300 sm:px-8 sm:text-xl motion-safe:hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8b1ac8] motion-reduce:transition-none";

export default function HomeHero() {
  return (
    <section
      className="hero relative isolate grid min-h-[calc(100svh-82px)] w-full items-center gap-14 overflow-hidden bg-[radial-gradient(ellipse_at_8%_10%,#fffbe1,transparent_55%),linear-gradient(125deg,#f6da4b,#fff2bb_52%,#ffe2f4)] px-[clamp(22px,5vw,100px)] py-20 min-[901px]:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] min-[901px]:gap-12 min-[1600px]:py-24"
    >
      <BrandDecoration variant="hero" />
      <div className="relative z-10 flex min-w-0 flex-col gap-6 sm:gap-8 motion-safe:animate-[hero-copy-enter_1s_cubic-bezier(.22,1,.36,1)_both]">
        <div className="flex flex-col items-start gap-3 sm:gap-4">
          <span className="font-sans text-sm uppercase tracking-[.14em] text-[#8b1ac8] sm:text-base">
            Sexualidad humana · Puerto Rico
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none block font-serif text-[clamp(4.5rem,10vw,10rem)] font-normal leading-[.85] tracking-tight text-transparent opacity-25 [-webkit-text-stroke:1px_#8b1ac8]"
          >
            SEXKÚL
          </span>
        </div>
        <h1 className="m-0 font-serif text-[clamp(3.5rem,6.4vw,6.75rem)] font-normal leading-[1.04] tracking-[-.045em] max-[650px]:text-[clamp(3.1rem,11.5vw,4.7rem)]">
          Aprender no<br />
          <em className="font-normal text-[#8b1ac8]">tiene que ser aburrido.</em>
        </h1>
        <p className="!m-0 max-w-[530px] font-sans text-[clamp(1.25rem,1.7vw,1.6rem)] font-normal leading-relaxed text-[#583266]">
          Jugar, pintar y cuestionarnos la vida mientras aprendemos sobre sexualidad humana.
        </p>
        <div className="grid w-full max-w-[460px] gap-3 sm:gap-4">
          <Link
            href="/store"
            className={`${heroButton} border-[#8b1ac8] bg-[#8b1ac8] !text-white hover:!text-white focus-visible:!text-white hover:bg-[#7414ab] hover:shadow-lg`}
          >
            <span>Explora nuestras herramientas</span>
            <ArrowRight aria-hidden="true" className="h-6 w-6" />
          </Link>
          <Link
            href="/about"
            className={`${heroButton} border-[#8b1ac8]/25 bg-white/70 text-[#8b1ac8] hover:bg-white hover:shadow-lg`}
          >
            <span>Conoce sobre Sexkúl</span>
            <ArrowRight aria-hidden="true" className="h-6 w-6" />
          </Link>
        </div>
      </div>
      <div className="relative isolate z-[1] h-[700px] w-full min-w-0 max-[900px]:mx-auto max-[900px]:h-[580px] max-[900px]:max-w-[680px] max-[650px]:h-[430px] motion-safe:animate-[hero-portrait-enter_1.2s_cubic-bezier(.22,1,.36,1)_both]">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 top-[7%] grid rotate-3 grid-cols-5 grid-rows-6 gap-0 overflow-hidden rounded-[20px] bg-white shadow-[0_18px_50px_rgba(48,16,68,.1)] [&>span]:bg-white [&>span:nth-child(10n+1)]:bg-[#ff55b6] [&>span:nth-child(10n+3)]:bg-[#ff55b6] [&>span:nth-child(10n+5)]:bg-[#ff55b6] [&>span:nth-child(10n+7)]:bg-[#f6da4b] [&>span:nth-child(10n+9)]:bg-[#f6da4b] [&>span:nth-child(20n+11)]:bg-[#8b1ac8] [&>span:nth-child(20n+13)]:bg-[#8b1ac8] [&>span:nth-child(20n+15)]:bg-[#8b1ac8] motion-safe:animate-[hero-pattern-enter_1.15s_cubic-bezier(.22,1,.36,1)_.2s_both]"
        >
          {Array.from({ length: 30 }, (_, index) => <span key={index} />)}
        </div>
        <Image
          src="/images/mitchell-portrait-transparent.png"
          alt="Retrato de Mitchell, fundadora de Sexkúl"
          fill
          priority
          sizes="(max-width: 900px) 90vw, 50vw"
          className="object-contain object-bottom max-[650px]:object-cover min-[901px]:max-[1769px]:object-cover"
        />
      </div>
    </section>
  );
}
