"use server";

import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { passwordError, recoveryCookie } from "@/lib/passwords";

export async function resetPassword(password: string, confirmation: string) {
  if (typeof password !== "string" || typeof confirmation !== "string") return { error: "Completa ambos campos." };
  const validation = passwordError(password, confirmation);
  if (validation) return { error: validation };
  const store = await cookies();
  const client = await createClient();
  if (!client) return { error: "No pudimos conectar. Intenta nuevamente." };
  const { data, error } = await client.auth.getUser();
  if (error || !data.user || store.get(recoveryCookie)?.value !== data.user.id) {
    return { error: "El enlace expiró. Solicita uno nuevo desde Iniciar sesión." };
  }
  const result = await client.auth.updateUser({ password });
  if (result.error) return { error: result.error.message };
  store.delete(recoveryCookie);
  const signedOut = await client.auth.signOut({ scope: "local" });
  return { success: true, signOutFailed: !!signedOut.error };
}
