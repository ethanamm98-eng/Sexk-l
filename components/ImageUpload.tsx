"use client";
import { useState } from "react";
import { Upload, X } from "lucide-react";
import { uploadImage } from "@/lib/upload-image";
export default function ImageUpload({ value, onChange, onBusy, name }: { value: string; onChange?: (url: string) => void; onBusy?: (busy: boolean) => void; name?: string }) {
  const [url, setUrl] = useState(value);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const current = onChange ? value : url;
  function change(next: string) { setUrl(next); onChange?.(next); }
  return <div className={`
    image-upload [&.image-upload]:grid [&.image-upload]:gap-[10px] [&.image-upload_small]:text-[#76627d]
    [&.image-upload_[role=alert]]:text-[#9b245c] [&.image-upload_[role=alert]]:p-[10px]
  `}>
    {name && <input type="hidden" name={name} value={current} />}
    {current && <div className={`
      upload-preview [&.upload-preview]:relative [&.upload-preview]:w-[min(100%,420px)]
      [&.upload-preview_img]:w-full [&.upload-preview_img]:h-[220px] [&.upload-preview_img]:object-contain
      [&.upload-preview_img]:[background:#f8f3fa] [&.upload-preview_img]:rounded-[14px]
      [&.upload-preview_button]:absolute [&.upload-preview_button]:top-[8px] [&.upload-preview_button]:right-[8px]
      [&.upload-preview_button]:grid [&.upload-preview_button]:[place-items:center]
      [&.upload-preview_button]:w-[32px] [&.upload-preview_button]:h-[32px] [&.upload-preview_button]:[border:0]
      [&.upload-preview_button]:rounded-[50%] [&.upload-preview_button]:[background:white]
      [&.upload-preview_button]:text-[var(--violet)]
    `}><img src={current} alt="Vista previa de imagen" /><button type="button" aria-label="Quitar imagen" disabled={busy} onClick={() => change("")}><X /></button></div>}
    <label className={`
      upload-control [&.upload-control]:relative [&.upload-control]:!flex [&.upload-control]:items-center
      [&.upload-control]:justify-center [&.upload-control]:gap-[12px] [&.upload-control]:min-h-[95px]
      [&.upload-control]:p-[20px] [&.upload-control]:[border:1px_dashed_#c998df] [&.upload-control]:rounded-[14px]
      [&.upload-control]:[background:linear-gradient(110deg,#faf4ff,#fff5fa)] [&.upload-control]:cursor-pointer
      [&.upload-control]:text-[var(--violet)] [&.upload-control_input]:absolute [&.upload-control_input]:[inset:0]
      [&.upload-control_input]:w-full [&.upload-control_input]:opacity-0 [&.upload-control_input]:cursor-pointer
      [&.upload-control:focus-within]:[outline:2px_solid_var(--violet)]
      [&.upload-control:focus-within]:[outline-offset:3px]
    `}><Upload /><span>{busy ? "Subiendo imagen…" : current ? "Cambiar imagen" : "Seleccionar imagen"}</span><input className="!absolute !inset-0 !h-full !w-full !cursor-pointer" aria-label="Seleccionar o reemplazar imagen" type="file" accept="image/jpeg,image/png,image/webp,image/gif" disabled={busy} onChange={async (event) => {
      const file = event.target.files?.[0]; event.target.value = ""; if (!file) return;
      setBusy(true); onBusy?.(true); setError("");
      try { change(await uploadImage(file)); } catch (e) { setError(e instanceof Error ? e.message : "Error al subir imagen."); }
      finally { setBusy(false); onBusy?.(false); }
    }} /></label><small>JPG, PNG, WebP o GIF · Hasta 20 MB; las imágenes grandes se optimizan automáticamente</small>{error && <p role="alert">{error}</p>}
  </div>;
}
