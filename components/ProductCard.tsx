"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { formatCurrency } from "@/lib/format";
import { productImage } from "@/lib/product-image";
import type { Product } from "@/lib/types";
import { useCart } from "./CartProvider";

export default function ProductCard({ product }: { product: Product }) {
  const { add, items } = useCart();
  const [quantity, setQuantity] = useState(1);
  const inCart = items.find((item) => item.product.id === product.id)?.quantity || 0;
  const available = Math.max(0, Math.min(10, product.inventory) - inCart);
  const selected = Math.min(quantity, Math.max(1, available));

  function changeQuantity(value: number) {
    if (Number.isFinite(value)) {
      setQuantity(
        Math.max(1, Math.min(Math.floor(value), Math.max(1, available)))
      );
    }
  }

  return (
    <article className={`
      product-card [&.product-card]:min-w-0 [&.product-card]:flex [&.product-card]:flex-col
      [&.product-card]:[border:1px_solid_var(--line)] [&.product-card]:rounded-[20px]
      [&.product-card]:overflow-hidden [&.product-card]:[background:#fff]
      [&.product-card]:[transition:box-shadow_.25s,_transform_.25s]
      [&.product-card:hover_.product-image_img]:[transform:scale(1.035)]
      [&.product-card:hover]:[box-shadow:0_16px_40px_rgba(48,16,68,.09)]
      [&.product-card:hover]:[transform:translateY(-4px)]
    `}>
      <div className={`
        product-image [&.product-image]:relative [&.product-image]:overflow-hidden [&.product-image]:[aspect-ratio:1]
        [&.product-image]:[background:#f8f3fb] [&.product-image]:p-[25px] [&.product-image_img]:w-full
        [&.product-image_img]:h-full [&.product-image_img]:[transition:transform_.6s_ease]
        [&.product-image_img]:object-contain [&.product-image>span]:absolute [&.product-image>span]:top-[14px]
        [&.product-image>span]:left-[14px] [&.product-image>span]:[font-weight:900]
        [&.product-image>span]:tracking-[.08em] [&.product-image>span]:uppercase
        [&.product-image>span]:rounded-[99px] [&.product-image>span]:text-[var(--ink)]
        [&.product-image>span]:[background:var(--yellow)] [&.product-image>span]:text-[.65rem]
        [&.product-image>span]:[padding:8px_13px] [&.product-image>svg]:absolute [&.product-image>svg]:right-[15px]
        [&.product-image>svg]:bottom-[15px] [&.product-image>svg]:p-[9px] [&.product-image>svg]:w-[39px]
        [&.product-image>svg]:h-[39px] [&.product-image>svg]:rounded-[50%]
        [&.product-image>svg]:[background:rgba(255,255,255,.88)] [&.product-image>svg]:hidden
        max-[650px]:[&.product-image]:[aspect-ratio:1.1]
      `}>
        <img src={productImage(product)} alt={product.name} />
        {product.featured && <span>Favorito</span>}
      </div>

      <div className={`
        product-copy [&.product-copy]:p-[25px] [&.product-copy]:flex [&.product-copy]:[flex:1]
        [&.product-copy]:flex-col [&.product-copy>div]:flex [&.product-copy>div]:justify-between
        [&.product-copy>div]:gap-[10px] [&.product-copy>div]:items-start [&.product-copy>div]:flex-wrap
        [&.product-copy_h3]:mb-[12px] [&.product-copy_h3]:text-[1.65rem] [&.product-copy_h3]:leading-[1.2]
        [&.product-copy>div_strong]:text-[var(--violet)] [&.product-copy>div_strong]:text-[1rem]
        [&.product-copy>div_strong]:whitespace-nowrap [&.product-copy>div_strong]:pt-[2px]
        [&.product-copy_p]:min-h-[63px] [&.product-copy_p]:text-[.88rem] [&.product-copy_p]:leading-[1.7]
        [&.product-copy_p]:text-[#65596c] [&.product-copy_p]:[flex:1] [&.product-copy_button]:flex
        [&.product-copy_button]:items-center [&.product-copy_button]:justify-center [&.product-copy_button]:gap-[8px]
        [&.product-copy_button]:w-full [&.product-copy_button]:[border:1px_solid_var(--wine)]
        [&.product-copy_button]:[background:transparent] [&.product-copy_button]:[font-weight:900]
        [&.product-copy_button]:[transition:.2s] [&.product-copy_button]:rounded-[999px]
        [&.product-copy_button]:h-[48px] [&.product-copy_button]:[border-color:var(--violet)]
        [&.product-copy_button]:text-[var(--violet)] [&.product-copy_button]:text-[.76rem]
        [&.product-copy_button:hover]:text-[#fff] [&.product-copy_button:hover]:[background:var(--violet)]
        [&.product-copy_button_svg]:w-[16px] [&.product-copy_button:disabled]:opacity-[.45]
        [&.product-copy_button:disabled]:[cursor:not-allowed] max-[650px]:[&.product-copy_p]:min-h-[auto]
        max-[650px]:[&.product-copy]:p-[22px] [&.product-copy>.product-heading]:flex
        [&.product-copy>.product-heading]:flex-col [&.product-copy>.product-heading]:items-start
        [&.product-copy>.product-heading]:gap-0 [&.product-copy_.product-price]:block
        [&.product-copy_.product-price]:text-[1.15rem] [&.product-copy_.product-price]:[margin:0_0_18px]
        [&.product-copy_.product-price]:p-0 [&.product-copy>.product-purchase]:grid
        [&.product-copy>.product-purchase]:gap-[16px] [&.product-copy_.quantity-control_button]:grid
        [&.product-copy_.quantity-control_button]:[place-items:center]
        [&.product-copy_.quantity-control_button]:w-[36px] [&.product-copy_.quantity-control_button]:h-[36px]
        [&.product-copy_.quantity-control_button]:[border:0] [&.product-copy_.quantity-control_button]:p-0
        [&.product-copy_.quantity-control_button]:rounded-[50%]
        [&.product-copy_.quantity-control_button]:[background:#fff]
        [&.product-copy_.quantity-control_button]:text-[var(--violet)]
        [&.product-copy_.quantity-control_button:hover]:text-[#fff]
        [&.product-copy_.quantity-control_button:hover]:[background:var(--violet)]
        [&.product-copy_.quantity-control_button:disabled:hover]:[background:#fff]
        [&.product-copy_.quantity-control_button:disabled:hover]:text-[var(--violet)]
      `}>
        <div className="product-heading">
          <h3>{product.name}</h3>
          <strong className="product-price">
            <span className="!font-readable !font-semibold tabular-nums">
              {formatCurrency(product.price_cents)}
            </span>
          </strong>
        </div>

        <p className="!font-readable !text-base !font-normal !leading-[1.75]">
          {product.description}
        </p>

        <div className="product-purchase !min-w-0 max-[650px]:!grid-cols-1">
          <div className={`
            product-quantity [&.product-quantity]:flex [&.product-quantity]:justify-between
            [&.product-quantity]:items-center [&.product-quantity]:gap-[12px] [&.product-quantity]:text-[.8rem]
            [&.product-quantity]:font-bold
          `}>
            <span>Cantidad</span>

            <div className={`
              quantity-control [&.quantity-control]:grid [&.quantity-control]:[grid-template-columns:36px_42px_36px]
              [&.quantity-control]:items-center [&.quantity-control]:[border:1px_solid_var(--line)]
              [&.quantity-control]:rounded-[99px] [&.quantity-control]:p-[4px] [&.quantity-control]:[background:#fcf8ff]
              [&.quantity-control_input]:w-[42px] [&.quantity-control_input]:[padding:6px_0]
              [&.quantity-control_input]:[border:0] [&.quantity-control_input]:text-[var(--ink)]
              [&.quantity-control_input]:[background:transparent] [&.quantity-control_input]:text-center
              [&.quantity-control_input]:text-[.85rem] [&.quantity-control_input]:font-bold
              [&.quantity-control_input]:[appearance:textfield] [&.quantity-control_input]:[-moz-appearance:textfield]
              [&.quantity-control_input::-webkit-inner-spin-button]:[-webkit-appearance:none]
              [&.quantity-control_input::-webkit-inner-spin-button]:m-0
              [&.quantity-control_input::-webkit-outer-spin-button]:[-webkit-appearance:none]
              [&.quantity-control_input::-webkit-outer-spin-button]:m-0
            `}>
              <button
                type="button"
                aria-label={`Reducir cantidad de ${product.name}`}
                disabled={!available || selected <= 1}
                onClick={() => changeQuantity(selected - 1)}
              >
                <Minus />
              </button>

              <input
                aria-label={`Cantidad de ${product.name}`}
                type="number"
                min="1"
                max={Math.max(1, available)}
                value={selected}
                disabled={!available}
                onChange={(event) =>
                  changeQuantity(event.currentTarget.valueAsNumber)
                }
              />

              <button
                type="button"
                aria-label={`Aumentar cantidad de ${product.name}`}
                disabled={!available || selected >= available}
                onClick={() => changeQuantity(selected + 1)}
              >
                <Plus />
              </button>
            </div>
          </div>

          <button
            className="product-add !px-4 !text-lg !leading-relaxed max-[650px]:!w-full max-[650px]:!justify-center"
            type="button"
            onClick={() => add(product, selected)}
            disabled={!available || !product.active}
          >
            <img
              src="/images/basket-sexkul.svg"
              alt=""
              className="!h-6 !w-6 !shrink-0 !object-contain"
            />
            {product.inventory < 1
              ? "Agotado"
              : !available
                ? "Límite en la canasta"
                : "Añadir a la canasta"}
          </button>
        </div>

        {inCart > 0 && (
          <small className={`
            product-cart-note [&.product-cart-note]:block [&.product-cart-note]:text-[#726179]
            [&.product-cart-note]:text-[.72rem] [&.product-cart-note]:mt-[12px] !mt-3 !font-readable !text-base
            !leading-relaxed
          `}>{inCart} en tu canasta</small>
        )}
      </div>
    </article>
  );
}