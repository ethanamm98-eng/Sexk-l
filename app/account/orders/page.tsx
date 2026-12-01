import BrandDecoration from "@/components/BrandDecoration";
import OrderProductImage from "@/components/OrderProductImage";
import { redirect } from "next/navigation";
import { PackageCheck } from "lucide-react";
import { formatCurrency } from "@/lib/format";
import { createClient } from "@/lib/supabase/server";
import { syncUserOrders } from "@/lib/order-fulfillment";
import { getOrderImages } from "@/lib/order-images";
import type { Order } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function OrdersPage() {
  const supabase = await createClient();
  if (!supabase) return <main className={`
    protected-message [&.protected-message]:grid [&.protected-message]:[place-items:center]
    [&.protected-message]:[align-content:center] [&.protected-message]:min-h-[65vh]
    [&.protected-message]:p-[40px] [&.protected-message]:text-center [&.protected-message_h1]:text-[4rem]
    max-[650px]:[&.protected-message_h1]:text-[3rem]
  `}><h1>Configura Supabase</h1><p>Las órdenes aparecerán aquí al conectar tu proyecto.</p></main>;

  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) redirect("/login?next=/account/orders");

  let syncError = "";
  try { await syncUserOrders(auth.user); }
  catch (error) { syncError = error instanceof Error ? error.message : "No pudimos actualizar tus compras. Intenta nuevamente."; }

  const { data, error: ordersError } = await supabase.from("orders")
    .select("*, order_items(*, products(image_url))")
    .eq("user_id", auth.user.id)
    .order("created_at", { ascending: false });
  const orders = (data || []) as Order[];
  const images = await getOrderImages(orders);

  return (
    <main className={`
      orders-page [&.orders-page]:[padding:75px_clamp(22px,8vw,130px)_120px] [&.orders-page>header_h1]:text-[5rem]
      [&.orders-page>section]:grid [&.orders-page>section]:gap-[18px] [&.orders-page>section]:max-w-[900px]
      max-[650px]:[&.orders-page]:[padding:55px_18px_90px] max-[650px]:[&.orders-page>header_h1]:text-[3.6rem]
    `}>
      <header className="branded-banner orders-hero">
        <BrandDecoration variant="banner" />
        <span className={`
          eyebrow [&.eyebrow]:block [&.eyebrow]:mb-[18px] [&.eyebrow]:text-[.64rem] [&.eyebrow]:[font-weight:900]
          [&.eyebrow]:tracking-[.16em] [&.eyebrow]:uppercase [&.eyebrow.dark]:text-[var(--rose)] dark
        `}>Tu cuenta</span>
        <h1>Mis órdenes</h1>
        <p>Historial de compras y estado de tus herramientas educativas.</p>
      </header>
      <section>
        {(syncError || ordersError) && <p role="alert" className="rounded-2xl border border-[#ead5fc] bg-white p-5 font-readable">{syncError || "No pudimos cargar tus órdenes. Intenta nuevamente."}</p>}
        {!orders.length && !syncError && !ordersError && (
          <div className={`
            empty-orders [&.empty-orders]:grid [&.empty-orders]:[place-items:center]
            [&.empty-orders]:[align-content:center] [&.empty-orders]:min-h-[350px] [&.empty-orders]:text-center
            [&.empty-orders_svg]:w-[42px] [&.empty-orders_svg]:h-[42px] [&.empty-orders_svg]:text-[var(--pink)]
            [&.empty-orders_p]:text-[#817276]
          `}><PackageCheck /><h2>Aún no tienes órdenes</h2><p>Cuando completes una compra, podrás seguirla desde aquí.</p></div>
        )}
        {orders.map(order => (
          <article className={`
            order-card [&.order-card]:p-[25px] [&.order-card]:[border:1px_solid_var(--line)]
            [&.order-card]:[background:var(--paper)] [&.order-card]:rounded-[20px] [&.order-card>div]:flex
            [&.order-card>div]:justify-between [&.order-card>div]:mb-[10px]
            [&.order-card>div:first-child_strong]:font-serif [&.order-card>div:first-child_strong]:text-[1.6rem]
            [&.order-card_b]:[padding:5px_8px] [&.order-card_b]:text-[#fff] [&.order-card_b]:[background:var(--pink)]
            [&.order-card_b]:text-[.56rem] [&.order-card_b]:uppercase [&.order-card_ul]:[margin:20px_0_0]
            [&.order-card_ul]:[padding:15px_0_0] [&.order-card_ul]:[border-top:1px_solid_var(--line)]
            [&.order-card_ul]:[list-style:none] [&.order-card_li]:flex [&.order-card_li]:justify-between
            [&.order-card_li]:[padding:5px_0] [&.order-card_li]:text-[.72rem] !font-readable !font-normal
            [&_*]:!font-readable
          `} key={order.id}>
            <div className="!flex-wrap !items-center !gap-3">
              <span className="!text-base !font-semibold !tracking-wide tabular-nums">Orden #{order.id.slice(0, 8).toUpperCase()}</span>
              <strong className="!font-semibold !text-2xl tabular-nums">{formatCurrency(order.total_cents)}</strong>
            </div>
            <div className="!flex-wrap !items-center !gap-3">
              <time dateTime={order.created_at} className="!text-base !leading-relaxed tabular-nums">
                {new Date(order.created_at).toLocaleDateString("es-PR", { dateStyle: "long", timeZone: "America/Puerto_Rico" })}
              </time>
              <b className="!rounded-full !px-3 !py-1.5 !text-xs">{order.status}</b>
            </div>
            {order.shipping_address && (
              <address className="my-5 rounded-xl bg-[#fff4fb] p-4 text-sm not-italic leading-relaxed">
                <strong>Dirección de envío</strong><br />{order.shipping_name}<br />
                {order.shipping_address.line1}
                {order.shipping_address.line2 && <><br />{order.shipping_address.line2}</>}
                <br />{[order.shipping_address.city, order.shipping_address.state, order.shipping_address.postal_code].filter(Boolean).join(", ")}
                <br />{order.shipping_address.country}
              </address>
            )}
            <ul>
              {order.order_items.map(item => (
                <li key={item.id} className="!items-center !gap-4 !py-4 !text-base !leading-relaxed">
                  <OrderProductImage
                    src={(item.stripe_product_id ? images.get(item.stripe_product_id) : null) || item.products?.image_url}
                    name={item.product_name}
                  />
                  <div className="!min-w-0 !flex-1">
                    <strong className="!block !font-semibold">{item.product_name}</strong>
                    <span className="!text-sm !text-[#705b78] tabular-nums">Cantidad: {item.quantity}</span>
                    <span className="!mt-1 !block !font-semibold !text-[#8b1ac8] tabular-nums sm:!hidden">{formatCurrency(item.unit_price_cents * item.quantity)}</span>
                  </div>
                  <span className="!hidden !shrink-0 !font-semibold tabular-nums sm:!block">{formatCurrency(item.unit_price_cents * item.quantity)}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </main>
  );
}
