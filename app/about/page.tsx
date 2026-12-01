import AboutCheckerboard from "@/components/AboutCheckerboard";
import BrandDecoration from "@/components/BrandDecoration";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";

export const metadata: Metadata = { title: "Sobre Sexkúl" };

export default function AboutPage() {
  return <main className="!min-w-0 !overflow-x-clip"><section className={`
    page-hero [&.page-hero_h1_em]:font-medium [&.page-hero_h1_em]:text-[var(--violet)]
    [&.page-hero]:[padding:clamp(70px,9vw,130px)_clamp(25px,7vw,110px)]
    [&.page-hero_h1]:text-[clamp(4.3rem,8vw,8rem)] [&.page-hero_h1]:font-medium
    [&.page-hero_h1]:tracking-[-.06em] [&.page-hero_h1]:leading-[1] [&.page-hero>div>p]:max-w-[520px]
    [&.page-hero>div>p]:font-serif [&.page-hero>div>p]:text-[1.4rem] about-hero [&.about-hero]:grid
    [&.about-hero]:[grid-template-columns:.85fr_1.15fr] [&.about-hero]:items-center [&.about-hero]:gap-[60px]
    [&.about-hero]:min-h-[720px] [&.about-hero]:relative [&.about-hero]:isolate
    [&.about-hero]:[background:radial-gradient(ellipse_at_0_0,_#fffbe3,_transparent_60%),_linear-gradient(125deg,_#fff3b0,_#fce5f5_55%,_#eddbfb)]
    max-[900px]:[&.about-hero]:[grid-template-columns:1fr] max-[650px]:[&.about-hero]:[padding:60px_20px]
    [&.about-hero>div:not(.brand-decoration)]:relative [&.about-hero>div:not(.brand-decoration)]:z-[1]
    [&.about-hero_.brand-square]:w-[90px] [&.about-hero_.brand-square]:h-[90px]
    [&.about-hero_.brand-square]:rounded-[12px] [&.about-hero_.square-yellow]:right-[47%]
    [&.about-hero_.square-yellow]:top-[3%] [&.about-hero_.square-pink]:bottom-[8%]
    [&.about-hero_.square-pink]:right-[4%] [&.about-hero_.square-purple]:top-[18%]
    [&.about-hero_.square-purple]:left-[-20px] [&.about-hero_.square-outline]:left-[39%]
    [&.about-hero_.square-outline]:bottom-[10%] [&.about-hero_.decoration-pen]:right-[46%]
    [&.about-hero_.decoration-pen]:bottom-[5%] [&.about-hero_.decoration-pen]:w-[85px]
    [&.about-hero_.decoration-pen]:h-[85px] max-[650px]:[&.about-hero_.square-yellow]:right-[3%]
    max-[650px]:[&.about-hero_.decoration-pen]:w-[70px] max-[650px]:[&.about-hero_.decoration-pen]:h-[70px]
    max-[650px]:[&.about-hero_.decoration-pen]:right-[2%] max-[650px]:[&.about-hero_.decoration-pen]:bottom-[2%]
    !min-w-0 [&>div]:!min-w-0
  `}><BrandDecoration variant="about" /><div><span className={`
  eyebrow [&.eyebrow]:block [&.eyebrow]:mb-[18px] [&.eyebrow]:text-[.64rem] [&.eyebrow]:[font-weight:900]
  [&.eyebrow]:tracking-[.16em] [&.eyebrow]:uppercase [&.eyebrow.dark]:text-[var(--rose)] dark
`}>Sobre Sexkúl MR</span><h1 className="max-[650px]:!text-[clamp(2.5rem,9vw,3.5rem)] max-[650px]:!leading-[1.05] max-[650px]:!break-words">Aprendizaje<br/><em>y juego…</em></h1><p className="!font-sans !font-normal ">Una línea educativa enfocada en jóvenes, educadores, madres, padres y cuidadores.</p></div><div className="relative isolate !min-w-0 !max-w-full min-h-[540px] max-[650px]:min-h-[420px] max-[650px]:!mt-24">
      <AboutCheckerboard />
      <Image src="/images/mitchell-hero-cutout.png" alt="Mitchell con una herramienta educativa de Sexkúl" fill priority sizes="(max-width: 900px) 90vw, 45vw" className="z-10 object-contain object-bottom drop-shadow-xl" />
      <div className="absolute -right-2 top-5 z-20 flex w-36 rotate-6 flex-col items-center gap-3 rounded-3xl border border-white/80 bg-white/90 p-4 shadow-lg max-[650px]:!bottom-full max-[650px]:!top-auto max-[650px]:!mb-4 max-[650px]:!left-2 max-[650px]:!right-2 max-[650px]:!w-auto max-[650px]:!flex-row max-[650px]:!rotate-0 max-[650px]:!p-3 max-[650px]:[&>img]:!h-10 max-[650px]:[&>img]:!w-10">
        <img src="/images/pen-icon-pink.svg" alt="" className="h-14 w-14" />
        <span className="text-center text-sm font-bold text-[#8b1ac8]">Ideas que abren conversaciones</span>
        <div aria-hidden="true" className="flex gap-1.5"><span className="h-3 w-3 bg-[#f6da4b]" /><span className="h-3 w-3 bg-[#ff55b6]" /><span className="h-3 w-3 bg-[#8b1ac8]" /></div>
      </div>
    </div></section>
    <section className={`
      about-statements [&.about-statements]:[background:var(--paper)] [&.about-statements>div]:grid
      [&.about-statements>div]:[grid-template-columns:100px_1fr] [&.about-statements>div]:gap-[30px]
      [&.about-statements>div]:[padding:55px_clamp(30px,10vw,160px)]
      [&.about-statements>div]:[border-top:1px_solid_var(--line)] [&.about-statements_span]:font-serif
      [&.about-statements_span]:text-[1.3rem] [&.about-statements_h2]:max-w-[1000px] [&.about-statements_h2]:m-0
      [&.about-statements_h2]:text-[clamp(2rem,4vw,4rem)] [&.about-statements_h2]:font-medium
      [&.about-statements_h2]:leading-[1.15] max-[650px]:[&.about-statements>div]:[grid-template-columns:45px_1fr]
      max-[650px]:[&.about-statements>div]:[padding:38px_20px]
      [&.about-statements>div:nth-child(2)]:[background:linear-gradient(110deg,_#fff,_#fcf6ff)]
      max-[650px]:[&>div]:!grid-cols-[35px_minmax(0,1fr)] max-[650px]:[&>div]:!gap-4 [&_h2]:!min-w-0
      max-[650px]:[&_h2]:!text-[clamp(1.5rem,5.5vw,2rem)] [&_h2]:[overflow-wrap:anywhere]
    `}><div><span>01</span><h2>Nuestras herramientas ayudan a cuestionarnos la sexualidad humana a través del juego y el ocio saludable.</h2></div><div><span>02</span><h2>Ninguna de nuestras herramientas está basada solamente en opiniones.</h2></div><div><span>03</span><h2>La creatividad abre puertas para hablar de temas que suelen sentirse vulnerables.</h2></div></section>
    <section className={`
      founder-section [&.founder-section]:grid [&.founder-section]:[grid-template-columns:1fr_1fr]
      [&.founder-section]:relative [&.founder-section]:isolate
      [&.founder-section]:[background:linear-gradient(120deg,_#fbe6f6_0%,_#eee1fb_48%,_#fff2bb_100%)]
      [&.founder-section]:text-[var(--ink)] [&.founder-section]:[border-bottom:12px_solid_#fff]
      [&.founder-section>div:last-child]:flex [&.founder-section>div:last-child]:flex-col
      [&.founder-section>div:last-child]:justify-center
      [&.founder-section>div:last-child]:p-[clamp(55px,8vw,120px)]
      [&.founder-section_h2]:text-[clamp(3rem,5vw,5.5rem)] [&.founder-section_h2]:font-medium
      [&.founder-section_h2]:leading-[1.05] [&.founder-section_p]:font-serif [&.founder-section_p]:text-[1.35rem]
      [&.founder-section_p]:leading-[1.5] [&.founder-section_ul]:grid [&.founder-section_ul]:gap-[12px]
      [&.founder-section_ul]:[padding:15px_0] [&.founder-section_ul]:[list-style:none] [&.founder-section_li]:flex
      [&.founder-section_li]:items-center [&.founder-section_li]:gap-[9px] [&.founder-section_li]:text-[.76rem]
      [&.founder-section_li]:font-extrabold [&.founder-section_li_svg]:w-[19px]
      [&.founder-section_li_svg]:text-[var(--violet)] [&.founder-section_li_svg]:[flex-shrink:0]
      max-[900px]:[&.founder-section]:[grid-template-columns:1fr]
      max-[650px]:[&.founder-section>div:last-child]:[padding:55px_22px]
      [&.founder-section>div:not(.brand-decoration)]:relative [&.founder-section>div:not(.brand-decoration)]:z-[1]
      [&.founder-section_.eyebrow]:text-[var(--violet)] [&.founder-section_.light-button]:text-[#fff]
      [&.founder-section_.light-button]:[background:var(--violet)] [&.founder-section_.square-pink]:right-[1%]
      [&.founder-section_.square-pink]:bottom-[1%] [&.founder-section_.decoration-pen]:w-[130px]
      [&.founder-section_.decoration-pen]:h-[130px] [&.founder-section_.decoration-pen]:right-[1%]
      [&.founder-section_.decoration-pen]:top-[2%] [&.founder-section_.decoration-pen]:opacity-[.35] !min-w-0
      [&>div]:!min-w-0 max-[650px]:[&_h2]:!text-[clamp(2rem,8vw,3rem)] max-[650px]:[&_h2]:[overflow-wrap:anywhere]
      [&_li]:!text-[clamp(1rem,1.5vw,1.35rem)] [&_li]:!leading-relaxed [&_li_svg]:!h-6 [&_li_svg]:!w-6
      [&_li_svg]:shrink-0
    `}><BrandDecoration variant="founder" /><div className={`
  founder-photo [&.founder-photo]:relative [&.founder-photo]:min-h-[700px] [&.founder-photo_img]:object-cover
  max-[900px]:[&.founder-photo]:min-h-[540px] max-[650px]:[&.founder-photo]:min-h-[460px]
`}><Image src="/images/sexkul-contact.jpg" alt="Fundadora de Sexkúl MR con su recurso educativo" fill sizes="45vw" /></div><div><span className={`
  eyebrow [&.eyebrow]:block [&.eyebrow]:mb-[18px] [&.eyebrow]:text-[.64rem] [&.eyebrow]:[font-weight:900]
  [&.eyebrow]:tracking-[.16em] [&.eyebrow]:uppercase [&.eyebrow.dark]:text-[var(--rose)]
`}>La persona detrás del proyecto</span><h2>Educación con intención, presencia y orgullo boricua.</h2><p className="!font-sans !font-normal ">Sexkúl nace para fortalecer la formación sobre sexualidad humana de la juventud puertorriqueña mediante recursos integrales, inclusivos y prácticos.</p><ul><li><BadgeCheck aria-hidden="true" className="!fill-[#f9c0f9] !text-[#8b1ac8] !stroke-[1.5]" />Investigación y evidencia empírica</li><li><BadgeCheck aria-hidden="true" className="!fill-[#f9c0f9] !text-[#8b1ac8] !stroke-[1.5]" />Lenguaje accesible e inclusivo</li><li><BadgeCheck aria-hidden="true" className="!fill-[#f9c0f9] !text-[#8b1ac8] !stroke-[1.5]" />Diseño creativo y culturalmente pertinente</li></ul><Link className={`
  primary-button [&.primary-button]:inline-flex [&.primary-button]:items-center
  [&.primary-button]:justify-center [&.primary-button]:gap-[9px]
  [&.primary-button]:[border:1px_solid_transparent] [&.primary-button]:[font-weight:900]
  [&.primary-button]:tracking-[.04em] [&.primary-button]:rounded-[999px] [&.primary-button]:min-h-[50px]
  [&.primary-button]:[padding:13px_23px] [&.primary-button]:text-[.76rem]
  [&.primary-button]:[transition:transform_.2s,_background_.2s] [&.primary-button]:[background:var(--violet)]
  [&.primary-button]:text-[#fff] [&.primary-button_svg]:w-[17px] [&.primary-button:hover]:[background:#7014a2]
  [&.primary-button:hover]:[transform:translateY(-2px)] [&.primary-button:disabled]:opacity-[.6]
  [&.primary-button:disabled]:[cursor:wait] light-button [&.light-button]:w-[max-content]
  [&.light-button]:mt-[20px] [&.light-button]:[background:var(--yellow)] [&.light-button]:text-[var(--ink)]
  !text-base !min-h-16 !px-7
`} href="/store">Conoce las herramientas <ArrowRight /></Link></div></section>
  </main>;
}
