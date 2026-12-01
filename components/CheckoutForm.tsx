"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";
import { useCart } from "./CartProvider";
import { productImage } from "@/lib/product-image";
import { formatCurrency } from "@/lib/format";

export default function CheckoutForm() {
  const { items, total } = useCart();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    const shipping = Object.fromEntries(data.entries());
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ shipping, email: data.get("email"), acceptedTerms: data.get("terms") === "on", items: items.map(({ product, quantity }) => ({ productId: product.id, quantity })) }),
      });
      const result = await response.json();
      if (response.status === 401) { window.location.href = "/login?next=/checkout"; return; }
      if (!response.ok) throw new Error(result.error || "No pudimos iniciar el pago.");
      window.location.href = result.url;
    } catch (error) {
      setError(error instanceof Error ? error.message : "No pudimos conectar.");
      setBusy(false);
    }
  }

  if (!items.length) return <div className="py-16 text-center"><h2>Tu canasta está vacía</h2><Link href="/store" className={`
    primary-button [&.primary-button]:inline-flex [&.primary-button]:items-center
    [&.primary-button]:justify-center [&.primary-button]:gap-[9px]
    [&.primary-button]:[border:1px_solid_transparent] [&.primary-button]:[font-weight:900]
    [&.primary-button]:tracking-[.04em] [&.primary-button]:rounded-[999px] [&.primary-button]:min-h-[50px]
    [&.primary-button]:[padding:13px_23px] [&.primary-button]:text-[.76rem]
    [&.primary-button]:[transition:transform_.2s,_background_.2s] [&.primary-button]:[background:var(--violet)]
    [&.primary-button]:text-[#fff] [&.primary-button_svg]:w-[17px] [&.primary-button:hover]:[background:#7014a2]
    [&.primary-button:hover]:[transform:translateY(-2px)] [&.primary-button:disabled]:opacity-[.6]
    [&.primary-button:disabled]:[cursor:wait] rounded-full
  `}>Explorar la tienda</Link></div>;

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1.3fr_.7fr]">
      <form onSubmit={submit} className={`
        admin-form [&.admin-form]:grid [&.admin-form]:gap-[16px] [&.admin-form]:p-[30px]
        [&.admin-form]:[border:1px_solid_var(--line)] [&.admin-form]:[background:var(--paper)]
        [&.admin-form]:rounded-[20px] [&.admin-form]:mt-0 [&.admin-form_label]:grid [&.admin-form_label]:gap-[7px]
        [&.admin-form_label]:[font-weight:900] [&.admin-form_label]:text-[.78rem] [&.admin-form_input]:w-full
        [&.admin-form_input]:p-[13px] [&.admin-form_input]:[border:1px_solid_#dacdd3]
        [&.admin-form_input]:[background:#fff] [&.admin-form_input]:rounded-[10px] [&.admin-form_textarea]:w-full
        [&.admin-form_textarea]:p-[13px] [&.admin-form_textarea]:[border:1px_solid_#dacdd3]
        [&.admin-form_textarea]:[background:#fff] [&.admin-form_textarea]:rounded-[10px] [&.admin-form_.check]:flex
        [&.admin-form_.check]:[grid-template-columns:auto_1fr] [&.admin-form_.check]:items-center
        [&.admin-form_.check_input]:w-[17px] max-[650px]:[&.admin-form]:p-[20px] !rounded-3xl !bg-white
        !font-readable !font-normal [&_*]:!font-readable [&_label]:!text-base [&_input]:!text-base
        [&_input]:!font-normal [&_select]:!text-base [&_select]:!font-normal [&_p]:!leading-relaxed
      `} aria-busy={busy}>
        <h2 className="flex items-center gap-3 text-3xl"><MapPin className="text-[#ff55b6]" />Dirección de envío</h2>
        <nav aria-label="Progreso del pago" className="!my-5 !rounded-2xl !border !border-[#ead5fc] !bg-gradient-to-r !from-[#fff0f8] !to-[#faf4ff] !p-4 sm:!p-5">
          <ol className="!m-0 !flex !list-none !items-start !gap-3 !p-0 sm:!gap-5">
            <li aria-current="step" className="!flex !flex-1 !items-start !gap-3">
              <span aria-hidden="true" className="!flex !h-10 !w-10 !shrink-0 !items-center !justify-center !rounded-full !bg-[#8b1ac8] !font-semibold !text-white !shadow-sm">1</span>
              <div>
                <strong className="!block !text-base !text-[#8b1ac8]">Envío</strong>
                <span className="!text-sm !text-[#705b78]">Tu dirección · Paso actual</span>
              </div>
            </li>
            
            <li className="!flex !flex-1 !items-start !gap-3">
              <span aria-hidden="true" className="!flex !h-10 !w-10 !shrink-0 !items-center !justify-center !rounded-full !border !border-[#d5b3e5] !bg-white !font-semibold !text-[#8b1ac8]">2</span>
              <div>
                <strong className="!block !text-base !text-[#583266]">Revisión y pago</strong>
                <span className="!mt-1 !flex !items-center !gap-1 !text-sm !text-[#705b78]"><ShieldCheck className="!h-4 !w-4 !shrink-0" />Seguro en Stripe</span>
              </div>
            </li>
          </ol>
        </nav>
        <p className="!text-base !text-[#705b78]">Compra como invitado o con tu cuenta. Te enviaremos la confirmación y la factura por correo.</p>
        <label>Correo para tu pedido<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
        <label>Nombre completo<input name="name" autoComplete="shipping name" required maxLength={100} /></label>
        <label>Teléfono<input name="phone" type="tel" autoComplete="shipping tel" required maxLength={30} /></label>
        <label>Dirección<input name="line1" autoComplete="shipping address-line1" required maxLength={200} /></label>
        <label>Apartamento, urbanización u otra información (opcional)<input name="line2" autoComplete="shipping address-line2" maxLength={200} /></label>
        <div className={`
          form-row [&.form-row]:grid [&.form-row]:[grid-template-columns:1fr_1fr] [&.form-row]:gap-[12px]
          max-[650px]:[&.form-row]:[grid-template-columns:1fr]
        `}><label>Ciudad<input name="city" autoComplete="shipping address-level2" required maxLength={100} /></label><label>Estado / territorio<input name="state" autoComplete="shipping address-level1" defaultValue="PR" required maxLength={100} /></label></div>
        <div className={`
          form-row [&.form-row]:grid [&.form-row]:[grid-template-columns:1fr_1fr] [&.form-row]:gap-[12px]
          max-[650px]:[&.form-row]:[grid-template-columns:1fr]
        `}><label>Código postal<input name="postal_code" autoComplete="shipping postal-code" pattern="[0-9]{5}(-[0-9]{4})?" required /></label><label>País / territorio<select name="country" autoComplete="shipping country" defaultValue="PR" className="w-full rounded-xl border border-[#dec8e7] bg-white p-3"><option value="PR">Puerto Rico</option><option value="US">Estados Unidos</option></select></label></div>
        <label className="!flex !items-start !gap-3 !text-sm"><input type="checkbox" name="terms" required className="!mt-1 !h-5 !w-5 !shrink-0" /><span>Acepto los <Link href="/terms" target="_blank" className="underline">términos y condiciones</Link> y he leído la <Link href="/privacy" target="_blank" className="underline">política de privacidad</Link>.</span></label>
        {error && <p role="alert" className="text-red-700">{error}</p>}
        <button disabled={busy} className={`
          primary-button [&.primary-button]:inline-flex [&.primary-button]:items-center
          [&.primary-button]:justify-center [&.primary-button]:gap-[9px]
          [&.primary-button]:[border:1px_solid_transparent] [&.primary-button]:[font-weight:900]
          [&.primary-button]:tracking-[.04em] [&.primary-button]:rounded-[999px] [&.primary-button]:min-h-[50px]
          [&.primary-button]:[padding:13px_23px] [&.primary-button]:text-[.76rem]
          [&.primary-button]:[transition:transform_.2s,_background_.2s] [&.primary-button]:[background:var(--violet)]
          [&.primary-button]:text-[#fff] [&.primary-button_svg]:w-[17px] [&.primary-button:hover]:[background:#7014a2]
          [&.primary-button:hover]:[transform:translateY(-2px)] [&.primary-button:disabled]:opacity-[.6]
          [&.primary-button:disabled]:[cursor:wait] mt-6 w-full rounded-full disabled:opacity-50
        `}>{busy ? "Conectando…" : "Continuar a pago"}<ArrowRight /></button>
        <p className="mt-4 text-sm text-[#705b78]">El envío y los impuestos aplicables se calculan en Stripe antes de confirmar el pago.</p>
      </form>
      <aside className="min-w-0 rounded-3xl border border-[#ead5fc] bg-white p-6 !font-readable !font-normal [&_*]:!font-readable sm:p-7">
        <h2 className="text-3xl">Tu selección</h2>
        <ul className="m-0 grid list-none gap-5 p-0">
          {items.map(({ product, quantity }) => (
            <li key={product.id} className="flex items-start gap-4 border-b border-[#f1e5f5] pb-5 last:border-0 last:pb-0">
              <img src={productImage(product)} alt={product.name} className="h-20 w-16 shrink-0 rounded-xl border border-[#f1e5f5] bg-[#fff7fc] object-contain p-1" />
              <div className="min-w-0 flex-1">
                <h3 className="mb-2 break-words text-base font-semibold leading-snug">{product.name}</h3>
                <p className="mb-2 text-sm tabular-nums text-[#705b78]">Cantidad: {quantity}</p>
                <p className="m-0 text-base font-semibold tabular-nums text-[#8b1ac8]">{formatCurrency(product.price_cents * quantity)}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 flex justify-between border-t border-[#ead5fc] pt-5"><strong>Subtotal</strong><span className="font-readable font-semibold tabular-nums">{formatCurrency(total)}</span></p>
      </aside>
    </div>
  );
}
