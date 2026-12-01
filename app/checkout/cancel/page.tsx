import Link from "next/link";
export default function CancelPage() { return <main className={`
  checkout-state [&.checkout-state]:grid [&.checkout-state]:[place-items:center]
  [&.checkout-state]:[align-content:center] [&.checkout-state]:min-h-[65vh] [&.checkout-state]:p-[40px]
  [&.checkout-state]:text-center [&.checkout-state_h1]:text-[4rem] [&.checkout-state>svg]:w-[55px]
  [&.checkout-state>svg]:h-[55px] [&.checkout-state>svg]:text-[var(--pink)] [&.checkout-state_p]:max-w-[520px]
  max-[650px]:[&.checkout-state_h1]:text-[3rem]
`}><span>Pago cancelado</span><h1>Tu canasta te espera.</h1><p>No se realizó ningún cargo. Puedes volver a la tienda cuando quieras.</p><Link className={`
  primary-button [&.primary-button]:inline-flex [&.primary-button]:items-center
  [&.primary-button]:justify-center [&.primary-button]:gap-[9px]
  [&.primary-button]:[border:1px_solid_transparent] [&.primary-button]:[font-weight:900]
  [&.primary-button]:tracking-[.04em] [&.primary-button]:rounded-[999px] [&.primary-button]:min-h-[50px]
  [&.primary-button]:[padding:13px_23px] [&.primary-button]:text-[.76rem]
  [&.primary-button]:[transition:transform_.2s,_background_.2s] [&.primary-button]:[background:var(--violet)]
  [&.primary-button]:text-[#fff] [&.primary-button_svg]:w-[17px] [&.primary-button:hover]:[background:#7014a2]
  [&.primary-button:hover]:[transform:translateY(-2px)] [&.primary-button:disabled]:opacity-[.6]
  [&.primary-button:disabled]:[cursor:wait]
`} href="/store">Volver a la tiendita</Link></main>; }
