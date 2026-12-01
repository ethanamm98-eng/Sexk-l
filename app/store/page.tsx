import BrandDecoration from "@/components/BrandDecoration";
import type { Metadata } from "next";
import ProductCard from "@/components/ProductCard";
import { getProducts } from "@/lib/queries";

export const metadata: Metadata = { title: "Tiendita" };
export const dynamic = "force-dynamic";

export default async function StorePage() {
  const products = await getProducts();
  return <main><section className={`
    shop-hero [&.shop-hero_h1_em]:font-medium [&.shop-hero_h1_em]:text-[var(--violet)]
    [&.shop-hero_h1]:text-[clamp(4.3rem,8vw,8rem)] [&.shop-hero_h1]:font-medium
    [&.shop-hero_h1]:tracking-[-.06em] [&.shop-hero_h1]:leading-[1]
    [&.shop-hero]:[padding:clamp(75px,10vw,150px)_clamp(25px,7vw,110px)_55px] [&.shop-hero]:[background:#fff9d8]
    [&.shop-hero]:[border-bottom:1px_solid_var(--line)] [&.shop-hero_p]:max-w-[590px] [&.shop-hero_p]:font-serif
    [&.shop-hero_p]:text-[1.35rem] max-[650px]:[&.shop-hero]:[padding:65px_20px_40px] branded-banner
    !bg-[radial-gradient(ellipse_at_90%_15%,#ffcae6,transparent_50%),radial-gradient(ellipse_at_10%_95%,#f6da4b55,transparent_45%),linear-gradient(120deg,#fff8e8,#f3e5ff)]
  `}><BrandDecoration variant="banner" /><div className="relative z-10 max-w-4xl"><div><span className={`
  eyebrow [&.eyebrow]:block [&.eyebrow]:mb-[18px] [&.eyebrow]:text-[.64rem] [&.eyebrow]:[font-weight:900]
  [&.eyebrow]:tracking-[.16em] [&.eyebrow]:uppercase [&.eyebrow.dark]:text-[var(--rose)] dark
`}>Herramientas para conversar</span><h1>Tiendita <em>Sexkúl</em></h1><p className="!font-sans !font-normal">Recursos educativos creados con evidencia, creatividad y contexto boricua.</p></div></div></section><section className={`
  section [&.section]:[padding:clamp(70px,9vw,130px)_clamp(20px,6vw,90px)]
  max-[650px]:[&.section]:[padding:65px_18px]
`}><div className={`
  shop-toolbar [&.shop-toolbar]:flex [&.shop-toolbar]:justify-between [&.shop-toolbar]:mb-[30px]
  [&.shop-toolbar]:pb-[15px] [&.shop-toolbar]:[border-bottom:1px_solid_var(--line)]
  [&.shop-toolbar]:font-extrabold [&.shop-toolbar]:text-[.8rem] [&.shop-toolbar_p]:m-0
  [&.shop-toolbar_p]:text-[#817276] max-[650px]:[&.shop-toolbar]:items-start
  max-[650px]:[&.shop-toolbar]:flex-col max-[650px]:[&.shop-toolbar]:gap-[7px]
`}><span>{products.length} productos</span><p>Envíos desde Puerto Rico · Pago seguro con Stripe</p></div>{products.length ? <div className={`
  product-grid [&.product-grid]:grid [&.product-grid]:[grid-template-columns:repeat(3,minmax(0,1fr))]
  [&.product-grid]:gap-[28px] [&.product-grid]:items-stretch
  max-[900px]:[&.product-grid]:[grid-template-columns:repeat(2,1fr)]
  max-[650px]:[&.product-grid]:[grid-template-columns:1fr] max-[650px]:[&.product-grid]:gap-[22px]
`}>{products.map((product) => <ProductCard product={product} key={product.id} />)}</div> : <div className={`
  catalog-empty [&.catalog-empty]:p-[55px] [&.catalog-empty]:[border:1px_solid_var(--line)]
  [&.catalog-empty]:text-center [&.catalog-empty]:[background:var(--paper)] [&.catalog-empty_h2]:text-[2rem]
`}><h2>La tienda se está preparando</h2><p>Configura Stripe y un precio predeterminado de pago único para cada producto.</p></div>}</section></main>;
}
