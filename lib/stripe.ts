import "server-only";
import Stripe from "stripe";
import { slugify } from "./format";
import type { Product } from "./types";

export function stripeClient() {
  const key = process.env.STRIPE_SECRET_KEY;
  return key ? new Stripe(key) : null;
}

export async function getStripeProducts(featuredOnly = false, includeInactive = false): Promise<Product[]> {
  const stripe = stripeClient();
  if (!stripe) return [];
  const products = await stripe.products.list({ ...(includeInactive ? {} : { active: true }), expand: ["data.default_price"], limit: 100 });
  const mapped = products.data.flatMap((item) => {
    const price = typeof item.default_price === "object" ? item.default_price : null;
    if (!price?.active || price.type !== "one_time" || price.unit_amount == null) return [];
    const featured = item.metadata.featured === "true";
    return [{ id: item.id, stripe_price_id: price.id, name: item.name, slug: item.metadata.slug || slugify(item.name), description: item.description || "", price_cents: price.unit_amount, currency: price.currency, image_url: item.images[0] || null, inventory: Math.max(0, Number.parseInt(item.metadata.inventory || "999", 10) || 0), active: item.active, featured, created_at: new Date(item.created * 1000).toISOString() }];
  });
  if (!featuredOnly) return mapped;
  const featured = mapped.filter((item) => item.featured);
  return featured.length ? featured : mapped.slice(0, 3);
}
