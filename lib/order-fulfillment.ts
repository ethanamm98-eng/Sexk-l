import "server-only";

import type Stripe from "stripe";
import type { User } from "@supabase/supabase-js";
import { createAdminClient } from "./supabase/admin";
import { stripeClient } from "./stripe";

export function isPaidSession(session: Stripe.Checkout.Session) {
  return session.status === "complete" &&
    (session.payment_status === "paid" || session.payment_status === "no_payment_required");
}

export async function sessionBelongsToUser(stripe: Stripe, session: Stripe.Checkout.Session, user: User) {
  if (session.metadata?.user_id) return session.metadata.user_id === user.id;
  if (!session.customer) return false;
  const customer = typeof session.customer === "string"
    ? await stripe.customers.retrieve(session.customer)
    : session.customer;
  return !customer.deleted && customer.metadata.user_id === user.id;
}

export async function fulfillSession(stripe: Stripe, session: Stripe.Checkout.Session, userId: string | null) {
  if (!isPaidSession(session)) return null;
  const admin = createAdminClient();
  const { data: existing, error: lookupError } = await admin.from("orders")
    .select("id, user_id").eq("stripe_checkout_session_id", session.id).maybeSingle();
  if (lookupError) throw new Error("No se pudo consultar la orden existente.");
  if (existing) {
    if (existing.user_id !== userId) throw new Error("La orden pertenece a otra cuenta.");
    return existing.id as string;
  }
  const items = [];
  for await (const item of stripe.checkout.sessions.listLineItems(session.id, { limit: 100 })) {
    const product = item.price?.product;
    items.push({
      product_id: typeof product === "string" ? product : product?.id || null,
      product_name: item.description || "Producto Sexkúl",
      quantity: item.quantity || 1,
      unit_price_cents: Math.round(item.amount_subtotal / (item.quantity || 1)),
    });
  }
  if (!items.length) throw new Error("La sesión no tiene productos.");
  const shipping = session.collected_information?.shipping_details;
  const { data, error } = await admin.rpc("fulfill_stripe_order", {
    p_user_id: userId,
    p_checkout_session_id: session.id,
    p_payment_intent_id: typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id || "",
    p_total_cents: session.amount_total || 0,
    p_currency: session.currency || "usd",
    p_shipping_name: shipping?.name || session.customer_details?.name || null,
    p_shipping_address: shipping?.address || session.customer_details?.address || null,
    p_items: items,
  });
  if (error) throw new Error("No se pudo sincronizar la orden. Ejecuta supabase/orders_stripe_migration.sql y verifica las credenciales del servidor.");
  const dateQuery = admin.from("orders")
    .update({ created_at: new Date(session.created * 1000).toISOString() })
    .eq("id", data);
  const { error: dateError } = await (userId ? dateQuery.eq("user_id", userId) : dateQuery.is("user_id", null));
  if (dateError) throw new Error("No se pudo actualizar la fecha de la orden.");
  return data as string;
}

export async function syncUserOrders(user: User) {
  const stripe = stripeClient();
  if (!stripe) throw new Error("Stripe no está configurado para consultar tus compras.");
  const customers = new Map<string, Stripe.Customer>();
  // Metadata also finds previous purchases if the account email has changed.
  for await (const customer of stripe.customers.search({
    query: `metadata['user_id']:'${user.id.replace(/[^a-zA-Z0-9-]/g, "")}'`, limit: 100,
  })) customers.set(customer.id, customer);
  if (user.email) {
    for await (const customer of stripe.customers.list({ email: user.email, limit: 100 })) {
      customers.set(customer.id, customer);
    }
  }
  // Match ownership metadata, never claim another customer's purchases by email alone.
  for (const customer of customers.values()) {
    if (customer.metadata.user_id && customer.metadata.user_id !== user.id) continue;
    for await (const session of stripe.checkout.sessions.list({ customer: customer.id, limit: 100 })) {
      if (isPaidSession(session) && await sessionBelongsToUser(stripe, session, user)) {
        await fulfillSession(stripe, session, user.id);
      }
    }
  }
}
