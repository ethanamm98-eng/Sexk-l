import { NextResponse } from "next/server";
import Stripe from "stripe";
import { sendOrderConfirmation } from "@/lib/order-confirmation";
import { fulfillSession, isPaidSession } from "@/lib/order-fulfillment";

export async function POST(request: Request) {
  const secret = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret || !webhookSecret) return NextResponse.json({ error: "Stripe webhook is not configured." }, { status: 503 });

  const signature = request.headers.get("stripe-signature");
  if (!signature) return NextResponse.json({ error: "Missing signature." }, { status: 400 });

  const stripe = new Stripe(secret);
  let event: Stripe.Event;
  try { event = stripe.webhooks.constructEvent(await request.text(), signature, webhookSecret); }
  catch { return NextResponse.json({ error: "Invalid signature." }, { status: 400 }); }

  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const session = event.data.object;
    if (isPaidSession(session) && (session.metadata?.store === "sexkul" || session.metadata?.user_id)) {
      try {
        const orderId = await fulfillSession(stripe, session, session.metadata?.user_id || null);
        if (orderId) await sendOrderConfirmation(stripe, session.id, orderId);
      } catch {
        return NextResponse.json({ error: "Order fulfillment failed. Check the orders migration and server configuration." }, { status: 500 });
      }
    }
  }

  return NextResponse.json({ received: true });
}
