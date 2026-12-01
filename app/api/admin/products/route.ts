import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getStripeProducts, stripeClient } from "@/lib/stripe";
import { slugify } from "@/lib/format";

async function authorize() {
  const supabase = await createClient();
  if (!supabase) return false;
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return false;
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", auth.user.id).single();
  return profile?.role === "admin";
}

export async function GET() {
  if (!await authorize()) return NextResponse.json({ error: "Acceso denegado." }, { status: 403 });
  try {
    if (!stripeClient()) return NextResponse.json({ error: "Stripe no está configurado." }, { status: 503 });
    return NextResponse.json({ products: await getStripeProducts(false, true) });
  } catch {
    return NextResponse.json({ error: "No pudimos cargar el catálogo. Intenta nuevamente." }, { status: 502 });
  }
}

export async function POST(request: Request) {
  if (!await authorize()) return NextResponse.json({ error: "Acceso denegado." }, { status: 403 });
  const stripe = stripeClient();
  if (!stripe) return NextResponse.json({ error: "Stripe no está configurado." }, { status: 503 });
  try {
    const body = await request.json();
    if (body.action === "archive") {
      await stripe.products.update(String(body.id), { active: false });
      return NextResponse.json({ success: true });
    }
    const name = String(body.name || "").trim();
    const price = Number(body.price_cents);
    const inventory = Number(body.inventory);
    if (!name || !Number.isSafeInteger(price) || price < 0 || !Number.isSafeInteger(inventory) || inventory < 0) {
      return NextResponse.json({ error: "Verifica el nombre, precio e inventario." }, { status: 400 });
    }
    const image = String(body.image_url || "").trim();
    if (image && !/^https?:\/\//i.test(image)) return NextResponse.json({ error: "Usa una URL de imagen válida." }, { status: 400 });
    const fields = {
      name, description: String(body.description || ""), images: image ? [image] : [],
      active: body.active !== false,
      metadata: { inventory: String(inventory), featured: String(!!body.featured), slug: slugify(name) },
    };
    if (body.id) {
      const current = await stripe.products.retrieve(String(body.id), { expand: ["default_price"] });
      const currentPrice = typeof current.default_price === "object" ? current.default_price : null;
      let priceId = currentPrice?.id;
      if (!currentPrice || currentPrice.unit_amount !== price) {
        const replacement = await stripe.prices.create({ product: current.id, currency: currentPrice?.currency || "usd", unit_amount: price });
        priceId = replacement.id;
      }
      await stripe.products.update(current.id, { ...fields, default_price: priceId });
    } else {
      await stripe.products.create({ ...fields, default_price_data: { currency: "usd", unit_amount: price } });
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "No pudimos guardar el producto. Intenta nuevamente." }, { status: 502 });
  }
}
