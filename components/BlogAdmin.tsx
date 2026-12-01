"use client";

import { blogActionButton } from "@/lib/styles/controls";
import { useUnsavedChanges } from "./useUnsavedChanges";
import { confirmAction } from "./confirm-action";

import { Eye, Pencil, Plus, RotateCcw, Save, Trash2, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import { slugify } from "@/lib/format";
import type { BlogPost } from "@/lib/types";
import BlogArticle from "./BlogArticle";
import PostMeta from "./PostMeta";
import RichTextEditor from "./RichTextEditor";
import ImageUpload from "./ImageUpload";

type Draft = { title: string; excerpt: string; content: string; cover_image_url: string; author_name: string; post_date: string; published: boolean };
const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/Puerto_Rico" });
const emptyDraft = (): Draft => ({ title: "", excerpt: "", content: "", cover_image_url: "", author_name: "Sexkúl MR", post_date: today(), published: false });

function toDraft(post: BlogPost): Draft {
  return { title: post.title, excerpt: post.excerpt, content: post.content, cover_image_url: post.cover_image_url || "", author_name: post.author_name || "Sexkúl MR", post_date: post.post_date || (post.published_at || post.created_at || today()).slice(0, 10), published: post.published };
}

export default function BlogAdmin({ onStateChange }: {
  onStateChange: (state: { dirty: boolean; busy: boolean }) => void;
}) {
  const [supabase] = useState(() => createClient());
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [baseline, setBaseline] = useState<Draft>(emptyDraft);
  const [editing, setEditing] = useState<BlogPost | null>(null);
  const [preview, setPreview] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [coverBusy, setCoverBusy] = useState(false);
  const [contentBusy, setContentBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [selectedPreview, setSelectedPreview] = useState<BlogPost | null>(null);
  const editor = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const normalize = (value: Draft) => JSON.stringify({
    ...value, content: value.content.replace(/^(<p><\/p>|<p><br\s*\/?><\/p>)$/, ""),
  });
  const dirty = normalize(draft) !== normalize(baseline);
  const busy = saving || coverBusy || contentBusy;
  const canDiscard = useUnsavedChanges(dirty, busy, false);
  useEffect(() => { onStateChange({ dirty, busy }); }, [dirty, busy, onStateChange]);

  async function load() {
    if (!supabase) { setMessage("Configura Supabase para administrar el blog."); setLoading(false); return; }
    setLoading(true);
    const { data, error } = await supabase.from("blog_posts").select("*").order("created_at", { ascending: false });
    if (error) setMessage(error.message);
    else setPosts((data || []) as BlogPost[]);
    setLoading(false);
  }
  useEffect(() => { void load(); }, [supabase]);
  useEffect(() => { if (selectedPreview) dialog.current?.showModal(); }, [selectedPreview]);

  async function edit(post: BlogPost) {
    if (!await canDiscard()) return;
    setEditing(post);
    setDraft(toDraft(post));
    setBaseline(toDraft(post));
    setPreview(false);
    setMessage("");
    editor.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  function reset() {
    const next = emptyDraft();
    setEditing(null); setDraft(next); setBaseline(next); setPreview(false);
  }
  async function clearDraft() {
    if (await canDiscard()) reset();
  }
  const previewPost: BlogPost = { id: editing?.id || "preview", slug: editing?.slug || slugify(draft.title), ...draft, published_at: editing?.published_at || null, created_at: editing?.created_at };

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase || saving || coverBusy || contentBusy) return;
    setSaving(true);
    setMessage("");
    try {
      const payload = {
        title: draft.title.trim(), excerpt: draft.excerpt.trim(), content: draft.content.trim(),
        slug: editing?.slug || slugify(draft.title), cover_image_url: draft.cover_image_url.trim() || null,
        author_name: draft.author_name.trim(), post_date: draft.post_date, published: draft.published,
        published_at: draft.published ? editing?.published_at || new Date().toISOString() : null,
      };
      if (!payload.title || !payload.excerpt || !payload.content || !payload.author_name || !/^\d{4}-\d{2}-\d{2}$/.test(payload.post_date)) throw new Error("Completa el título, resumen, contenido, autor y fecha.");
      if (payload.cover_image_url && !/^(https?:\/\/|\/images\/)/i.test(payload.cover_image_url)) throw new Error("Usa una URL válida para la portada.");
      const query = editing ? supabase.from("blog_posts").update(payload).eq("id", editing.id) : supabase.from("blog_posts").insert(payload);
      const { data, error } = await query.select("id");
      if (error) throw new Error(/author_name|post_date|schema cache/i.test(error.message) ? "Ejecuta supabase/blog_author_date_migration.sql en Supabase antes de guardar." : error.message);
      if (!data?.length) throw new Error("El artículo no se guardó. Verifica tus permisos de administrador.");
      setMessage(editing ? "Artículo actualizado." : "Artículo creado.");
      reset();
      await load();
    } catch (error) { setMessage(error instanceof Error ? error.message : "No pudimos guardar el artículo."); }
    finally { setSaving(false); }
  }

  async function remove(post: BlogPost) {
    if (!supabase) return;
    const confirmed = await confirmAction({
      title: "¿Eliminar artículo?",
      text: `“${post.title}” se eliminará permanentemente. Esta acción no se puede deshacer.`,
      confirmText: "Sí, eliminar",
    });
    if (!confirmed) return;
    const { error } = await supabase.from("blog_posts").delete().eq("id", post.id);
    if (error) setMessage(error.message);
    else { if (editing?.id === post.id) reset(); setMessage("Artículo eliminado."); await load(); }
  }

  return (
    <div className="blog-admin w-full min-w-0">
      {message && <p className={`
        admin-message [&.admin-message]:[padding:12px_15px] [&.admin-message]:text-[#703154]
        [&.admin-message]:[background:#f7ddeb] [&.admin-message]:rounded-[10px] [&.admin-message]:text-[.88rem]
      `} role="status">{message}</p>}
      <div className="blog-editor w-full min-w-0" ref={editor}>
        <div className="blog-editor-heading mb-6 flex flex-col gap-4 min-[901px]:flex-row min-[901px]:items-end min-[901px]:justify-between [&_h2]:mb-1 [&_h2]:font-serif [&_h2]:text-3xl [&_h2]:font-normal sm:[&_h2]:text-4xl">
          <div><span className={`
            eyebrow [&.eyebrow]:block [&.eyebrow]:mb-[18px] [&.eyebrow]:text-[.64rem] [&.eyebrow]:[font-weight:900]
            [&.eyebrow]:tracking-[.16em] [&.eyebrow]:uppercase [&.eyebrow.dark]:text-[var(--rose)] dark
          `}>Tu espacio editorial</span><h2>{editing ? "Editar artículo" : "Crear artículo"}</h2></div>
          <div className="!mb-5 !flex !flex-row !flex-wrap !items-center !gap-3">
            <button
              type="button"
              aria-pressed={!preview}
              aria-label="Editar artículo"
              title="Editar artículo"
              onClick={() => setPreview(false)}
              className={blogActionButton}
            >
              <Pencil aria-hidden="true" />Editar
            </button>
            <button
              type="button"
              aria-pressed={preview}
              aria-label="Vista previa"
              title="Vista previa"
              onClick={() => setPreview(true)}
              className={blogActionButton}
            >
              <Eye aria-hidden="true" />Vista previa
            </button>
          </div>
        </div>
        {preview ? <div className="blog-preview !rounded-3xl !bg-[#fffdfb] !p-4 max-[650px]:!p-1"><span className="preview-notice">Vista previa · Los cambios todavía no se han guardado</span><BlogArticle post={previewPost} preview /><button className={blogActionButton} type="button" onClick={() => setPreview(false)}><Pencil />Volver al editor</button></div> : (
          <form className={`
            admin-form [&.admin-form]:grid [&.admin-form]:gap-[16px] [&.admin-form]:p-[30px]
            [&.admin-form]:[border:1px_solid_var(--line)] [&.admin-form]:[background:var(--paper)]
            [&.admin-form]:rounded-[20px] [&.admin-form]:mt-0 [&.admin-form_label]:grid [&.admin-form_label]:gap-[7px]
            [&.admin-form_label]:[font-weight:900] [&.admin-form_label]:text-[.78rem] [&.admin-form_input]:w-full
            [&.admin-form_input]:p-[13px] [&.admin-form_input]:[border:1px_solid_#dacdd3]
            [&.admin-form_input]:[background:#fff] [&.admin-form_input]:rounded-[10px] [&.admin-form_textarea]:w-full
            [&.admin-form_textarea]:p-[13px] [&.admin-form_textarea]:[border:1px_solid_#dacdd3]
            [&.admin-form_textarea]:[background:#fff] [&.admin-form_textarea]:rounded-[10px] [&.admin-form_.check]:flex
            [&.admin-form_.check]:[grid-template-columns:auto_1fr] [&.admin-form_.check]:items-center
            [&.admin-form_.check_input]:w-[17px] max-[650px]:[&.admin-form]:p-[20px] blog-editor-form !font-readable
            !font-normal [&_input]:!font-readable [&_textarea]:!font-readable [&_select]:!font-readable
            [&_label]:!font-readable [&_.tiptap]:!font-readable [&_.tiptap]:!font-normal
          `} onSubmit={save}>
            <label>Título<input value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} maxLength={200} required /></label>
            <div className={`
              form-row [&.form-row]:grid [&.form-row]:[grid-template-columns:1fr_1fr] [&.form-row]:gap-[12px]
              max-[650px]:[&.form-row]:[grid-template-columns:1fr]
            `}><label>Autor / Por<input value={draft.author_name} onChange={(e) => setDraft({ ...draft, author_name: e.target.value })} maxLength={100} required /></label><label>Fecha del artículo<input type="date" value={draft.post_date} onChange={(e) => setDraft({ ...draft, post_date: e.target.value })} required /></label></div>
            <label>Resumen<textarea value={draft.excerpt} onChange={(e) => setDraft({ ...draft, excerpt: e.target.value })} required rows={3} /></label>
            <div className={`
              editor-field [&.editor-field]:grid [&.editor-field]:gap-[10px] [&.editor-field]:mb-[20px]
              [&.editor-field>span]:text-[.8rem] [&.editor-field>span]:font-bold
            `}><span>Imagen de portada</span><ImageUpload value={draft.cover_image_url} onChange={(url) => setDraft(current => ({ ...current, cover_image_url: url }))} onBusy={setCoverBusy} /></div>
            <div className={`
              editor-field [&.editor-field]:grid [&.editor-field]:gap-[10px] [&.editor-field]:mb-[20px]
              [&.editor-field>span]:text-[.8rem] [&.editor-field>span]:font-bold
            `}><span>Contenido</span><RichTextEditor value={draft.content} onChange={(content) => setDraft(current => ({ ...current, content }))} onBusy={setContentBusy} /></div>
            <small>Usa la barra de formato para títulos, listas, enlaces e imágenes. La vista previa muestra el mismo diseño que el blog.</small>
            <label className="check"><input type="checkbox" checked={draft.published} onChange={(e) => setDraft({ ...draft, published: e.target.checked })} />Publicar artículo</label>
            <div className="blog-editor-actions mt-3 flex flex-wrap items-center gap-3"><button className={blogActionButton} disabled={saving || coverBusy || contentBusy}><Save />{saving ? "Guardando…" : editing ? "Guardar cambios" : "Guardar artículo"}</button><button className={blogActionButton} type="button" onClick={() => setPreview(true)} aria-label="Vista previa" title="Vista previa"><Eye aria-hidden="true" />Vista previa</button><button className={blogActionButton} type="button" disabled={busy} onClick={() => void clearDraft()}><RotateCcw aria-hidden="true" className="!h-4 !w-4" />Limpiar formulario</button>{editing && <button className={blogActionButton} type="button" onClick={() => void clearDraft()}>Cancelar edición</button>}</div>
          </form>
        )}
      </div>
      <div role="separator" aria-label="Separación entre el editor y los artículos guardados" className="!my-10 !flex !items-center !gap-4">
        <span className="!h-px !flex-1 !bg-gradient-to-r !from-transparent !to-[#ff55b6]/60" />
        <span className="!rounded-full !border !border-[#ead5fc] !bg-[#faf4ff] !px-5 !py-2 !font-readable !text-sm !font-semibold !text-[#8b1ac8]">Artículos guardados</span>
        <span className="!h-px !flex-1 !bg-gradient-to-l !from-transparent !to-[#ff55b6]/60" />
      </div>
      <section className="admin-list blog-admin-list w-full min-w-0 rounded-3xl border border-solid border-[#ead5fc] bg-[#fffafd] p-4 sm:p-6">
        <div className="blog-list-heading mb-6 flex flex-wrap items-center justify-between gap-4 [&_h2]:m-0 [&_h2]:font-serif [&_h2]:text-3xl [&_h2]:font-normal">
          <h2>Artículos ({posts.length})</h2>
          <button className={blogActionButton} type="button"
            onClick={async () => { if (!await canDiscard()) return; reset(); editor.current?.scrollIntoView({ block: "start" }); }}
          >
            <Plus />Nuevo artículo
          </button>
        </div>
        {loading && <p role="status">Cargando artículos…</p>}
        {!loading && !posts.length && <p>Tus artículos aparecerán aquí.</p>}
        {posts.map((post) => <article key={post.id} className="grid min-w-0 grid-cols-[72px_minmax(0,1fr)] items-start gap-x-5 gap-y-4 border-0 border-b border-solid border-[#ead5fc] py-6 last:border-b-0 sm:grid-cols-[112px_minmax(0,1fr)] sm:gap-x-6">
          <img src={post.cover_image_url || "/images/sex-education-tools.jpg"} alt="" className="block h-24 w-full rounded-xl bg-[#f8f3fb] object-contain sm:h-28" />
          <div className="min-w-0">
            <strong className="!mb-1 !block !font-sans !text-2xl !leading-tight break-words">{post.title}</strong>
            <div className="[&_.post-meta]:!my-1 [&_.post-author]:!text-xs [&_.post-author_strong]:!text-xs [&_.meta-label]:!text-xs [&_time]:!text-xs">
              <PostMeta post={post} />
            </div>
            <span className="post-status">{post.published ? "Publicado" : "Borrador"}</span>
          </div>
          <div className="blog-post-actions col-span-2 flex min-w-0 flex-wrap items-center gap-2 sm:col-span-1 sm:col-start-2">
            <button className={blogActionButton} type="button" onClick={() => edit(post)} title="Editar artículo" aria-label={`Editar ${post.title}`}>
              <Pencil aria-hidden="true" />Editar
            </button>
            <button className={blogActionButton} type="button" onClick={() => setSelectedPreview(post)} title="Vista previa" aria-label={`Vista previa de ${post.title}`}>
              <Eye aria-hidden="true" />Vista previa
            </button>
            <button className={blogActionButton} type="button" onClick={() => void remove(post)} aria-label={`Eliminar ${post.title}`}>
              <Trash2 aria-hidden="true" />Eliminar
            </button>
          </div>
        </article>
        )}
      </section>
      {selectedPreview &&
        <dialog
          ref={dialog}
          className="blog-preview-dialog !w-[min(1100px,94vw)] !max-w-none !max-h-[90svh] !rounded-3xl !border !border-[#e8d9ee] !bg-[#fffdfb] !p-5 !shadow-2xl backdrop:bg-[#351442]/40 backdrop:backdrop-blur-sm max-[650px]:!p-3"
          onCancel={() => setSelectedPreview(null)} onClose={() => setSelectedPreview(null)}>
          <button
            className={`${blogActionButton} !sticky !top-0 !z-30 !ml-auto !mb-3`}
            type="button"
            aria-label="Cerrar vista previa"
            onClick={() => dialog.current?.close()}>
            <X aria-hidden="true" />Cerrar
          </button>
          <div className="blog-preview !rounded-3xl !bg-[#fffdfb] !p-4 max-[650px]:!p-1">
            <BlogArticle post={selectedPreview} preview />
          </div>
        </dialog>}
    </div>
  );
}
