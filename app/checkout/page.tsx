import CheckoutForm from "@/components/CheckoutForm";

export default async function CheckoutPage() {
  return <main className={`
    section [&.section]:[padding:clamp(70px,9vw,130px)_clamp(20px,6vw,90px)]
    max-[650px]:[&.section]:[padding:65px_18px] bg-[#fff7fc]
  `}><header className="mb-10"><span className={`
  eyebrow [&.eyebrow]:block [&.eyebrow]:mb-[18px] [&.eyebrow]:text-[.64rem] [&.eyebrow]:[font-weight:900]
  [&.eyebrow]:tracking-[.16em] [&.eyebrow]:uppercase [&.eyebrow.dark]:text-[var(--rose)] dark
`}>Tu pedido Sexkúl</span><h1 className="text-5xl">Envío y pago</h1></header><CheckoutForm /></main>;
}
