import InstagramLink from "./InstagramLink";
import { Mail } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return <footer className={`
    site-footer [&.site-footer]:grid [&.site-footer]:[grid-template-columns:1.6fr_.7fr_1fr]
    [&.site-footer]:gap-[50px] [&.site-footer]:[padding:70px_clamp(25px,6vw,90px)_30px]
    [&.site-footer]:text-[#fff] [&.site-footer]:[background:var(--violet)] [&.site-footer>div]:flex
    [&.site-footer>div]:flex-col [&.site-footer>div]:items-start [&.site-footer>div]:gap-[10px]
    [&.site-footer_p]:max-w-[440px] [&.site-footer_p]:leading-[1.6] [&.site-footer_p]:text-[#f5e8fc]
    [&.site-footer_strong]:mb-[10px] [&.site-footer_strong]:text-[.65rem] [&.site-footer_strong]:tracking-[.1em]
    [&.site-footer_strong]:uppercase [&.site-footer_strong]:text-[var(--yellow)]
    [&.site-footer_a:not(.wordmark)]:text-[.75rem] [&.site-footer>small]:[grid-column:1/-1]
    [&.site-footer>small]:pt-[28px] [&.site-footer>small]:[border-top:1px_solid_rgba(255,255,255,.15)]
    [&.site-footer>small]:text-[.62rem] [&.site-footer>small]:text-[#f5e8fc]
    max-[900px]:[&.site-footer]:[grid-template-columns:1fr_1fr]
    max-[900px]:[&.site-footer>div:first-child]:[grid-column:1/-1]
    max-[650px]:[&.site-footer]:[grid-template-columns:1fr] max-[650px]:[&.site-footer]:[padding:55px_24px_25px]
    max-[650px]:[&.site-footer>div:first-child]:[grid-column:auto] [&_p]:!text-lg [&_p]:!leading-relaxed
    [&_a]:!text-lg [&_strong]:!text-xl [&>small]:!text-base [&_.brand-name]:!text-4xl
    [&_.brand-name_small]:!text-base [&_a]:break-words
    !bg-[radial-gradient(ellipse_at_0_100%,#ffedf7,transparent_60%),linear-gradient(120deg,#fffaf0,#fff_50%,#f8efff)]
    !text-[#51305f] [&_p]:!text-[#65596c] [&_small]:!text-[#65596c] [&_strong]:!text-[#8b1ac8]
    [&_.footer-logo_img]:![filter:none] [&>small]:!border-[#8b1ac8]/15 [&_a]:transition-colors
    [&_a:hover]:text-[#8b1ac8]
  `}><div><Link className={`
  brand-logo [&.brand-logo]:flex [&.brand-logo]:items-center [&.brand-logo]:[flex:0_0_auto]
  [&.brand-logo]:gap-[12px] [&.brand-logo_img]:block [&.brand-logo_img]:object-contain
  [&.brand-logo_img]:w-[43px] [&.brand-logo_img]:h-[59px] max-[650px]:[&.brand-logo_img]:w-[32px]
  max-[650px]:[&.brand-logo_img]:h-[47px] footer-logo [&.footer-logo_img]:[filter:brightness(0)_invert(1)]
  [&.footer-logo_img]:w-[50px] [&.footer-logo_img]:h-[70px]
`} href="/"><img src="/images/pen-icon-pink.svg" className="!h-14 !w-14 !shrink-0 ![filter:none]" alt="" /><span className={`
  brand-name [&.brand-name]:font-serif [&.brand-name]:text-[1.8rem] [&.brand-name]:font-bold
  [&.brand-name]:whitespace-nowrap [&.brand-name]:tracking-[-.035em] [&.brand-name_small]:text-[.65rem]
  [&.brand-name_small]:tracking-[.03em] max-[650px]:[&.brand-name]:text-[1.5rem]
`}>Sexkúl <small>MR</small></span></Link><p>Herramientas educativas de sexualidad humana creadas en Puerto Rico.</p></div><div><strong>Explora</strong><Link href="/about">Sobre Sexk<span className="!font-[Georgia,serif] !font-normal">ú</span>l</Link><Link href="/store">Tiendita</Link><Link href="/blog">Blog</Link><Link href="/contact">Contacto</Link><Link href="/support">Soporte t<span className="!font-[Georgia,serif] !font-normal">é</span>cnico</Link><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms <span className="!font-[Georgia,serif] !font-normal">&amp;</span> Conditions</Link></div><div><strong>Contacto</strong><a className="!inline-flex !items-center !gap-2 !font-[Georgia,serif] !font-normal !tracking-[0.01em]" href="mailto:sexed.mitchell@gmail.com"><Mail aria-hidden="true" className="!h-5 !w-5 !shrink-0" />sexed.mitchell@gmail.com</a><InstagramLink className="!text-lg !leading-relaxed [&>span]:!font-[Georgia,serif] [&>span]:!font-normal [&>span]:!tracking-[0.01em]" /></div><small>© {new Date().getFullYear()} Sexkúl MR · Educación con evidencia, creatividad y cuidado.<span className="!mt-3 !block !font-[Georgia,serif] !font-normal !tracking-[0.015em]">Website creado por <a href="https://ethan-market.com" target="_blank" rel="noopener noreferrer" className="!font-[Georgia,serif] !font-normal !underline !decoration-[#c72a85]/40 !underline-offset-4">EA Market</a></span></small></footer>;
}
