import ContactTablet from "@/components/ContactTablet";
import BrandDecoration from "@/components/BrandDecoration";
import type { Metadata } from "next";
import { ArrowDownRight, MessageCircle, HeartHandshake } from "lucide-react";
import ContactSection from "@/components/ContactSection";

export const metadata: Metadata = { title: "Contacto" };

export default function ContactPage() {
  return (
    <main>
      <section className={`
        page-hero [&.page-hero_h1_em]:font-medium [&.page-hero_h1_em]:text-[var(--violet)]
        [&.page-hero]:[padding:clamp(70px,9vw,130px)_clamp(25px,7vw,110px)]
        [&.page-hero_h1]:text-[clamp(4.3rem,8vw,8rem)] [&.page-hero_h1]:font-medium
        [&.page-hero_h1]:tracking-[-.06em] [&.page-hero_h1]:leading-[1] [&.page-hero>div>p]:max-w-[520px]
        [&.page-hero>div>p]:font-serif [&.page-hero>div>p]:text-[1.4rem] contact-hero [&.contact-hero]:grid
        [&.contact-hero]:[grid-template-columns:1.2fr_.8fr] [&.contact-hero]:items-center [&.contact-hero]:gap-[40px]
        [&.contact-hero]:min-h-[590px]
        [&.contact-hero]:[background:radial-gradient(ellipse_at_95%_5%,#f6da4b66,transparent_45%),radial-gradient(ellipse_at_5%_90%,#ff55b633,transparent_55%),linear-gradient(125deg,#faf0ff,#f0defb_55%,#fff4dc)]
        [&.contact-hero]:[border-bottom:1px_solid_#8b1ac81a] [&.contact-hero_h1]:text-[clamp(3.2rem,6.5vw,7rem)]
        [&.contact-hero_h1]:leading-[1] [&.contact-hero_h1]:tracking-[-.06em] [&.contact-hero_h1]:mb-[24px]
        [&.contact-hero_h1_span]:text-[var(--pink)] [&.contact-hero_.brand-square]:opacity-[.28]
        [&.contact-hero_.square-outline]:rounded-[10px] [&.contact-hero_.square-extra-9]:opacity-[.5]
        [&.contact-hero_.square-extra-11]:opacity-[.5] max-[900px]:[&.contact-hero]:[grid-template-columns:1fr]
        max-[900px]:[&.contact-hero]:gap-[15px] max-[900px]:[&.contact-hero_h1]:text-[clamp(3rem,10vw,5rem)]
        branded-banner
      `}>
        <BrandDecoration variant="banner" />
        <div className={`
          contact-hero-copy [&.contact-hero-copy]:max-w-[730px] [&.contact-hero-copy>p]:max-w-[610px]
          [&.contact-hero-copy>p]:text-[#71577a] [&.contact-hero-copy>p]:text-[1.15rem]
          [&.contact-hero-copy>p]:leading-[1.8]
        `}>
          <span className={`
            eyebrow [&.eyebrow]:block [&.eyebrow]:mb-[18px] [&.eyebrow]:text-[.64rem] [&.eyebrow]:[font-weight:900]
            [&.eyebrow]:tracking-[.16em] [&.eyebrow]:uppercase [&.eyebrow.dark]:text-[var(--rose)] dark
          `}>Un espacio para conectar</span>
          <h1>Conversemos<span>.</span></h1>
          <p className="!font-sans !font-normal ">Cuéntame tu idea y creemos nuevas formas de aprender sobre sexualidad humana.</p>
          <a className={`
            primary-button [&.primary-button]:inline-flex [&.primary-button]:items-center
            [&.primary-button]:justify-center [&.primary-button]:gap-[9px]
            [&.primary-button]:[border:1px_solid_transparent] [&.primary-button]:[font-weight:900]
            [&.primary-button]:tracking-[.04em] [&.primary-button]:rounded-[999px] [&.primary-button]:min-h-[50px]
            [&.primary-button]:[padding:13px_23px] [&.primary-button]:text-[.76rem]
            [&.primary-button]:[transition:transform_.2s,_background_.2s] [&.primary-button]:[background:var(--violet)]
            [&.primary-button]:text-[#fff] [&.primary-button_svg]:w-[17px] [&.primary-button:hover]:[background:#7014a2]
            [&.primary-button:hover]:[transform:translateY(-2px)] [&.primary-button:disabled]:opacity-[.6]
            [&.primary-button:disabled]:[cursor:wait] contact-hero-link [&.contact-hero-link]:rounded-[30px]
            [&.contact-hero-link]:[box-shadow:0_8px_24px_#8b1ac826] !text-xl sm:!text-2xl
          `} href="#contacto">Escríbeme <ArrowDownRight /></a>
          <div className={`
            contact-hero-topics [&.contact-hero-topics]:flex [&.contact-hero-topics]:flex-wrap
            [&.contact-hero-topics]:gap-[20px] [&.contact-hero-topics]:mt-[28px] [&.contact-hero-topics]:text-[#765183]
            [&.contact-hero-topics]:text-[.8rem] [&.contact-hero-topics_span]:flex
            [&.contact-hero-topics_span]:items-center [&.contact-hero-topics_span]:gap-[8px]
            [&.contact-hero-topics_svg]:w-[18px]
          `}><span><MessageCircle />Preguntas</span><span><HeartHandshake />Colaboraciones</span></div>
        </div>
        <ContactTablet />
      </section>
      <div id="contacto"><ContactSection /></div>
    </main>
  );
}
