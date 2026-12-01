"use client";

import { Minus, Plus, Trash2, X } from "lucide-react";
import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { productImage } from "@/lib/product-image";
import { formatCurrency } from "@/lib/format";
import { navIconButton } from "@/lib/styles/controls";
import { useCart } from "./CartProvider";

export default function CartDrawer() {
  const { items, total, open, setOpen, update, remove } = useCart();

  const [visible, setVisible] = useState(open);
  const backdrop = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    if (open) {
      setVisible(true);
      return;
    }
    if (!visible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      return;
    }
    const exit = panel.current?.animate([
      { transform: "translateX(0)", opacity: 1 },
      { transform: "translateX(100%)", opacity: 0 },
    ], { duration: 320, easing: "cubic-bezier(.4,0,1,1)", fill: "forwards" });
    const fade = backdrop.current?.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 320, fill: "forwards",
    });
    const timer = window.setTimeout(() => setVisible(false), 320);
    return () => { window.clearTimeout(timer); exit?.cancel(); fade?.cancel(); };
  }, [open, visible]);

  useEffect(() => {
    if (!visible) return;
    const previous = document.activeElement as HTMLElement | null;
    const frame = requestAnimationFrame(() => panel.current?.querySelector<HTMLButtonElement>("button")?.focus());
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "Tab") {
        const controls = Array.from(panel.current?.querySelectorAll<HTMLElement>('button:not([disabled]), input:not([disabled]), a[href], [tabindex="0"]') || []);
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener("keydown", close);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", close);
      if (previous?.isConnected) previous.focus();
    };
  }, [visible, setOpen]);

  function checkout() {
    setOpen(false);
    window.location.href = "/checkout";
  }

  return <>
    <button className={`cart-trigger
[&.cart-trigger]:flex [&.cart-trigger]:items-center [&.cart-trigger]:gap-[7px] [&.cart-trigger]:[border:0] [&.cart-trigger]:[background:transparent] [&.cart-trigger]:relative [&.cart-trigger]:p-[8px] [&.cart-trigger]:text-[var(--ink)] [&.cart-trigger_svg]:w-[19px] [&.cart-trigger>span]:absolute [&.cart-trigger>span]:top-0 [&.cart-trigger>span]:right-[-1px] [&.cart-trigger>span]:grid [&.cart-trigger>span]:[place-items:center] [&.cart-trigger>span]:w-[17px] [&.cart-trigger>span]:h-[17px] [&.cart-trigger>span]:rounded-[50%] [&.cart-trigger>span]:text-[.55rem] [&.cart-trigger>span]:[font-weight:900] [&.cart-trigger>span]:text-[#fff] [&.cart-trigger>span]:[background:var(--violet)] ${navIconButton}`} type="button" onClick={() => setOpen(true)} aria-label="Abrir canasta"><img src="/images/basket-sexkul.svg" alt="" className="h-8 w-8" />
      <CartCount />
    </button>
    {visible && createPortal(<div ref={backdrop} className={`
      drawer-backdrop [body:has(_&.drawer-backdrop)]:overflow-hidden [&.drawer-backdrop]:fixed
      [&.drawer-backdrop]:[inset:0] [&.drawer-backdrop]:[background:rgba(27,8,19,.55)]
      [&.drawer-backdrop]:[backdrop-filter:blur(3px)] [&.drawer-backdrop]:z-[200] !bg-[#361340]/35 backdrop-blur-sm
      motion-safe:animate-cart-backdrop
    `} onMouseDown={() => setOpen(false)}>
      <aside ref={panel} className={`
        cart-drawer [&.cart-drawer]:absolute [&.cart-drawer]:top-0 [&.cart-drawer]:right-0 [&.cart-drawer]:grid
        [&.cart-drawer]:w-[min(460px,100%)] [&.cart-drawer]:[box-shadow:-20px_0_60px_rgba(25,5,15,.2)]
        [&.cart-drawer]:[background:#fff] [&.cart-drawer]:text-[var(--ink)] [&.cart-drawer]:h-[100dvh]
        [&.cart-drawer]:[grid-template-rows:auto_minmax(0,_1fr)_auto] [&.cart-drawer>header]:flex
        [&.cart-drawer>header]:items-center [&.cart-drawer>header]:justify-between [&.cart-drawer>header]:p-[28px]
        [&.cart-drawer>header]:[border-bottom:1px_solid_var(--line)] [&.cart-drawer>header]:[background:#fff]
        [&.cart-drawer>header]:text-[var(--ink)] [&.cart-drawer>header_span]:text-[var(--pink)]
        [&.cart-drawer>header_span]:text-[.6rem] [&.cart-drawer>header_span]:[font-weight:900]
        [&.cart-drawer>header_span]:uppercase [&.cart-drawer_h2]:[margin:2px_0] [&.cart-drawer_h2]:text-[2.4rem]
        [&.cart-drawer_header_button]:[border:0] [&.cart-drawer_header_button]:[background:transparent]
        [&.cart-drawer>footer]:[padding:25px_28px] [&.cart-drawer>footer]:[border-top:1px_solid_var(--line)]
        [&.cart-drawer>footer]:[background:#fff] [&.cart-drawer>footer]:text-[var(--ink)]
        [&.cart-drawer>footer]:pb-[max(25px,_env(safe-area-inset-bottom))] [&.cart-drawer>footer>div]:flex
        [&.cart-drawer>footer>div]:justify-between [&.cart-drawer>footer>div]:mb-[18px]
        [&.cart-drawer>footer_strong]:font-serif [&.cart-drawer>footer_strong]:text-[1.7rem]
        [&.cart-drawer>footer_.primary-button]:w-full [&.cart-drawer>footer_small]:block
        [&.cart-drawer>footer_small]:mt-[10px] [&.cart-drawer>footer_small]:text-[#817276]
        [&.cart-drawer>footer_small]:text-[.58rem] [&.cart-drawer>footer_small]:text-center
        max-[650px]:[&.cart-drawer>header]:pr-[20px] max-[650px]:[&.cart-drawer>header]:pl-[20px]
        max-[650px]:[&.cart-drawer>footer]:pr-[20px] max-[650px]:[&.cart-drawer>footer]:pl-[20px]
        [&.cart-drawer_button:not(.primary-button)]:text-[var(--ink)] [&.cart-drawer>header_button]:grid
        [&.cart-drawer>header_button]:[place-items:center] [&.cart-drawer>header_button]:p-[9px]
        [&.cart-drawer>header_button]:rounded-[50%] [&.cart-drawer>header_button]:[background:#f8f3fb] !border-l
        !border-[#ff55b6]/20 !bg-[#fffcff] !shadow-2xl motion-safe:animate-cart-enter [&>header]:!bg-gradient-to-r
        [&>header]:!from-[#ffe2f2] [&>header]:!to-[#f0e1fc] [&>header_h2]:!text-[#8b1ac8] [&>footer]:!bg-[#fff8e8]
        [&_.cart-item]:!rounded-2xl [&_.cart-item]:!border-[#f1e2f7] [&_.quantity_button]:!bg-[#f8eafb]
        [&_.quantity_button]:!text-[#8b1ac8]
      `} onMouseDown={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-label="Canasta de compras">
        <header><div><span>Tu selección</span><h2>Canasta</h2></div><button type="button" aria-label="Cerrar canasta" onClick={() => setOpen(false)}><X /></button></header>
        <div className={`
          cart-items [&.cart-items]:overflow-auto [&.cart-items]:[padding:20px_28px] [&.cart-items]:[background:#fff]
          [&.cart-items]:text-[var(--ink)] [&.cart-items]:min-h-0 [&.cart-items]:[overscroll-behavior:contain]
          max-[650px]:[&.cart-items]:pr-[20px] max-[650px]:[&.cart-items]:pl-[20px]
        `}>
          {!items.length && <div className={`
            empty-state [&.empty-state]:grid [&.empty-state]:[place-items:center] [&.empty-state]:[align-content:center]
            [&.empty-state]:min-h-[350px] [&.empty-state]:text-center [&.empty-state_svg]:w-[42px]
            [&.empty-state_svg]:h-[42px] [&.empty-state_svg]:text-[var(--pink)] [&.empty-state_p]:text-[#817276]
          `}><img src="/images/basket-sexkul.svg" alt="" className="!mx-auto !mb-6 !h-20 !w-20 !object-contain" /><h3>Tu canasta está vacía</h3><p>Explora herramientas creadas para aprender jugando.</p></div>}
          {items.map(({ product, quantity }) => <article className={`
            cart-item [&.cart-item]:grid [&.cart-item]:[grid-template-columns:78px_1fr_30px] [&.cart-item]:gap-[15px]
            [&.cart-item]:[padding:16px_0] [&.cart-item]:[border-bottom:1px_solid_var(--line)] [&.cart-item_img]:w-[78px]
            [&.cart-item_img]:h-[94px] [&.cart-item_img]:object-contain [&.cart-item_img]:[background:#f8f3fb]
            [&.cart-item_img]:rounded-[10px] [&.cart-item>div]:flex [&.cart-item>div]:flex-col
            [&.cart-item>div]:gap-[8px] [&.cart-item>div]:min-w-0 [&.cart-item_strong]:font-serif
            [&.cart-item_strong]:text-[1.2rem] [&.cart-item_strong]:[overflow-wrap:anywhere]
            [&.cart-item_strong]:leading-[1.25] [&.cart-item_span]:text-[.7rem]
            max-[650px]:[&.cart-item]:[grid-template-columns:65px_minmax(0,_1fr)_25px]
            max-[650px]:[&.cart-item]:gap-[12px] max-[650px]:[&.cart-item_img]:w-[65px]
          `} key={product.id}>
            <img src={productImage(product)} alt="" />
            <div><strong>{product.name}</strong><span><span className="!font-readable !font-semibold tabular-nums">
              {formatCurrency(product.price_cents)}</span></span><div className={`
                quantity [&.quantity]:flex [&.quantity]:items-center [&.quantity]:gap-[12px] [&.quantity_button]:grid
                [&.quantity_button]:[place-items:center] [&.quantity_button]:[border:1px_solid_var(--line)]
                [&.quantity_button]:[background:#fff] [&.quantity_button]:w-[32px] [&.quantity_button]:h-[32px]
                [&.quantity_button]:rounded-[50%] [&.quantity_svg]:w-[14px]
              `}>
                <button aria-label="Reducir cantidad" disabled={quantity <= 1} onClick={() => update(product.id, quantity - 1)}>
                  <Minus />
                </button>
                <b>{quantity}</b>
                <button aria-label="Aumentar cantidad" disabled={quantity >= Math.min(10, product.inventory)} onClick={() => update(product.id, quantity + 1)}>
                  <Plus />
                </button>
              </div>
            </div>
            <button className={`
              remove [&.remove]:[border:0] [&.remove]:[background:transparent] [&.remove_svg]:w-[14px]
            `} onClick={() => remove(product.id)} aria-label={`Eliminar ${product.name}`}><Trash2 /></button>
          </article>)}
        </div>
        {!!items.length && <footer>
          <div>
            <span>Total</span>
            <strong>
              <span className="!font-readable !font-semibold tabular-nums">
                {formatCurrency(total)}
              </span>
            </strong></div><button className={`
              primary-button [&.primary-button]:inline-flex [&.primary-button]:items-center
              [&.primary-button]:justify-center [&.primary-button]:gap-[9px]
              [&.primary-button]:[border:1px_solid_transparent] [&.primary-button]:[font-weight:900]
              [&.primary-button]:tracking-[.04em] [&.primary-button]:rounded-[999px] [&.primary-button]:min-h-[50px]
              [&.primary-button]:[padding:13px_23px] [&.primary-button]:text-[.76rem]
              [&.primary-button]:[transition:transform_.2s,_background_.2s] [&.primary-button]:[background:var(--violet)]
              [&.primary-button]:text-[#fff] [&.primary-button_svg]:w-[17px] [&.primary-button:hover]:[background:#7014a2]
              [&.primary-button:hover]:[transform:translateY(-2px)] [&.primary-button:disabled]:opacity-[.6]
              [&.primary-button:disabled]:[cursor:wait] !text-lg sm:!text-xl
            `} onClick={checkout}>Envío y pago</button>
          <small>Pago seguro. Los precios y el inventario se verifican en el servidor.</small></footer>}
      </aside>
    </div>, document.body)}
  </>;
}

function CartCount() {
  const { count } = useCart();
  return count ? <span className="!bg-[#f6da4b] !text-[#623277] !font-readable !font-bold !text-xs tabular-nums ring-2 ring-[#f6da4b]">{count}</span> : null;
}
