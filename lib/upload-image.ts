import { createClient } from "./supabase/client";
export async function uploadImage(file: File) {
  const types: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif" };
  if (!types[file.type]) throw new Error("Selecciona una imagen JPG, PNG, WebP o GIF.");
  if (file.size > 20 * 1024 * 1024) throw new Error("La imagen debe pesar menos de 20 MB.");
  file = await optimizeImage(file);
  const client = createClient();
  if (!client) throw new Error("Configura Supabase para subir imágenes.");
  const { data: { user } } = await client.auth.getUser();
  if (!user) throw new Error("Inicia sesión como administrador.");
  const path = `${user.id}/${crypto.randomUUID()}.${types[file.type]}`;
  const { error } = await client.storage.from("site-images").upload(path, file, { contentType: file.type, upsert: false });
  if (error) throw new Error(`No se pudo subir la imagen: ${error.message}. Verifica supabase/image_storage_migration.sql.`);
  return client.storage.from("site-images").getPublicUrl(path).data.publicUrl;
}

// Keep uploads inside the bucket limit without making authors resize artwork.
async function optimizeImage(file: File): Promise<File> {
  if (file.size <= 5 * 1024 * 1024) return file;
  if (file.type === "image/gif") {
    throw new Error("El GIF debe pesar menos de 5 MB para conservar su animación.");
  }
  const bitmap = await createImageBitmap(file);
  try {
    const ratio = Math.min(1, 2400 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * ratio));
    canvas.height = Math.max(1, Math.round(bitmap.height * ratio));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("No pudimos preparar la imagen. Intenta con otra imagen.");
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", 0.9));
    if (!blob || blob.size > 5 * 1024 * 1024) {
      throw new Error("La imagen sigue siendo muy grande. Selecciona una versión más pequeña.");
    }
    return new File([blob], `${file.name.replace(/\.[^.]+$/, "")}.webp`, { type: "image/webp" });
  } finally {
    bitmap.close();
  }
}
