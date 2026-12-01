"use client";

import { useUnsavedChanges } from "./useUnsavedChanges";
import { confirmAction } from "./confirm-action";
import ImageUpload from "./ImageUpload";

import BlogAdmin from "./BlogAdmin";
import { FileText, Package, Plus, Save, Trash2, Pencil } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { slugify } from "@/lib/format";
import { createClient } from "@/lib/supabase/client";
import type { BlogPost, Product } from "@/lib/types";

export default function AdminDashboard() {
  const [tab, setTab] = useState<"products" | "posts">("products");
  const [products, setProducts] = useState<Product[]>([]);
  const [message, setMessage] = useState("");
  const [editing, setEditing] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [imageBusy, setImageBusy] = useState(false);
  const [formVersion, setFormVersion] = useState(0);
  const productForm = useRef<HTMLFormElement>(null);
  const productBaseline = useRef("");
  const [productDirty, setProductDirty] = useState(false);
  const [blogState, setBlogState] = useState({ dirty: false, busy: false });
  const [productImage, setProductImage] = useState("");
  const canDiscard = useUnsavedChanges(
    tab === "products" ? productDirty : blogState.dirty,
    tab === "products" ? saving || imageBusy : blogState.busy,
  );
  function snapshot() {
    return productForm.current ? JSON.stringify(Array.from(new FormData(productForm.current).entries())) : "";
  }
  function checkProduct() { setProductDirty(snapshot() !== productBaseline.current); }
  useEffect(() => {
    if (tab !== "products") return;
    productBaseline.current = snapshot();
    setProductDirty(false);
  }, [editing, formVersion, tab]);
  useEffect(() => { if (tab === "products") checkProduct(); }, [productImage]);
  async function switchTab(next: "products" | "posts") {
    if (next === tab || !await canDiscard()) return;
    setProductDirty(false);
    setBlogState({ dirty: false, busy: false });
    setEditing(null);
    setProductImage("");
    setFormVersion(version => version + 1);
    setTab(next);
    requestAnimationFrame(() => document.getElementById(`admin-tab-${next}`)?.focus());
  }
  async function resetProduct() {
    if (!await canDiscard()) return;
    setEditing(null); setProductImage(""); setProductDirty(false);
    setFormVersion(version => version + 1);
  }
  async function editProduct(item: Product) {
    if (!await canDiscard()) return;
    setEditing(item); setProductImage(item.image_url || "");
    setFormVersion(version => version + 1);
  }
  const supabase = createClient();
  async function load() {
    setLoading(true);
    try {
      const response = await fetch("/api/admin/products", { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setProducts(data.products);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "No pudimos cargar el panel.");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => { void load(); }, []);
  async function saveProduct(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (imageBusy || saving) return;
    const element = event.currentTarget;
    const form = new FormData(element);
    setSaving(true);
    try {
      const response = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editing?.id, name: form.get("name"), description: form.get("description"),
          price_cents: Math.round(Number(form.get("price")) * 100), inventory: Number(form.get("inventory")),
          image_url: form.get("image_url"), featured: form.get("featured") === "on", active: form.get("active") === "on",
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setMessage("Producto guardado en el catálogo de la tienda.");
      element.reset();
      setProductDirty(false);
      setProductImage("");
      setFormVersion(version => version + 1);
      setEditing(null);
      await load();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "No pudimos guardar el producto.");
    } finally {
      setSaving(false);
    }
  }
  async function remove(table: "products" | "blog_posts", id: string) {
    const confirmed = await confirmAction({
      title: table === "products" ? "¿Archivar producto?" : "¿Eliminar artículo?",
      text: table === "products"
        ? "El producto dejará de aparecer en la tienda. Los pedidos existentes se conservarán."
        : "El artículo se eliminará permanentemente. Esta acción no se puede deshacer.",
      confirmText: table === "products" ? "Sí, archivar" : "Sí, eliminar",
    });
    if (!confirmed) return;
    try {
      if (table === "products") {
        const response = await fetch("/api/admin/products", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "archive", id }) });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error);
      } else {
        if (!supabase) return;
        const { error } = await supabase.from(table).delete().eq("id", id);
        if (error) throw new Error(error.message);
      }
      setMessage(table === "products" ? "Producto archivado." : "Artículo eliminado.");
      await load();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "No pudimos completar la acción.");
    }
  }
  return (
    <div className={`
      admin-dashboard [&.admin-dashboard]:[padding:0_clamp(22px,7vw,110px)_110px]
      max-[650px]:[&.admin-dashboard]:[padding:0_16px_70px]
    `}><div className="mt-6 mb-8 grid w-full grid-cols-2 gap-2 rounded-2xl border border-solid border-[#ead5fc] bg-[#f8effc] p-2" role="tablist" aria-label="Contenido del panel">
      {(["products", "posts"] as const).map((value) => (
        <button
          key={value}
          id={`admin-tab-${value}`}
          type="button"
          role="tab"
          aria-selected={tab === value}
          aria-controls={`admin-panel-${value}`}
          tabIndex={tab === value ? 0 : -1}
          onClick={() => void switchTab(value)}
          onKeyDown={(event) => {
            if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
            event.preventDefault();
            const next = event.key === "Home" ? "products" : event.key === "End" ? "posts" : value === "products" ? "posts" : "products";
            void switchTab(next);
          }}
          className={`flex min-h-16 w-full items-center justify-center gap-3 rounded-xl border border-solid px-4 py-4 text-lg transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff55b6] sm:text-xl ${tab === value ? "border-[#ed168c]/20 bg-white text-[#8b1ac8] shadow-sm" : "border-transparent bg-transparent text-[#80648b] hover:bg-white/60 hover:text-[#8b1ac8]"}`}
        >
          {value === "products" ? <Package aria-hidden="true" className="h-6 w-6" /> : <FileText aria-hidden="true" className="h-6 w-6" />}
          {value === "products" ? "Productos" : "Blog"}
        </button>
      ))}
    </div>
      {message &&
        <p className={`
          admin-message [&.admin-message]:[padding:12px_15px] [&.admin-message]:text-[#703154]
          [&.admin-message]:[background:#f7ddeb] [&.admin-message]:rounded-[10px] [&.admin-message]:text-[.88rem]
        `}>
          {message}
        </p>}<div id={`admin-panel-${tab}`} role="tabpanel" aria-labelledby={`admin-tab-${tab}`} tabIndex={0}>{tab === "products" ?
          <div className={`
            admin-grid [&.admin-grid]:grid [&.admin-grid]:[grid-template-columns:minmax(320px,480px)_1fr]
            [&.admin-grid]:gap-[40px] max-[900px]:[&.admin-grid]:[grid-template-columns:1fr]
          `}>
            <form ref={productForm} onChange={checkProduct} key={`${editing?.id || "new"}-${formVersion}`} className={`
              admin-form [&.admin-form]:grid [&.admin-form]:gap-[16px] [&.admin-form]:p-[30px]
              [&.admin-form]:[border:1px_solid_var(--line)] [&.admin-form]:[background:var(--paper)]
              [&.admin-form]:rounded-[20px] [&.admin-form]:mt-0 [&.admin-form_label]:grid [&.admin-form_label]:gap-[7px]
              [&.admin-form_label]:[font-weight:900] [&.admin-form_label]:text-[.78rem] [&.admin-form_input]:w-full
              [&.admin-form_input]:p-[13px] [&.admin-form_input]:[border:1px_solid_#dacdd3]
              [&.admin-form_input]:[background:#fff] [&.admin-form_input]:rounded-[10px] [&.admin-form_textarea]:w-full
              [&.admin-form_textarea]:p-[13px] [&.admin-form_textarea]:[border:1px_solid_#dacdd3]
              [&.admin-form_textarea]:[background:#fff] [&.admin-form_textarea]:rounded-[10px] [&.admin-form_.check]:flex
              [&.admin-form_.check]:[grid-template-columns:auto_1fr] [&.admin-form_.check]:items-center
              [&.admin-form_.check_input]:w-[17px] max-[650px]:[&.admin-form]:p-[20px] !font-readable !font-normal
              [&_input]:!font-readable [&_textarea]:!font-readable [&_select]:!font-readable [&_label]:!font-readable
              [&_input]:!font-normal [&_textarea]:!font-normal [&_button]:!font-readable
            `} onSubmit={saveProduct}>
              <div className={`
                form-title [&.form-title_span]:text-[var(--pink)] [&.form-title_span]:text-[.62rem]
                [&.form-title_span]:[font-weight:900] [&.form-title_span]:tracking-[.12em] [&.form-title_span]:uppercase
                [&.form-title]:flex [&.form-title]:items-center [&.form-title]:gap-[12px] [&.form-title]:mb-[10px]
                [&.form-title>svg]:text-[var(--pink)] [&.form-title_h2]:[margin:3px_0] [&.form-title_h2]:text-[2rem]
              `}>
                <Plus />
                <div><span>Nuevo inventario</span>
                  <h2>{editing ? "Editar producto" : "Añadir producto"}
                  </h2>
                </div>
              </div>
              <label>Nombre
                <input name="name" defaultValue={editing?.name} required />
              </label>
              <label>Descripción
                <textarea name="description" defaultValue={editing?.description} required rows={4} />
              </label>
              <div className={`
                form-row [&.form-row]:grid [&.form-row]:[grid-template-columns:1fr_1fr] [&.form-row]:gap-[12px]
                max-[650px]:[&.form-row]:[grid-template-columns:1fr]
              `}>
                <label>Precio USD
                  <input name="price" defaultValue={editing ? editing.price_cents / 100 : undefined} type="number" step="0.01" min="0" required />
                </label>
                <label>Inventario
                  <input name="inventory" defaultValue={editing?.inventory} type="number" min="0" required />
                </label>
              </div>
              <div className={`
                editor-field [&.editor-field]:grid [&.editor-field]:gap-[10px] [&.editor-field]:mb-[20px]
                [&.editor-field>span]:text-[.8rem] [&.editor-field>span]:font-bold
              `}>
                <span>Imagen del producto
                </span><ImageUpload name="image_url" value={productImage} onChange={setProductImage} onBusy={setImageBusy} />
              </div>
              <label className="check">
                <input name="featured" defaultChecked={editing?.featured} type="checkbox" />
                Destacar en inicio
              </label>
              <label className="check">
                <input name="active" type="checkbox" defaultChecked={editing?.active ?? true} />
                Visible en tienda
              </label>
              <button className={`
                primary-button [&.primary-button]:inline-flex [&.primary-button]:items-center
                [&.primary-button]:justify-center [&.primary-button]:gap-[9px]
                [&.primary-button]:[border:1px_solid_transparent] [&.primary-button]:[font-weight:900]
                [&.primary-button]:tracking-[.04em] [&.primary-button]:rounded-[999px] [&.primary-button]:min-h-[50px]
                [&.primary-button]:[padding:13px_23px] [&.primary-button]:text-[.76rem]
                [&.primary-button]:[transition:transform_.2s,_background_.2s] [&.primary-button]:[background:var(--violet)]
                [&.primary-button]:text-[#fff] [&.primary-button_svg]:w-[17px] [&.primary-button:hover]:[background:#7014a2]
                [&.primary-button:hover]:[transform:translateY(-2px)] [&.primary-button:disabled]:opacity-[.6]
                [&.primary-button:disabled]:[cursor:wait]
              `} disabled={saving || imageBusy}>
                <Save />{saving ? "Guardando…" : "Guardar producto"}
              </button>
              <button type="button" className={`
                ghost-button [&.ghost-button]:inline-flex [&.ghost-button]:items-center [&.ghost-button]:justify-center
                [&.ghost-button]:gap-[9px] [&.ghost-button]:[border:1px_solid_transparent] [&.ghost-button]:[font-weight:900]
                [&.ghost-button]:tracking-[.04em] [&.ghost-button]:rounded-[999px] [&.ghost-button]:min-h-[50px]
                [&.ghost-button]:[padding:13px_23px] [&.ghost-button]:text-[.76rem]
                [&.ghost-button]:[transition:transform_.2s,_background_.2s] [&.ghost-button]:text-[var(--ink)]
                [&.ghost-button]:[border-color:var(--ink)] [&.ghost-button:hover]:[background:#fff] !rounded-full
              `} disabled={saving || imageBusy} onClick={() => void resetProduct()}>Limpiar formulario</button>
              {editing &&
                <button type="button" className={`
                  text-button [&.text-button]:block [&.text-button]:[margin:18px_auto_0] [&.text-button]:[border:0]
                  [&.text-button]:[background:transparent] [&.text-button]:text-[.68rem] [&.text-button]:[font-weight:900]
                  [&.text-button]:underline
                `} onClick={() => void resetProduct()}>
                  Cancelar edición
                </button>
              }
            </form>
            <div className={`
              admin-list [&.admin-list_h2]:text-[2rem] [&.admin-list_article]:grid [&.admin-list_article]:items-center
              [&.admin-list_article]:gap-[14px] [&.admin-list_article]:[padding:12px_0]
              [&.admin-list_article]:[border-bottom:1px_solid_var(--line)]
              [&.admin-list_article]:[grid-template-columns:65px_minmax(0,_1fr)_60px] [&.admin-list_img]:w-[65px]
              [&.admin-list_img]:h-[72px] [&.admin-list_img]:rounded-[10px] [&.admin-list_img]:object-contain
              [&.admin-list_img]:[background:#f8f3fb] [&.admin-list_article>div]:flex [&.admin-list_article>div]:flex-col
              [&.admin-list_article>div]:gap-[5px] [&.admin-list_article>div]:min-w-0
              [&.admin-list_article_span]:text-[#817276] [&.admin-list_article_span]:text-[.65rem]
              [&.admin-list_article_button]:[border:0] [&.admin-list_article_button]:text-[#9f285f]
              [&.admin-list_article_button]:[background:transparent] [&.admin-list_svg]:w-[17px] [&.admin-list]:p-[25px]
              [&.admin-list]:[background:#fff] [&.admin-list]:[border:1px_solid_var(--line)] [&.admin-list]:rounded-[20px]
              [&.admin-list_article_strong]:[overflow-wrap:anywhere] [&.admin-list_article_.admin-item-actions]:flex-row
              [&.admin-list_article_.admin-item-actions]:gap-[5px] max-[650px]:[&.admin-list]:p-[18px] !font-readable
              [&_article_*]:!font-readable [&_article]:!leading-relaxed
            `}>
              <h2>
                Catálogo de la tienda ({products.length})
              </h2>
              <p className={`
                catalog-note [&.catalog-note]:text-[#65596c] [&.catalog-note]:text-[.85rem]
              `}>Productos conectados a Stripe. Los cambios se reflejan en la tienda.</p>
              {loading && <p role="status">Cargando catálogo…</p>}{!loading && !products.length &&
                <p>
                  No hay productos disponibles.
                </p>
              }
              {products.map((item) =>
                <article key={item.id}>
                  <img src={item.image_url || "/images/sex-education-tools.jpg"} alt="" />
                  <div>
                    <strong>{item.name}</strong>
                    <span>
                      ${(item.price_cents / 100).toFixed(2)} · {item.inventory} disponibles · {item.active ? "Activo" : "Archivado"}
                    </span>
                  </div>
                  <div className={`
                    admin-item-actions [&.admin-item-actions_button]:p-[7px]
                  `}>
                    <button aria-label={`Editar ${item.name}`} onClick={() => void editProduct(item)}>
                      <Pencil />
                    </button>
                    <button aria-label={`Archivar ${item.name}`} disabled={!item.active} onClick={() => remove("products", item.id)}>
                      <Trash2 />
                    </button>
                  </div>
                </article>
              )}
            </div>
          </div> : <BlogAdmin onStateChange={setBlogState} />
      }</div>
    </div>
  );
}
