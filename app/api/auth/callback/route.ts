import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { recoveryCookie } from "@/lib/passwords";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const tokenHash = url.searchParams.get("token_hash");
  const recovery = url.searchParams.get("flow") === "recovery" || url.searchParams.get("type") === "recovery";
  const client = await createClient();
  const failure = () => NextResponse.redirect(new URL(recovery ? "/login?mode=reset&error=expired" : "/login?error=confirmation", url.origin));

  if (!client) return failure();
  try {
    const result = code
      ? await client.auth.exchangeCodeForSession(code)
      : tokenHash && (recovery || url.searchParams.get("type") === "signup")
        ? await client.auth.verifyOtp({ token_hash: tokenHash, type: recovery ? "recovery" : "signup" })
        : null;
    if (!result || result.error || !result.data.user) return failure();

    if (recovery) {
      const store = await cookies();
      store.set(recoveryCookie, result.data.user.id, {
        httpOnly: true,
        secure: url.protocol === "https:",
        sameSite: "lax",
        path: "/",
        maxAge: 600,
      });
    }
    return NextResponse.redirect(new URL(recovery ? "/reset-password" : "/account/orders", url.origin));
  } catch {
    return failure();
  }
}
