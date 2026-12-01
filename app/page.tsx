import { elegantLinkHover } from "@/lib/styles/controls";
import HomeHero from "@/components/HomeHero";
import Link from "next/link";
import { ArrowRight, BookOpen, Gamepad2, HeartHandshake } from "lucide-react";
import ContactSection from "@/components/ContactSection";
import PostMeta from "@/components/PostMeta";
import ProductCard from "@/components/ProductCard";
import { getPosts, getProducts } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [products, posts] = await Promise.all([getProducts(true), getPosts(2)]);

  return (
    <main className="[&_.eyebrow]:!text-[.82rem] max-[650px]:[&_.eyebrow]:!text-[.75rem]">
      <HomeHero />

      <div className={`
        home-section-divider [&.home-section-divider]:grid
        [&.home-section-divider]:[grid-template-columns:repeat(20,_minmax(0,_1fr))]
        [&.home-section-divider]:[grid-template-rows:repeat(2,_clamp(15px,_2.5vw,_34px))]
        [&.home-section-divider]:overflow-hidden [&.home-section-divider]:[background:#fff]
        [&.home-section-divider]:[border-block:5px_solid_#fff] [&.home-section-divider_span]:[background:#fff]
        [&.home-section-divider_span:nth-child(4n+1)]:[background:#f6da4b]
        [&.home-section-divider_span:nth-child(4n+3)]:[background:#ff55b6]
        [&.home-section-divider_span:nth-child(n+21)]:[background:#fff]
        [&.home-section-divider_span:nth-child(n+21):nth-child(4n+2)]:[background:#8b1ac8]
        [&.home-section-divider_span:nth-child(n+21):nth-child(4n)]:[background:#f6da4b] !m-0 !border-0 !p-0 !gap-0
      `} aria-hidden="true">
        {Array.from({ length: 40 }, (_, index) => <span key={index} />)}
      </div>

      {/* Mission section */}
      <section className={`
        mission-section [&.mission-section]:grid [&.mission-section]:[background:#fae6f4]
        [&.mission-section]:min-h-[640px]
        [&.mission-section]:[grid-template-columns:minmax(0,_1fr)_minmax(0,_1.15fr)]
        max-[900px]:[&.mission-section]:[grid-template-columns:1fr] max-[650px]:[&.mission-section]:flex
        max-[650px]:[&.mission-section]:flex-col !min-h-screen !items-stretch !bg-[#fae6f4] !py-0
      `}>
        <div className={`
          mission-artwork
          after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:z-10 after:w-[72px]
          after:bg-[#fae6f4] after:content-[''] after:[clip-path:polygon(100%_0,100%_100%,0_100%)]
          max-[900px]:after:inset-x-0 max-[900px]:after:top-auto max-[900px]:after:bottom-0
          max-[900px]:after:h-12 max-[900px]:after:w-full
          max-[900px]:after:[clip-path:polygon(0_100%,100%_0,100%_100%)]
          [&.mission-artwork]:relative [&.mission-artwork]:flex [&.mission-artwork]:items-center
          [&.mission-artwork]:justify-center [&.mission-artwork]:isolate [&.mission-artwork]:min-h-[580px]
          [&.mission-artwork]:overflow-hidden [&.mission-artwork]:[padding:60px_20px]
          [&.mission-artwork]:[background:radial-gradient(ellipse_at_45%_45%,_#fff_0%,_#fceef8_50%,_#efdff8_100%)]
          max-[900px]:[&.mission-artwork]:min-h-[470px] max-[650px]:[&.mission-artwork]:min-h-[350px]
          max-[650px]:[&.mission-artwork]:[padding:55px_16px_65px] !self-stretch !min-h-[720px] !py-20
          max-[900px]:!min-h-[580px] max-[650px]:!min-h-[460px] max-[650px]:!py-12
        `}>
          <div className={`
            mission-art-square [&.mission-art-square]:absolute [&.mission-art-square]:rounded-[14px]
            [&.mission-art-square]:[transform:rotate(13deg)] [&.mission-art-square]:pointer-events-none
            mission-art-square-yellow [&.mission-art-square-yellow]:w-[125px] [&.mission-art-square-yellow]:h-[125px]
            [&.mission-art-square-yellow]:top-[13%] [&.mission-art-square-yellow]:right-[12%]
            [&.mission-art-square-yellow]:[background:#f6da4b] [&.mission-art-square-yellow]:opacity-[.65]
            max-[650px]:[&.mission-art-square-yellow]:w-[85px] max-[650px]:[&.mission-art-square-yellow]:h-[85px]
          `} aria-hidden="true" />
          <div className={`
            mission-art-square [&.mission-art-square]:absolute [&.mission-art-square]:rounded-[14px]
            [&.mission-art-square]:[transform:rotate(13deg)] [&.mission-art-square]:pointer-events-none
            mission-art-square-purple [&.mission-art-square-purple]:w-[65px] [&.mission-art-square-purple]:h-[65px]
            [&.mission-art-square-purple]:bottom-[19%] [&.mission-art-square-purple]:left-[8%]
            [&.mission-art-square-purple]:[background:#8b1ac8] [&.mission-art-square-purple]:opacity-[.16]
            [&.mission-art-square-purple]:[transform:rotate(-12deg)]
          `} aria-hidden="true" />
          <div className={`
            mission-art-square [&.mission-art-square]:absolute [&.mission-art-square]:rounded-[14px]
            [&.mission-art-square]:[transform:rotate(13deg)] [&.mission-art-square]:pointer-events-none
            mission-art-square-outline [&.mission-art-square-outline]:w-[95px] [&.mission-art-square-outline]:h-[95px]
            [&.mission-art-square-outline]:top-[21%] [&.mission-art-square-outline]:left-[10%]
            [&.mission-art-square-outline]:[border:1px_solid_rgba(139,_26,_200,_.22)]
          `} aria-hidden="true" />
          <div className={`
            mission-tablet [&.mission-tablet]:relative [&.mission-tablet]:z-[1] [&.mission-tablet]:w-[min(100%,_620px)]
            [&.mission-tablet]:[transform:rotate(4deg)] [&.mission-tablet_img]:block [&.mission-tablet_img]:w-full
            [&.mission-tablet_img]:h-auto [&.mission-tablet_img]:[filter:drop-shadow(0_20px_18px_rgba(92,_35,_132,_.14))]
            max-[900px]:[&.mission-tablet]:w-[min(85%,_620px)] max-[650px]:[&.mission-tablet]:w-full
            max-[650px]:[&.mission-tablet]:[transform:rotate(2deg)] [&.mission-tablet::before]:[content:""]
            [&.mission-tablet::before]:absolute [&.mission-tablet::before]:z-[-1] [&.mission-tablet::before]:left-[12%]
            [&.mission-tablet::before]:right-[8%] [&.mission-tablet::before]:bottom-[-15px]
            [&.mission-tablet::before]:h-[30px] [&.mission-tablet::before]:rounded-[50%]
            [&.mission-tablet::before]:[background:radial-gradient(ellipse,_rgba(69,_23,_102,_.24)_0%,_rgba(69,_23,_102,_.1)_45%,_transparent_75%)]
            [&.mission-tablet::before]:[filter:blur(10px)]
            [&.mission-tablet::before]:[transform:rotate(-4deg)_scaleY(.75)]
            [&.mission-tablet::before]:pointer-events-none max-[650px]:[&.mission-tablet::before]:bottom-[-10px]
            max-[650px]:[&.mission-tablet::before]:h-[24px] max-[650px]:[&.mission-tablet::before]:[filter:blur(8px)]
          `}>
            <img
              src="/images/mission-ipad.svg"
              alt="Mapa de Sexkúl en un iPad: salud sexual, menstruación, sexualidad humana, género, consentimiento y autocuidado"
            />
          </div>
          <img className={`
            mission-art-pen [&.mission-art-pen]:absolute [&.mission-art-pen]:z-[2] [&.mission-art-pen]:w-[90px]
            [&.mission-art-pen]:h-[90px] [&.mission-art-pen]:object-contain [&.mission-art-pen]:bottom-[13%]
            [&.mission-art-pen]:right-[6%] [&.mission-art-pen]:[transform:rotate(15deg)]
            max-[650px]:[&.mission-art-pen]:w-[65px] max-[650px]:[&.mission-art-pen]:h-[65px]
            max-[650px]:[&.mission-art-pen]:bottom-[8%] max-[650px]:[&.mission-art-pen]:right-[6%]
          `} src="/images/pen-icon-white.svg" alt="" aria-hidden="true" />
          <span className={`
            mission-art-caption [&.mission-art-caption]:absolute [&.mission-art-caption]:bottom-[10%]
            [&.mission-art-caption]:left-[15%] [&.mission-art-caption]:text-[var(--violet)]
            [&.mission-art-caption]:font-serif [&.mission-art-caption]:italic [&.mission-art-caption]:text-[1.15rem]
            max-[650px]:[&.mission-art-caption]:bottom-[9%] max-[650px]:[&.mission-art-caption]:left-[8%]
            max-[650px]:[&.mission-art-caption]:text-[1rem]
          `}>Creatividad que conecta.</span>
        </div><div className={`
          mission-copy [&.mission-copy]:flex [&.mission-copy]:flex-col [&.mission-copy]:justify-center
          [&.mission-copy]:[padding:clamp(35px,_6vw,_90px)] [&.mission-copy_h2]:font-medium
          [&.mission-copy_h2]:tracking-[-.045em] [&.mission-copy_h2]:text-[clamp(2.8rem,_4.7vw,_5rem)]
          [&.mission-copy_h2]:leading-[1.05] [&.mission-copy_h2_em]:text-[var(--violet)]
          [&.mission-copy_p]:max-w-[680px] [&.mission-copy_p]:font-serif [&.mission-copy_p]:text-[1.35rem]
          [&.mission-copy_p]:leading-[1.55] max-[650px]:[&.mission-copy]:[padding:55px_22px] !self-stretch
          !bg-[#fae6f4] !py-20 max-[650px]:!py-12
        `}>
          <span className={`
            eyebrow [&.eyebrow]:block [&.eyebrow]:mb-[18px] [&.eyebrow]:text-[.64rem] [&.eyebrow]:[font-weight:900]
            [&.eyebrow]:tracking-[.16em] [&.eyebrow]:uppercase [&.eyebrow.dark]:text-[var(--rose)] dark
          `}>
            Nuestra misión
          </span>
          <h2>Aprender también puede sentirse {" "}
            <em>divertido, creativo y nuestro.</em>
          </h2>
          <p className="!font-sans !font-normal ">
            Reconociendo la histórica carencia de educación sexual en Puerto Rico, Sexkúl promueve un aprendizaje accesible,
            inclusivo y culturalmente pertinente, fundamentado en investigación científica y evidencia empírica.
          </p>
          <Link className={`underline-link
[&.underline-link_svg]:w-[17px] [&.underline-link]:flex [&.underline-link]:items-center [&.underline-link]:gap-[9px] [&.underline-link]:w-[max-content] [&.underline-link]:mt-[20px] [&.underline-link]:pb-[6px] [&.underline-link]:[border-bottom:1px_solid] [&.underline-link]:text-[.76rem] [&.underline-link]:[font-weight:900] !inline-flex !items-center !gap-3 !rounded-none !px-6 !py-4 !text-base !leading-relaxed ${elegantLinkHover}`} href="/about">
            La historia detrás de Sexkúl <ArrowRight />
          </Link>
        </div>
      </section>

      {/* Values Section */}
      <section className={`
        values block
        [&.values]:[border-top:1px_solid_var(--line)] [&.values]:[border-bottom:1px_solid_var(--line)]
        [&.values]:[background:var(--paper)] [&.values_article]:relative [&.values_article]:min-h-[310px]
        [&.values_article]:[padding:55px_clamp(28px,4vw,65px)]
        [&.values_article]:[border-right:1px_solid_var(--line)]
        [&.values_article]:[background:linear-gradient(150deg,_#fff_20%,_#fff9da)]
        [&.values_article:last-child]:[border:0] [&.values_svg]:w-[30px] [&.values_svg]:h-[30px]
        [&.values_svg]:text-[var(--violet)] [&.values_article>span]:absolute [&.values_article>span]:top-[55px]
        [&.values_article>span]:right-[50px] [&.values_article>span]:font-serif [&.values_article>span]:text-[1.1rem]
        [&.values_article>span]:text-[var(--violet)] [&.values_h3]:[margin:60px_0_12px] [&.values_h3]:text-[2rem]
        [&.values_h3]:mt-[25px] [&.values_p]:max-w-[340px] [&.values_p]:text-[#726568] [&.values_p]:leading-[1.7]
        max-[900px]:[&.values_article]:min-h-[auto]
        max-[900px]:[&.values_article]:[border-right:0]
        max-[900px]:[&.values_article]:[border-bottom:1px_solid_var(--line)]
        max-[650px]:[&.values_article]:[padding:40px_25px]
        [&.values_article:nth-child(2)]:[background:linear-gradient(145deg,_#fff,_#fceafa)]
        [&.values_article:nth-child(3)]:[background:linear-gradient(145deg,_#fff,_#f2e5fc)]
        [&.values_.value-graphic>svg]:absolute [&.values_.value-graphic>svg]:right-[-10px]
        [&.values_.value-graphic>svg]:bottom-0 [&.values_.value-graphic>svg]:w-[41px]
        [&.values_.value-graphic>svg]:h-[41px] [&.values_.value-graphic>svg]:p-[10px]
        [&.values_.value-graphic>svg]:[background:#fff] [&.values_.value-graphic>svg]:[border:1px_solid_var(--line)]
        [&.values_.value-graphic>svg]:rounded-[13px] [&.values_.value-graphic>svg]:text-[var(--violet)]
        [&.values_.value-graphic>svg]:[box-shadow:0_5px_15px_rgba(48,16,68,.08)]
        [&.values_.value-graphic-white]:[border:1px_solid_var(--line)]
        [&.values_.value-graphic-white]:[background:#fff] [&.values_.value-graphic-white]:rounded-[50%]
        [&.values_.value-graphic-white]:p-[10px] values-studio [&.values-studio]:block
        [&.values-studio]:[padding:clamp(65px,_8vw,_110px)_clamp(22px,_6vw,_90px)]
        [&.values-studio]:[background:radial-gradient(ellipse_at_90%_0,_#fbecff,_transparent_55%),_#fff]
        [&.values-studio]:[border-block:1px_solid_var(--line)] [&.values-studio_.value-card]:relative
        [&.values-studio_.value-card]:min-w-0 [&.values-studio_.value-card]:min-h-[380px]
        [&.values-studio_.value-card]:p-[28px]
        [&.values-studio_.value-card]:[border:1px_solid_rgba(139,_26,_200,_.16)]
        [&.values-studio_.value-card]:rounded-[24px]
        [&.values-studio_.value-card]:[box-shadow:0_14px_35px_rgba(48,_16,_68,_.05)]
        [&.values-studio_.value-card]:[transition:transform_.3s_ease,_box-shadow_.3s_ease]
        [&.values-studio_.value-card-play]:[background:linear-gradient(145deg,_#fffdf2,_#fff1ac)]
        [&.values-studio_.value-card-play]:[transform:rotate(-2deg)]
        [&.values-studio_.value-card-evidence]:[background:linear-gradient(145deg,_#fff8fc,_#ffe1f3)]
        [&.values-studio_.value-card-evidence]:[transform:translateY(20px)]
        [&.values-studio_.value-card-community]:[background:linear-gradient(145deg,_#fdfaff,_#eedcfc)]
        [&.values-studio_.value-card-community]:[transform:rotate(2deg)]
        [&.values-studio_.value-card:hover]:[transform:translateY(-6px)]
        [&.values-studio_.value-card:hover]:[box-shadow:0_20px_45px_rgba(48,_16,_68,_.1)]
        [&.values-studio_.value-graphic]:w-[95px] [&.values-studio_.value-graphic]:h-[95px]
        [&.values-studio_.value-graphic]:mb-[26px] [&.values-studio_h3]:[margin:0_0_16px]
        [&.values-studio_h3]:text-[clamp(1.65rem,_2.3vw,_2.3rem)] [&.values-studio_h3]:leading-[1.15]
        [&.values-studio_.value-card_p]:mb-[35px] [&.values-studio_.value-card_p]:text-[.9rem]
        [&.values-studio_.value-card_p]:leading-[1.75] max-[900px]:[&.values-studio_.value-card]:min-h-0
        max-[900px]:[&.values-studio_.value-card]:[transform:none]
        max-[900px]:[&.values-studio_.value-card:hover]:[transform:translateY(-4px)]
        max-[900px]:[&.values-studio_.value-card_p]:max-w-none
        motion-reduce:[&.values-studio_.value-card]:[transition:none]
      `} aria-labelledby="values-title">
        <div className={`
          values-intro [&.values-intro]:mb-[50px] [&.values-intro]:text-center [&.values-intro_h2]:mb-[20px]
          [&.values-intro_h2]:text-[clamp(2.5rem,_4.5vw,_4.7rem)] [&.values-intro_h2]:font-medium
          [&.values-intro_h2]:tracking-[-.04em] [&.values-intro_h2]:leading-[1.1]
          [&.values-intro_h2_em]:text-[var(--violet)] [&.values-intro_p]:text-[#726179]
          [&.values-intro_p]:text-[.95rem]
        `}>
          <span className={`
            eyebrow [&.eyebrow]:block [&.eyebrow]:mb-[18px] [&.eyebrow]:text-[.64rem] [&.eyebrow]:[font-weight:900]
            [&.eyebrow]:tracking-[.16em] [&.eyebrow]:uppercase [&.eyebrow.dark]:text-[var(--rose)] dark
          `}>Así aprendemos en Sexkúl</span>
          <h2 id="values-title">Curiosidad, creatividad<br /><em>y un poquito de juego.</em></h2>
          <p className="mx-auto text-center !text-[clamp(1.25rem,1.8vw,1.6rem)] !leading-relaxed">Tres ideas que dan vida a cada una de nuestras herramientas.</p>
        </div>
        <div className={`
          values-cards [&.values-cards]:grid [&.values-cards]:[grid-template-columns:repeat(3,_minmax(0,_1fr))]
          [&.values-cards]:gap-[clamp(20px,_3vw,_40px)] [&.values-cards]:items-stretch
          [&.values-cards]:[padding:12px_0_30px] max-[900px]:[&.values-cards]:[grid-template-columns:1fr]
          max-[900px]:[&.values-cards]:max-w-[620px] max-[900px]:[&.values-cards]:[margin-inline:auto]
          max-[900px]:[&.values-cards]:gap-[25px] [&_h3]:!text-[clamp(1.8rem,2.6vw,2.3rem)] [&_p]:!text-lg
          [&_p]:!leading-relaxed [&_.value-tag]:!text-sm [&_.value-number]:!text-xl
        `}>
          <article className="value-card value-card-play">
            <div className={`
              value-card-top [&.value-card-top]:flex [&.value-card-top]:items-center [&.value-card-top]:justify-between
              [&.value-card-top]:gap-[10px] [&.value-card-top]:mb-[24px]
            `}>
              <span className={`
                value-number [&.value-number]:text-[var(--violet)] [&.value-number]:font-serif
                [&.value-number]:text-[1.25rem]
              `}>01</span>
              <span className={`
                value-tag [&.value-tag]:[padding:6px_12px] [&.value-tag]:[border:1px_solid_rgba(139,_26,_200,_.15)]
                [&.value-tag]:rounded-[999px] [&.value-tag]:[background:rgba(255,255,255,.65)]
                [&.value-tag]:text-[var(--violet)] [&.value-tag]:text-[.65rem] [&.value-tag]:font-extrabold
                [&.value-tag]:tracking-[.07em] [&.value-tag]:uppercase
              `}>Explora</span>
            </div>
            <div className={`
              value-graphic [&.value-graphic]:relative [&.value-graphic]:grid [&.value-graphic]:[place-items:center]
              [&.value-graphic]:w-[100px] [&.value-graphic]:h-[100px] [&.value-graphic]:mb-[22px]
              [&.value-graphic_img]:w-full [&.value-graphic_img]:h-full [&.value-graphic_img]:object-contain
              value-graphic-yellow
            `}>
              <img src="/images/pen-icon-yellow.svg" alt="" />
              <Gamepad2 aria-hidden="true" />
            </div>
            <h3>Aprendizaje y juego</h3>
            <p>Herramientas que invitan a preguntar, participar y recordar.</p>
            <div className={`
              value-card-doodle [&.value-card-doodle]:flex [&.value-card-doodle]:gap-[5px] [&.value-card-doodle]:absolute
              [&.value-card-doodle]:bottom-[24px] [&.value-card-doodle]:right-[26px]
              [&.value-card-doodle]:[transform:rotate(-10deg)] [&.value-card-doodle_span]:w-[12px]
              [&.value-card-doodle_span]:h-[12px] [&.value-card-doodle_span]:rounded-[2px]
              [&.value-card-doodle_span]:[background:var(--pink)]
              [&.value-card-doodle_span:nth-child(2)]:[background:var(--yellow)]
              [&.value-card-doodle_span:nth-child(3)]:[background:var(--violet)]
            `} aria-hidden="true">
              <span /><span /><span />
            </div>
          </article>
          <article className="value-card value-card-evidence">
            <div className={`
              value-card-top [&.value-card-top]:flex [&.value-card-top]:items-center [&.value-card-top]:justify-between
              [&.value-card-top]:gap-[10px] [&.value-card-top]:mb-[24px]
            `}>
              <span className={`
                value-number [&.value-number]:text-[var(--violet)] [&.value-number]:font-serif
                [&.value-number]:text-[1.25rem]
              `}>02</span>
              <span className={`
                value-tag [&.value-tag]:[padding:6px_12px] [&.value-tag]:[border:1px_solid_rgba(139,_26,_200,_.15)]
                [&.value-tag]:rounded-[999px] [&.value-tag]:[background:rgba(255,255,255,.65)]
                [&.value-tag]:text-[var(--violet)] [&.value-tag]:text-[.65rem] [&.value-tag]:font-extrabold
                [&.value-tag]:tracking-[.07em] [&.value-tag]:uppercase
              `}>Descubre</span>
            </div>
            <div className={`
              value-graphic [&.value-graphic]:relative [&.value-graphic]:grid [&.value-graphic]:[place-items:center]
              [&.value-graphic]:w-[100px] [&.value-graphic]:h-[100px] [&.value-graphic]:mb-[22px]
              [&.value-graphic_img]:w-full [&.value-graphic_img]:h-full [&.value-graphic_img]:object-contain
              value-graphic-pink
            `}>
              <img src="/images/pen-icon-pink.svg" alt="" />
              <BookOpen aria-hidden="true" />
            </div>
            <h3>Basado en evidencia</h3>
            <p>Contenido responsable, claro y científicamente informado.</p>
            <div className={`
              value-card-doodle [&.value-card-doodle]:flex [&.value-card-doodle]:gap-[5px] [&.value-card-doodle]:absolute
              [&.value-card-doodle]:bottom-[24px] [&.value-card-doodle]:right-[26px]
              [&.value-card-doodle]:[transform:rotate(-10deg)] [&.value-card-doodle_span]:w-[12px]
              [&.value-card-doodle_span]:h-[12px] [&.value-card-doodle_span]:rounded-[2px]
              [&.value-card-doodle_span]:[background:var(--pink)]
              [&.value-card-doodle_span:nth-child(2)]:[background:var(--yellow)]
              [&.value-card-doodle_span:nth-child(3)]:[background:var(--violet)]
            `} aria-hidden="true">
              <span /><span /><span />
            </div>
          </article>
          <article className="value-card value-card-community">
            <div className={`
              value-card-top [&.value-card-top]:flex [&.value-card-top]:items-center [&.value-card-top]:justify-between
              [&.value-card-top]:gap-[10px] [&.value-card-top]:mb-[24px]
            `}>
              <span className={`
                value-number [&.value-number]:text-[var(--violet)] [&.value-number]:font-serif
                [&.value-number]:text-[1.25rem]
              `}>03</span>
              <span className={`
                value-tag [&.value-tag]:[padding:6px_12px] [&.value-tag]:[border:1px_solid_rgba(139,_26,_200,_.15)]
                [&.value-tag]:rounded-[999px] [&.value-tag]:[background:rgba(255,255,255,.65)]
                [&.value-tag]:text-[var(--violet)] [&.value-tag]:text-[.65rem] [&.value-tag]:font-extrabold
                [&.value-tag]:tracking-[.07em] [&.value-tag]:uppercase
              `}>Conecta</span>
            </div>
            <div className={`
              value-graphic [&.value-graphic]:relative [&.value-graphic]:grid [&.value-graphic]:[place-items:center]
              [&.value-graphic]:w-[100px] [&.value-graphic]:h-[100px] [&.value-graphic]:mb-[22px]
              [&.value-graphic_img]:w-full [&.value-graphic_img]:h-full [&.value-graphic_img]:object-contain
              value-graphic-white
            `}>
              <img src="/images/pen-icon-white.svg" alt="" />
              <HeartHandshake aria-hidden="true" />
            </div>
            <h3>Culturalmente pertinente</h3>
            <p>Educación diseñada desde y para nuestras comunidades.</p>
            <div className={`
              value-card-doodle [&.value-card-doodle]:flex [&.value-card-doodle]:gap-[5px] [&.value-card-doodle]:absolute
              [&.value-card-doodle]:bottom-[24px] [&.value-card-doodle]:right-[26px]
              [&.value-card-doodle]:[transform:rotate(-10deg)] [&.value-card-doodle_span]:w-[12px]
              [&.value-card-doodle_span]:h-[12px] [&.value-card-doodle_span]:rounded-[2px]
              [&.value-card-doodle_span]:[background:var(--pink)]
              [&.value-card-doodle_span:nth-child(2)]:[background:var(--yellow)]
              [&.value-card-doodle_span:nth-child(3)]:[background:var(--violet)]
            `} aria-hidden="true">
              <span /><span /><span />
            </div>
          </article>
        </div>
      </section>

      {/* Blog Section */}
      <section className={`
        section [&.section]:[padding:clamp(70px,9vw,130px)_clamp(20px,6vw,90px)]
        max-[650px]:[&.section]:[padding:65px_18px] journal-preview [&.journal-preview]:[background:var(--paper)]
      `}>
        <div className={`
          section-heading [&.section-heading_a_svg]:w-[17px] [&.section-heading]:flex [&.section-heading]:items-end
          [&.section-heading]:justify-between [&.section-heading]:gap-[30px] [&.section-heading]:mb-[45px]
          [&.section-heading_h2]:m-0 [&.section-heading_h2]:text-[clamp(3.3rem,6vw,6rem)]
          [&.section-heading_h2]:font-medium [&.section-heading_h2]:tracking-[-.05em]
          [&.section-heading_h2]:leading-[1.05] [&.section-heading>a]:flex [&.section-heading>a]:items-center
          [&.section-heading>a]:gap-[8px] [&.section-heading>a]:pb-[6px]
          [&.section-heading>a]:[border-bottom:1px_solid] [&.section-heading>a]:text-[.72rem]
          [&.section-heading>a]:[font-weight:900] max-[650px]:[&.section-heading]:items-start
          max-[650px]:[&.section-heading]:flex-col max-[650px]:[&.section-heading]:mb-[30px]
        `}>
          <div>
            <span className={`
              eyebrow [&.eyebrow]:block [&.eyebrow]:mb-[18px] [&.eyebrow]:text-[.64rem] [&.eyebrow]:[font-weight:900]
              [&.eyebrow]:tracking-[.16em] [&.eyebrow]:uppercase [&.eyebrow.dark]:text-[var(--rose)] dark
            `}>Notas para conversar</span>
            <h2>Desde el blog</h2>
          </div>
          <Link className={`section-view-all !text-base !px-6 !min-h-14 max-[650px]:!hidden ${elegantLinkHover}`} href="/blog">Ver todos los artículos <ArrowRight /></Link>
        </div>
        <div className={`
          post-grid [&.post-grid]:grid [&.post-grid]:[grid-template-columns:repeat(2,1fr)] [&.post-grid]:gap-[30px]
          max-[650px]:[&.post-grid]:[grid-template-columns:1fr]
        `}>{posts.map((post, index) => <Link className={`
  post-card [&.post-card:hover_img]:[transform:scale(1.04)] [&.post-card_small]:block
  [&.post-card_small]:[margin:19px_0_10px] [&.post-card_small]:text-[var(--rose)]
  [&.post-card_small]:[font-weight:900] [&.post-card_small]:uppercase [&.post-card_h3]:text-[2.25rem]
  [&.post-card_h3]:leading-[1.15] [&.post-card_h3]:mb-[15px] [&.post-card_p]:text-[#74676a]
  [&.post-card_p]:leading-[1.65] [&.post-card_p]:mb-[8px] [&.post-card]:block [&.post-card]:p-[22px]
  [&.post-card]:[border:1px_solid_rgba(139,26,200,.16)] [&.post-card]:rounded-[23px]
  [&.post-card]:[background:#fffdfb] [&.post-card]:[box-shadow:0_5px_22px_rgba(48,16,68,.035)]
  [&.post-card]:[transition:transform_.25s,_box-shadow_.25s] [&.post-card:hover]:[transform:translateY(-4px)]
  [&.post-card:hover]:[box-shadow:0_16px_38px_rgba(48,16,68,.08)] max-[650px]:[&.post-card]:p-[18px]
  [&.post-card:hover_.post-brand-logo]:[transform:none]
`} href={`/blog/${post.slug}`} key={post.id}>
          <div className={`
            post-image [&.post-image]:relative [&.post-image]:[aspect-ratio:16/9] [&.post-image]:overflow-hidden
            [&.post-image]:rounded-[18px] [&.post-image_img]:w-full [&.post-image_img]:h-full
            [&.post-image_img]:object-cover [&.post-image_img]:[transition:.5s] [&.post-image_span]:absolute
            [&.post-image_span]:right-0 [&.post-image_span]:bottom-0 [&.post-image_span]:[padding:12px_15px]
            [&.post-image_span]:[background:var(--paper)] [&.post-image_span]:font-serif
            [&.post-image_.post-brand-logo]:absolute [&.post-image_.post-brand-logo]:left-[16px]
            [&.post-image_.post-brand-logo]:bottom-[16px] [&.post-image_.post-brand-logo]:w-[60px]
            [&.post-image_.post-brand-logo]:h-[60px] [&.post-image_.post-brand-logo]:p-[8px]
            [&.post-image_.post-brand-logo]:object-contain [&.post-image_.post-brand-logo]:rounded-[16px]
            [&.post-image_.post-brand-logo]:[background:#fffffff0]
            [&.post-image_.post-brand-logo]:[box-shadow:0_6px_20px_#4c1b5522]
          `}><img className="!object-contain !bg-[#fffdf9]" src={post.cover_image_url || "/images/sex-education-tools.jpg"} alt="" />
            <span>0{index + 1}</span>
          </div>
          <PostMeta post={post} />
          <h3>{post.title}</h3><p>{post.excerpt}</p>
        </Link>
        )}
        </div>
        <div className="!mt-10 !hidden !justify-center max-[650px]:!flex">
          <Link href="/blog" className={`
            primary-button [&.primary-button]:inline-flex [&.primary-button]:items-center
            [&.primary-button]:justify-center [&.primary-button]:gap-[9px]
            [&.primary-button]:[border:1px_solid_transparent] [&.primary-button]:[font-weight:900]
            [&.primary-button]:tracking-[.04em] [&.primary-button]:rounded-[999px] [&.primary-button]:min-h-[50px]
            [&.primary-button]:[padding:13px_23px] [&.primary-button]:text-[.76rem]
            [&.primary-button]:[transition:transform_.2s,_background_.2s] [&.primary-button]:[background:var(--violet)]
            [&.primary-button]:text-[#fff] [&.primary-button_svg]:w-[17px] [&.primary-button:hover]:[background:#7014a2]
            [&.primary-button:hover]:[transform:translateY(-2px)] [&.primary-button:disabled]:opacity-[.6]
            [&.primary-button:disabled]:[cursor:wait] !min-h-[76px] !max-w-full !justify-center !rounded-full
            !bg-[#ff55b6] !px-8 !text-lg !text-white !shadow-lg transition-transform duration-300 hover:-translate-y-1
            motion-reduce:transform-none
          `}>
            Ver todos los artículos <ArrowRight />
          </Link>
        </div>
      </section>

      {/* Store Section */}
      <section className={`
        section [&.section]:[padding:clamp(70px,9vw,130px)_clamp(20px,6vw,90px)]
        max-[650px]:[&.section]:[padding:65px_18px] store-preview [&.store-preview]:[background:var(--cream)]
      `}>
        <div className={`
          section-heading [&.section-heading_a_svg]:w-[17px] [&.section-heading]:flex [&.section-heading]:items-end
          [&.section-heading]:justify-between [&.section-heading]:gap-[30px] [&.section-heading]:mb-[45px]
          [&.section-heading_h2]:m-0 [&.section-heading_h2]:text-[clamp(3.3rem,6vw,6rem)]
          [&.section-heading_h2]:font-medium [&.section-heading_h2]:tracking-[-.05em]
          [&.section-heading_h2]:leading-[1.05] [&.section-heading>a]:flex [&.section-heading>a]:items-center
          [&.section-heading>a]:gap-[8px] [&.section-heading>a]:pb-[6px]
          [&.section-heading>a]:[border-bottom:1px_solid] [&.section-heading>a]:text-[.72rem]
          [&.section-heading>a]:[font-weight:900] max-[650px]:[&.section-heading]:items-start
          max-[650px]:[&.section-heading]:flex-col max-[650px]:[&.section-heading]:mb-[30px]
        `}>
          <div>
            <span className={`
              eyebrow [&.eyebrow]:block [&.eyebrow]:mb-[18px] [&.eyebrow]:text-[.64rem] [&.eyebrow]:[font-weight:900]
              [&.eyebrow]:tracking-[.16em] [&.eyebrow]:uppercase [&.eyebrow.dark]:text-[var(--rose)] dark
            `}>Herramientas de juego</span>
            <h2>La tiendita Sexkúl</h2>
          </div>
          <Link className={`section-view-all !text-base !px-6 !min-h-14 max-[650px]:!hidden ${elegantLinkHover}`} href="/store">
            Ver todos los productos <ArrowRight />
          </Link>
        </div>
        <div className={`
          product-grid max-[1023px]:[&>article:nth-child(n+3)]:!hidden min-[651px]:max-[1023px]:!grid-cols-2
          [&.product-grid]:grid [&.product-grid]:[grid-template-columns:repeat(3,minmax(0,1fr))]
          [&.product-grid]:gap-[28px] [&.product-grid]:items-stretch
          max-[900px]:[&.product-grid]:[grid-template-columns:repeat(2,1fr)]
          max-[650px]:[&.product-grid]:[grid-template-columns:1fr] max-[650px]:[&.product-grid]:gap-[22px]
        `}>
          {products.slice(0, 3).map((product) => <ProductCard product={product} key={product.id} />)}
        </div>
        <div className="mt-10 flex justify-center">
          <Link href="/store" className={`
            primary-button [&.primary-button]:inline-flex [&.primary-button]:items-center
            [&.primary-button]:justify-center [&.primary-button]:gap-[9px]
            [&.primary-button]:[border:1px_solid_transparent] [&.primary-button]:[font-weight:900]
            [&.primary-button]:tracking-[.04em] [&.primary-button]:rounded-[999px] [&.primary-button]:min-h-[50px]
            [&.primary-button]:[padding:13px_23px] [&.primary-button]:text-[.76rem]
            [&.primary-button]:[transition:transform_.2s,_background_.2s] [&.primary-button]:[background:var(--violet)]
            [&.primary-button]:text-[#fff] [&.primary-button_svg]:w-[17px] [&.primary-button:hover]:[background:#7014a2]
            [&.primary-button:hover]:[transform:translateY(-2px)] [&.primary-button:disabled]:opacity-[.6]
            [&.primary-button:disabled]:[cursor:wait] !min-h-[88px] !rounded-full !px-14 !text-xl
            max-[650px]:!min-h-[76px] max-[650px]:!px-9 max-[650px]:!text-lg shadow-xl transition-transform duration-300
            hover:-translate-y-1 motion-reduce:transform-none
          `}>
            Explorar la tienda <ArrowRight />
          </Link>
        </div>
      </section>

      {/* Quote Section */}
      <section className={`
        quote-band [&.quote-band_a_svg]:w-[17px] [&.quote-band]:grid
        [&.quote-band]:[grid-template-columns:auto_1fr_auto] [&.quote-band]:items-center [&.quote-band]:gap-[40px]
        [&.quote-band]:[padding:70px_clamp(25px,7vw,110px)] [&.quote-band]:text-[#fff] [&.quote-band]:relative
        [&.quote-band]:overflow-hidden
        [&.quote-band]:[background:linear-gradient(110deg,_#571590,_#8b1ac8_52%,_#b633a6)]
        [&.quote-band>svg]:w-[42px] [&.quote-band>svg]:h-[42px] [&.quote-band_blockquote]:max-w-[1050px]
        [&.quote-band_blockquote]:m-0 [&.quote-band_blockquote]:font-serif [&.quote-band_blockquote]:leading-[1.12]
        [&.quote-band_blockquote]:text-[clamp(1.8rem,_3.6vw,_3.8rem)] [&.quote-band_a]:flex
        [&.quote-band_a]:items-center [&.quote-band_a]:gap-[8px] [&.quote-band_a]:whitespace-nowrap
        [&.quote-band_a]:text-[.7rem] [&.quote-band_a]:[font-weight:900]
        max-[650px]:[&.quote-band]:[grid-template-columns:1fr] max-[650px]:[&.quote-band]:gap-[22px]
        max-[650px]:[&.quote-band]:[padding:55px_24px] [&.quote-band_.quote-pen]:w-[108px]
        [&.quote-band_.quote-pen]:h-[108px] [&.quote-band_.quote-pen]:object-contain
        [&.quote-band_.quote-pen]:[transform:rotate(-10deg)] [&.quote-band::after]:[content:""]
        [&.quote-band::after]:w-[120px] [&.quote-band::after]:h-[120px] [&.quote-band::after]:absolute
        [&.quote-band::after]:right-[-35px] [&.quote-band::after]:top-[-35px]
        [&.quote-band::after]:[border:1px_solid_rgba(255,255,255,.2)] [&.quote-band::after]:rounded-[12px]
        [&.quote-band::after]:[transform:rotate(25deg)] [&.quote-band::after]:pointer-events-none
        max-[650px]:[&.quote-band_.quote-pen]:w-[85px] max-[650px]:[&.quote-band_.quote-pen]:h-[85px]
        max-[650px]:[&.quote-band_blockquote]:text-[2rem] quote-feature [&.quote-feature]:grid
        [&.quote-feature]:[grid-template-columns:minmax(230px,_.7fr)_minmax(0,_1.3fr)] [&.quote-feature]:items-center
        [&.quote-feature]:gap-[clamp(35px,_6vw,_90px)] [&.quote-feature]:[margin:0_clamp(18px,_4vw,_65px)_40px]
        [&.quote-feature]:[padding:clamp(45px,_6vw,_85px)] [&.quote-feature]:[border:1px_solid_rgba(255,255,255,.15)]
        [&.quote-feature]:rounded-[32px] [&.quote-feature]:text-[#fff]
        [&.quote-feature]:[background:radial-gradient(ellipse_at_5%_90%,_rgba(255,85,182,.26),_transparent_55%),_linear-gradient(120deg,_#4e126e,_#8b1ac8_65%,_#9727b5)]
        [&.quote-feature]:[box-shadow:0_20px_55px_rgba(91,23,128,.1)] [&.quote-feature::after]:top-[-60px]
        [&.quote-feature::after]:right-[-50px] [&.quote-feature::after]:w-[180px] [&.quote-feature::after]:h-[180px]
        [&.quote-feature_.eyebrow]:text-[#f6da4b] [&.quote-feature_.eyebrow]:leading-[1.7]
        [&.quote-feature_h2]:text-[clamp(2.8rem,_5vw,_5.5rem)] [&.quote-feature_h2]:font-medium
        [&.quote-feature_h2]:tracking-[-.045em] [&.quote-feature_h2]:leading-[1.02] [&.quote-feature_h2]:mb-[25px]
        [&.quote-feature_h2_em]:text-[#ffb3dc] [&.quote-feature_blockquote]:pl-[20px]
        [&.quote-feature_blockquote]:[border-left:2px_solid_rgba(246,218,75,.7)]
        [&.quote-feature_blockquote]:text-[clamp(1.2rem,_1.9vw,_1.65rem)] [&.quote-feature_blockquote]:leading-[1.6]
        [&.quote-feature_blockquote]:text-[#f8eafa] [&.quote-feature_a.quote-feature-link]:inline-flex
        [&.quote-feature_a.quote-feature-link]:gap-[12px] [&.quote-feature_a.quote-feature-link]:items-center
        [&.quote-feature_a.quote-feature-link]:justify-center
        [&.quote-feature_a.quote-feature-link]:[padding:14px_20px]
        [&.quote-feature_a.quote-feature-link]:[border:1px_solid_rgba(255,255,255,.25)]
        [&.quote-feature_a.quote-feature-link]:rounded-[999px]
        [&.quote-feature_a.quote-feature-link]:[background:#fff]
        [&.quote-feature_a.quote-feature-link]:text-[#68178d] [&.quote-feature_a.quote-feature-link]:text-[.76rem]
        [&.quote-feature_a.quote-feature-link]:[transition:transform_.25s_ease,_background_.25s_ease]
        [&.quote-feature_a.quote-feature-link_svg]:w-[18px] [&.quote-feature_a.quote-feature-link_svg]:h-[18px]
        [&.quote-feature_a.quote-feature-link:hover]:[background:#fff4bd]
        [&.quote-feature_a.quote-feature-link:hover]:[transform:translateY(-2px)]
        max-[900px]:[&.quote-feature]:[grid-template-columns:minmax(180px,_.6fr)_minmax(0,_1fr)]
        max-[900px]:[&.quote-feature]:gap-[30px] max-[900px]:[&.quote-feature]:[padding:45px_30px]
        max-[650px]:[&.quote-feature]:[grid-template-columns:1fr] max-[650px]:[&.quote-feature]:gap-[35px]
        max-[650px]:[&.quote-feature]:[margin:0_18px_25px] max-[650px]:[&.quote-feature]:[padding:32px_23px]
        max-[650px]:[&.quote-feature]:rounded-[24px] max-[650px]:[&.quote-feature_h2]:text-[3rem]
        max-[650px]:[&.quote-feature_blockquote]:pl-[15px] max-[650px]:[&.quote-feature_blockquote]:text-[1.25rem]
        max-[650px]:[&.quote-feature_a.quote-feature-link]:w-full
        motion-reduce:[&.quote-feature_a.quote-feature-link]:[transition:none] !py-24 max-[650px]:!py-14
      `} aria-labelledby="quote-feature-title">
        <div className={`
          quote-feature-art [&.quote-feature-art]:relative [&.quote-feature-art]:grid
          [&.quote-feature-art]:[place-items:center] [&.quote-feature-art]:min-h-[310px] [&.quote-feature-art]:isolate
          max-[650px]:[&.quote-feature-art]:min-h-[230px] max-[650px]:[&.quote-feature-art]:w-[min(100%,_280px)]
          max-[650px]:[&.quote-feature-art]:[margin-inline:auto]
        `} aria-hidden="true">
          <div className={`
            quote-art-orbit [&.quote-art-orbit]:absolute [&.quote-art-orbit]:w-[260px] [&.quote-art-orbit]:h-[260px]
            [&.quote-art-orbit]:[border:1px_solid_rgba(255,255,255,.22)] [&.quote-art-orbit]:rounded-[50%]
            [&.quote-art-orbit]:[transform:rotate(-15deg)] [&.quote-art-orbit::after]:[content:""]
            [&.quote-art-orbit::after]:absolute [&.quote-art-orbit::after]:[inset:20px_-15px]
            [&.quote-art-orbit::after]:[border:1px_dashed_rgba(255,255,255,.16)] [&.quote-art-orbit::after]:rounded-[50%]
            max-[900px]:[&.quote-art-orbit]:w-[200px] max-[900px]:[&.quote-art-orbit]:h-[200px]
          `} />
          <span className={`
            quote-art-square [&.quote-art-square]:absolute [&.quote-art-square]:rounded-[8px] quote-art-square-yellow
            [&.quote-art-square-yellow]:w-[38px] [&.quote-art-square-yellow]:h-[38px]
            [&.quote-art-square-yellow]:top-[8%] [&.quote-art-square-yellow]:right-[7%]
            [&.quote-art-square-yellow]:[background:var(--yellow)] [&.quote-art-square-yellow]:[transform:rotate(18deg)]
          `} />
          <span className={`
            quote-art-square [&.quote-art-square]:absolute [&.quote-art-square]:rounded-[8px] quote-art-square-pink
            [&.quote-art-square-pink]:w-[30px] [&.quote-art-square-pink]:h-[30px] [&.quote-art-square-pink]:bottom-[15%]
            [&.quote-art-square-pink]:left-[4%] [&.quote-art-square-pink]:[background:var(--pink)]
            [&.quote-art-square-pink]:[transform:rotate(-12deg)]
          `} />
          <span className={`
            quote-art-square [&.quote-art-square]:absolute [&.quote-art-square]:rounded-[8px] quote-art-square-outline
            [&.quote-art-square-outline]:w-[53px] [&.quote-art-square-outline]:h-[53px]
            [&.quote-art-square-outline]:top-[15%] [&.quote-art-square-outline]:left-[2%]
            [&.quote-art-square-outline]:[border:1px_solid_rgba(255,255,255,.4)]
            [&.quote-art-square-outline]:[transform:rotate(-15deg)]
          `} />
          <img className={`
            quote-feature-pen [&.quote-feature-pen]:relative [&.quote-feature-pen]:z-[1] [&.quote-feature-pen]:w-[190px]
            [&.quote-feature-pen]:h-[190px] [&.quote-feature-pen]:object-contain
            [&.quote-feature-pen]:[transform:rotate(-15deg)]
            [&.quote-feature-pen]:[filter:drop-shadow(0_16px_18px_rgba(39,6,56,.2))]
            max-[900px]:[&.quote-feature-pen]:w-[145px] max-[900px]:[&.quote-feature-pen]:h-[145px]
          `} src="/images/pen-icon-yellow.svg" alt="" />
          <span className={`
            quote-art-label [&.quote-art-label]:absolute [&.quote-art-label]:bottom-0 [&.quote-art-label]:text-[.66rem]
            [&.quote-art-label]:font-bold [&.quote-art-label]:tracking-[.1em] [&.quote-art-label]:uppercase
            [&.quote-art-label]:text-[#f4d8ff]
          `}>Jugar. Crear. Conversar.</span>
        </div>
        <div className={`
          quote-feature-copy [&.quote-feature-copy]:relative [&.quote-feature-copy]:z-[1] isolate !pt-0
        `}>
          <span className={`
            eyebrow [&.eyebrow]:block [&.eyebrow]:mb-[18px] [&.eyebrow]:text-[.64rem] [&.eyebrow]:[font-weight:900]
            [&.eyebrow]:tracking-[.16em] [&.eyebrow]:uppercase [&.eyebrow.dark]:text-[var(--rose)]
          `}>La creatividad abre conversaciones</span>
          <h2 id="quote-feature-title" className="pointer-events-none !relative !inset-auto !z-auto !mt-0 !mb-8 !font-serif !font-normal !text-[clamp(2.5rem,4.8vw,5rem)] !leading-[1.1] !tracking-tight !opacity-40 !text-transparent [-webkit-text-stroke:1.25px_white] [&_em]:!text-transparent [&_em]:!font-normal [&_em]:!not-italic">
            Menos silencio.<br /><em>Más curiosidad.</em>
          </h2>
          <p className="quote-feature-message !max-w-none !border-0 !pl-0 !text-[clamp(1.9rem,3.5vw,3.25rem)] !font-bold !leading-[1.4] !text-white">
            El juego y el ocio saludable ayudan a disminuir la seriedad sobre temas vulnerables {" "}
            <span className={`
              quote-highlight [&.quote-highlight]:text-[#f6da4b] [&.quote-highlight]:font-sans
              [&.quote-highlight]:[font-weight:750] [&.quote-highlight]:not-italic [&.quote-highlight]:tracking-[-.035em]
            `}>como pueden ser asuntos de la sexualidad humana.</span>
          </p>
          <div className={`
            quote-feature-bottom [&.quote-feature-bottom]:flex [&.quote-feature-bottom]:items-center
            [&.quote-feature-bottom]:justify-between [&.quote-feature-bottom]:flex-wrap
            [&.quote-feature-bottom]:gap-[22px] [&.quote-feature-bottom]:mt-[32px]
            max-[650px]:[&.quote-feature-bottom]:items-start max-[650px]:[&.quote-feature-bottom]:flex-col
          `}>
            <span className={`
              quote-feature-signature [&.quote-feature-signature]:max-w-[220px] [&.quote-feature-signature]:text-[.77rem]
              [&.quote-feature-signature]:leading-[1.65] [&.quote-feature-signature]:text-[#efd7f9] !text-xl
              !leading-relaxed
            `}>Con evidencia, creatividad y cuidado.</span>
            <Link className="quote-feature-link !min-h-16 !rounded-full !px-8 !text-base" href="/blog">
              Leer y aprender <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <ContactSection />
    </main>
  );
}
