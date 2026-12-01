"use client";
import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import { useEffect, useRef, useState } from "react";
import { Bold, Italic, Underline, List, ListOrdered, Quote, Undo2, Redo2, Link, ImagePlus } from "lucide-react";
import { uploadImage } from "@/lib/upload-image";
function initialContent(value: string) {
  if (/<\/?(?:p|h[1-6]|ul|ol|blockquote|img)\b/i.test(value)) return value;
  return value.split(/\n+/).filter(Boolean).map(line => `<p>${line.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>`).join("");
}
export default function RichTextEditor({ value, onChange, onBusy }: { value: string; onChange: (html: string) => void; onBusy: (busy: boolean) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const file = useRef<HTMLInputElement>(null);
  const editor = useEditor({ extensions: [StarterKit.configure({ heading: { levels: [2, 3] }, link: { openOnClick: false } }), Image.configure({ allowBase64: false })], content: initialContent(value), immediatelyRender: false, onUpdate: ({ editor }) => onChange(editor.isEmpty ? "" : editor.getHTML()), editorProps: { attributes: { "aria-label": "Contenido del artículo", role: "textbox", "aria-multiline": "true" } } });
  useEditorState({ editor, selector: ({ editor }) => editor?.state });
  useEffect(() => { if (editor && value !== editor.getHTML()) editor.commands.setContent(initialContent(value), { emitUpdate: false }); }, [value, editor]);
  if (!editor) return <div className={`
    rich-editor [&.rich-editor]:overflow-hidden [&.rich-editor]:[border:1px_solid_#ddcde5]
    [&.rich-editor]:rounded-[16px] [&.rich-editor]:[background:white] [&.rich-editor_.tiptap]:min-h-[330px]
    [&.rich-editor_.tiptap]:p-[28px] [&.rich-editor_.tiptap]:[outline:none] [&.rich-editor_.tiptap]:text-[1rem]
    [&.rich-editor_.tiptap]:leading-[1.8] [&.rich-editor:focus-within]:[border-color:var(--violet)]
    [&.rich-editor:focus-within]:[box-shadow:0_0_0_3px_#8b1ac811] [&.rich-editor_.tiptap_p]:[margin:0_0_1em]
    [&.rich-editor_.tiptap_h2]:text-[2rem] [&.rich-editor_.tiptap_h2]:leading-[1.2]
    [&.rich-editor_.tiptap_h2]:[margin:1.4em_0_.6em] [&.rich-editor_.tiptap_h3]:text-[1.6rem]
    [&.rich-editor_.tiptap_h3]:[margin:1.3em_0_.6em] [&.rich-editor_.tiptap_blockquote]:[margin:24px_0]
    [&.rich-editor_.tiptap_blockquote]:[padding:12px_24px]
    [&.rich-editor_.tiptap_blockquote]:[border-left:4px_solid_var(--pink)]
    [&.rich-editor_.tiptap_blockquote]:[background:#faf3ff] [&.rich-editor_.tiptap_blockquote]:italic
    [&.rich-editor_.tiptap_img]:block [&.rich-editor_.tiptap_img]:max-w-[100%] [&.rich-editor_.tiptap_img]:h-auto
    [&.rich-editor_.tiptap_img]:rounded-[16px] [&.rich-editor_.tiptap_img]:[margin:24px_auto]
    [&.rich-editor_.tiptap_a]:text-[var(--violet)] [&.rich-editor_.tiptap_a]:underline
    [&.rich-editor_.tiptap_a]:[text-underline-offset:4px] [&.rich-editor_.tiptap_pre]:[white-space:pre-wrap]
    [&.rich-editor_.tiptap_pre]:[overflow-wrap:anywhere] [&.rich-editor_.tiptap_pre]:p-[16px]
    [&.rich-editor_.tiptap_pre]:[background:#f5f0f7] [&.rich-editor_.tiptap_pre]:rounded-[12px]
    [&.rich-editor_[role=alert]]:text-[#9b245c] [&.rich-editor_[role=alert]]:p-[10px]
    max-[600px]:[&.rich-editor_.tiptap]:p-[18px]
  `}>Cargando editor…</div>;
  const buttons = [
    { label: "Negrita", icon: Bold, active: editor.isActive("bold"), run: () => editor.chain().focus().toggleBold().run() },
    { label: "Cursiva", icon: Italic, active: editor.isActive("italic"), run: () => editor.chain().focus().toggleItalic().run() },
    { label: "Subrayado", icon: Underline, active: editor.isActive("underline"), run: () => editor.chain().focus().toggleUnderline().run() },
    { label: "Lista", icon: List, active: editor.isActive("bulletList"), run: () => editor.chain().focus().toggleBulletList().run() },
    { label: "Lista numerada", icon: ListOrdered, active: editor.isActive("orderedList"), run: () => editor.chain().focus().toggleOrderedList().run() },
    { label: "Cita", icon: Quote, active: editor.isActive("blockquote"), run: () => editor.chain().focus().toggleBlockquote().run() },
    { label: "Deshacer", icon: Undo2, run: () => editor.chain().focus().undo().run() },
    { label: "Rehacer", icon: Redo2, run: () => editor.chain().focus().redo().run() },
  ];
  return <div className={`
    rich-editor [&.rich-editor]:overflow-hidden [&.rich-editor]:[border:1px_solid_#ddcde5]
    [&.rich-editor]:rounded-[16px] [&.rich-editor]:[background:white] [&.rich-editor_.tiptap]:min-h-[330px]
    [&.rich-editor_.tiptap]:p-[28px] [&.rich-editor_.tiptap]:[outline:none] [&.rich-editor_.tiptap]:text-[1rem]
    [&.rich-editor_.tiptap]:leading-[1.8] [&.rich-editor:focus-within]:[border-color:var(--violet)]
    [&.rich-editor:focus-within]:[box-shadow:0_0_0_3px_#8b1ac811] [&.rich-editor_.tiptap_p]:[margin:0_0_1em]
    [&.rich-editor_.tiptap_h2]:text-[2rem] [&.rich-editor_.tiptap_h2]:leading-[1.2]
    [&.rich-editor_.tiptap_h2]:[margin:1.4em_0_.6em] [&.rich-editor_.tiptap_h3]:text-[1.6rem]
    [&.rich-editor_.tiptap_h3]:[margin:1.3em_0_.6em] [&.rich-editor_.tiptap_blockquote]:[margin:24px_0]
    [&.rich-editor_.tiptap_blockquote]:[padding:12px_24px]
    [&.rich-editor_.tiptap_blockquote]:[border-left:4px_solid_var(--pink)]
    [&.rich-editor_.tiptap_blockquote]:[background:#faf3ff] [&.rich-editor_.tiptap_blockquote]:italic
    [&.rich-editor_.tiptap_img]:block [&.rich-editor_.tiptap_img]:max-w-[100%] [&.rich-editor_.tiptap_img]:h-auto
    [&.rich-editor_.tiptap_img]:rounded-[16px] [&.rich-editor_.tiptap_img]:[margin:24px_auto]
    [&.rich-editor_.tiptap_a]:text-[var(--violet)] [&.rich-editor_.tiptap_a]:underline
    [&.rich-editor_.tiptap_a]:[text-underline-offset:4px] [&.rich-editor_.tiptap_pre]:[white-space:pre-wrap]
    [&.rich-editor_.tiptap_pre]:[overflow-wrap:anywhere] [&.rich-editor_.tiptap_pre]:p-[16px]
    [&.rich-editor_.tiptap_pre]:[background:#f5f0f7] [&.rich-editor_.tiptap_pre]:rounded-[12px]
    [&.rich-editor_[role=alert]]:text-[#9b245c] [&.rich-editor_[role=alert]]:p-[10px]
    max-[600px]:[&.rich-editor_.tiptap]:p-[18px]
  `}><div className={`
  rich-toolbar [&.rich-toolbar]:flex [&.rich-toolbar]:flex-wrap [&.rich-toolbar]:items-center
  [&.rich-toolbar]:gap-[5px] [&.rich-toolbar]:p-[12px] [&.rich-toolbar]:[border-bottom:1px_solid_#e8deee]
  [&.rich-toolbar]:[background:linear-gradient(110deg,#faf5ff,#fff5f9)] [&.rich-toolbar_button]:grid
  [&.rich-toolbar_button]:[place-items:center] [&.rich-toolbar_button]:w-[36px]
  [&.rich-toolbar_button]:h-[36px] [&.rich-toolbar_button]:[border:0] [&.rich-toolbar_button]:rounded-[8px]
  [&.rich-toolbar_button]:text-[#694477] [&.rich-toolbar_button]:[background:transparent]
  [&.rich-toolbar_button:hover]:text-[white] [&.rich-toolbar_button:hover]:[background:var(--violet)]
  [&.rich-toolbar_button.active]:text-[white] [&.rich-toolbar_button.active]:[background:var(--violet)]
  [&.rich-toolbar_svg]:w-[17px] [&.rich-toolbar_svg]:h-[17px] [&.rich-toolbar_select]:w-auto
  [&.rich-toolbar_select]:m-0 [&.rich-toolbar_select]:p-[8px]
  [&.rich-toolbar_select]:[border:1px_solid_#ddcde5] [&.rich-toolbar_select]:rounded-[8px]
  [&.rich-toolbar_select]:[font:inherit]
`} role="toolbar" aria-label="Formato del artículo">
    <select aria-label="Estilo del texto" value={editor.isActive("heading", { level: 2 }) ? "2" : editor.isActive("heading", { level: 3 }) ? "3" : "p"} onChange={e => e.target.value === "p" ? editor.chain().focus().setParagraph().run() : editor.chain().focus().toggleHeading({ level: Number(e.target.value) as 2 | 3 }).run()}><option value="p">Párrafo</option><option value="2">Título</option><option value="3">Subtítulo</option></select>
    {buttons.map(({ label, icon: Icon, active, run }) => <button key={label} type="button" title={label} aria-label={label} aria-pressed={active} className={active ? "active" : ""} onClick={run}><Icon /></button>)}
    <button type="button" title="Añadir o quitar enlace" aria-label="Añadir o quitar enlace" onClick={() => { const href = window.prompt("Enlace (https://…); vacío para quitar", editor.getAttributes("link").href || ""); if (href === null) return; if (!href) { editor.chain().focus().extendMarkRange("link").unsetLink().run(); return; } if (!/^(https?:\/\/|mailto:)/i.test(href)) { setError("Usa un enlace https:// o mailto:."); return; } setError(""); editor.chain().focus().extendMarkRange("link").setLink({ href }).run(); }}><Link /></button>
    <button type="button" disabled={busy} title="Subir imagen al contenido" aria-label="Subir imagen al contenido" onClick={() => file.current?.click()}><ImagePlus /></button>
    <input ref={file} type="file" hidden accept="image/jpeg,image/png,image/webp,image/gif" onChange={async e => { const image = e.target.files?.[0]; e.target.value = ""; if (!image) return; setBusy(true); onBusy(true); setError(""); try { const src = await uploadImage(image); editor.chain().focus().setImage({ src, alt: image.name.replace(/\.[^.]+$/, "") }).run(); } catch (e) { setError(e instanceof Error ? e.message : "Error al subir imagen."); } finally { setBusy(false); onBusy(false); } }} />
  </div><EditorContent editor={editor} />{busy && <p role="status">Subiendo imagen…</p>}{error && <p role="alert">{error}</p>}</div>;
}
