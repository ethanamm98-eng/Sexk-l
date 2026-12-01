import Link from "next/link";
import { cookies } from "next/headers";
import { checkoutCookie, validCheckoutToken } from "@/lib/checkout-security";
import { CheckCircle2 } from "lucide-react";
import CheckoutComplete from "@/components/CheckoutComplete";
import { createClient } from "@/lib/supabase/server";
import { stripeClient } from "@/lib/stripe";
import { fulfillSession, isPaidSession, sessionBelongsToUser } from "@/lib/order-fulfillment";

export const dynamic = "force-dynamic";

export default async function SuccessPage({ searchParams }: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;
  const client = await createClient();
  const { data } = client ? await client.auth.getUser() : { data: { user: null } };
  const token = (await cookies()).get(`${checkoutCookie}-${session_id}`)?.value;
  const stripe = stripeClient();
  let verified = false;
  let message = "No pudimos verificar este pago. Revisa tus órdenes o intenta nuevamente.";

  if (stripe && session_id?.startsWith("cs_")) {
    try {
      const session = await stripe.checkout.sessions.retrieve(session_id);
      if ((data.user && await sessionBelongsToUser(stripe, session, data.user)) || validCheckoutToken(token, session.metadata?.checkout_token)) {
        verified = isPaidSession(session);
        if (verified) {
          message = "Tu pago fue confirmado. Recibirás la confirmación y la factura por correo.";
          try { await fulfillSession(stripe, session, session.metadata?.user_id || null); }
          catch { message = "Tu pago fue confirmado. Estamos sincronizando la orden; consulta tu historial en unos momentos."; }
        } else {
          message = "Tu pago todavía está pendiente de confirmación. Conservamos tu canasta mientras se procesa.";
        }
      }
    } catch { /* Keep the verification message and preserve the cart. */ }
  }

  return (
    <main className={`
      checkout-state [&.checkout-state]:grid [&.checkout-state]:[place-items:center]
      [&.checkout-state]:[align-content:center] [&.checkout-state]:min-h-[65vh] [&.checkout-state]:p-[40px]
      [&.checkout-state]:text-center [&.checkout-state_h1]:text-[4rem] [&.checkout-state>svg]:w-[55px]
      [&.checkout-state>svg]:h-[55px] [&.checkout-state>svg]:text-[var(--pink)] [&.checkout-state_p]:max-w-[520px]
      max-[650px]:[&.checkout-state_h1]:text-[3rem]
    `}>
      {verified && <><CheckoutComplete sessionId={session_id!} /><CheckCircle2 /></>}
      <span>{verified ? "Pago recibido" : "Estado del pago"}</span>
      <h1>{verified ? "¡Gracias por apoyar a Sexkúl!" : "Revisemos tu compra"}</h1>
      <p>{message}</p>
      <Link className={`
        primary-button [&.primary-button]:inline-flex [&.primary-button]:items-center
        [&.primary-button]:justify-center [&.primary-button]:gap-[9px]
        [&.primary-button]:[border:1px_solid_transparent] [&.primary-button]:[font-weight:900]
        [&.primary-button]:tracking-[.04em] [&.primary-button]:rounded-[999px] [&.primary-button]:min-h-[50px]
        [&.primary-button]:[padding:13px_23px] [&.primary-button]:text-[.76rem]
        [&.primary-button]:[transition:transform_.2s,_background_.2s] [&.primary-button]:[background:var(--violet)]
        [&.primary-button]:text-[#fff] [&.primary-button_svg]:w-[17px] [&.primary-button:hover]:[background:#7014a2]
        [&.primary-button:hover]:[transform:translateY(-2px)] [&.primary-button:disabled]:opacity-[.6]
        [&.primary-button:disabled]:[cursor:wait]
      `} href={data.user ? "/account/orders" : "/store"}>{data.user ? "Ver mis órdenes" : "Volver a la tienda"}</Link>
    </main>
  );
}
