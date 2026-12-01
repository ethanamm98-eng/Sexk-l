import { NextResponse } from "next/server";
import Stripe from "stripe";
import { randomBytes } from "node:crypto";
import { checkoutCookie, tokenHash } from "@/lib/checkout-security";
import { createClient } from "@/lib/supabase/server";
import { stripeClient } from "@/lib/stripe";

type Shipping = {
  name: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postal_code: string;
  country: "PR" | "US";
};

type CheckoutItem = { productId: string; quantity: number };

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const user = supabase ? (await supabase.auth.getUser()).data.user : null;
    const stripe = stripeClient();
    if (!stripe)
      return NextResponse.json(
        { error: "Stripe no está configurado." },
        { status: 503 }
      );
    const origin = request.headers.get("origin");
    const site =
      process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin;
    if (origin && origin !== new URL(site).origin)
      return NextResponse.json(
        { error: "Solicitud no permitida." },
        { status: 403 }
      );
    const body = (await request.json()) as {
      items: CheckoutItem[];
      shipping: Shipping;
      email?: string;
      acceptedTerms?: boolean;
    };
    const email = typeof body.email === "string" ? body.email.trim() : "";
    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      email.length > 254 ||
      body.acceptedTerms !== true
    ) {
      return NextResponse.json(
        { error: "Indica tu correo y acepta los términos para continuar." },
        { status: 400 }
      );
    }
    if (!Array.isArray(body.items) || !body.items.length)
      return NextResponse.json(
        { error: "La canasta está vacía." },
        { status: 400 }
      );
    const shipping = body.shipping;
    if (
      !shipping ||
      (shipping.line2 !== undefined &&
        (typeof shipping.line2 !== "string" || shipping.line2.length > 200)) ||
      ![
        "name",
        "phone",
        "line1",
        "city",
        "state",
        "postal_code",
        "country",
      ].every(
        (key) =>
          typeof shipping[key as keyof Shipping] === "string" &&
          shipping[key as keyof Shipping]!.trim().length > 0 &&
          shipping[key as keyof Shipping]!.length <= 200
      ) ||
      !["PR", "US"].includes(shipping.country) ||
      !/^\d{5}(-\d{4})?$/.test(shipping.postal_code)
    ) {
      return NextResponse.json(
        {
          error:
            "Completa una dirección de envío válida en Puerto Rico o Estados Unidos.",
        },
        { status: 400 }
      );
    }
    if (
      body.items.length > 20 ||
      body.items.some(
        (item) =>
          !item ||
          typeof item.productId !== "string" ||
          !/^prod_[a-zA-Z0-9]+$/.test(item.productId) ||
          !Number.isInteger(item.quantity) ||
          item.quantity < 1 ||
          item.quantity > 10
      )
    ) {
      return NextResponse.json(
        { error: "Verifica los productos y las cantidades." },
        { status: 400 }
      );
    }
    const grouped = new Map<string, number>();
    for (const item of body.items)
      grouped.set(
        item.productId,
        (grouped.get(item.productId) || 0) + item.quantity
      );
    if ([...grouped.values()].some((quantity) => quantity > 10))
      return NextResponse.json(
        { error: "Máximo 10 unidades por producto." },
        { status: 400 }
      );
    const normalized = [...grouped].map(([productId, quantity]) => ({
      productId,
      quantity,
    }));
    const ids = [...new Set(normalized.map((item) => item.productId))];
    const products = await Promise.all(
      ids.map((id) =>
        stripe.products.retrieve(id, { expand: ["default_price"] })
      )
    );
    const catalog = products.map((product) => ({
      product,
      price:
        typeof product.default_price === "object"
          ? product.default_price
          : null,
    }));
    if (
      catalog.some(
        ({ product, price }) =>
          !product.active ||
          !price?.active ||
          price.type !== "one_time" ||
          price.unit_amount == null ||
          price.currency !== "usd"
      )
    )
      return NextResponse.json(
        { error: "Uno de los productos ya no está disponible." },
        { status: 409 }
      );
    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] =
      normalized.map((item) => {
        const entry = catalog.find(
          ({ product }) => product.id === item.productId
        )!;
        const inventory = Number.parseInt(
          entry.product.metadata.inventory || "999",
          10
        );
        if (inventory < item.quantity)
          throw new Error(
            `Inventario insuficiente para ${entry.product.name}.`
          );
        return { quantity: item.quantity, price: entry.price!.id };
      });

    const digitalOnly = catalog.every(
      ({ product }) => product.metadata.digital === "true"
    );
    const rateIds =
      (shipping.country === "PR" || shipping.state.toUpperCase() === "PR"
        ? process.env.STRIPE_SHIPPING_RATES_PR
        : process.env.STRIPE_SHIPPING_RATES_US
      )
        ?.split(",")
        .map((id) => id.trim())
        .filter(Boolean) || [];
    if (!digitalOnly && !rateIds.length)
      return NextResponse.json(
        {
          error:
            "El envío a este destino aún no está configurado. Escríbenos para coordinar tu pedido.",
        },
        { status: 503 }
      );
    const token = randomBytes(32).toString("hex");
    const metadata = {
      ...(user ? { user_id: user.id } : {}),
      store: "sexkul",
      checkout_token: tokenHash(token),
      terms_version: "2026-10-23",
    };
    const customer = await stripe.customers.create({
      email,
      preferred_locales: ["es"],
      name: shipping.name.trim(),
      phone: shipping.phone.trim(),
      shipping: {
        name: shipping.name.trim(),
        phone: shipping.phone.trim(),
        address: {
          line1: shipping.line1.trim(),
          line2: shipping.line2?.trim() || undefined,
          city: shipping.city.trim(),
          state: shipping.state.trim(),
          postal_code: shipping.postal_code.trim(),
          country: shipping.country,
        },
      },
      metadata: user ? { user_id: user.id } : {},
    });
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      locale: "es",
      allowed_payment_method_types: ["card", "paypal"],
      wallet_options: { link: { display: "never" } },
      automatic_tax: { enabled: true },
      customer_update: { shipping: "auto", address: "auto" },
      billing_address_collection: "required",
      invoice_creation: {
        enabled: true,
        invoice_data: {
          description: "Tu compra en Sexkúl MR",
          footer: "Gracias por aprender y crear con Sexkúl.",
        },
      },
      client_reference_id: user?.id,
      customer: customer.id,
      line_items: lineItems,
      success_url: `${site}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${site}/checkout/cancel`,
      shipping_address_collection: digitalOnly
        ? undefined
        : { allowed_countries: [shipping.country] },
      shipping_options: digitalOnly
        ? undefined
        : rateIds.map((shipping_rate) => ({ shipping_rate })),
      phone_number_collection: { enabled: true },
      metadata,
    });
    const response = NextResponse.json({ url: session.url });
    response.cookies.set(`${checkoutCookie}-${session.id}`, token, {
      httpOnly: true,
      secure: new URL(site).protocol === "https:",
      sameSite: "lax",
      path: "/",
      maxAge: 86400,
    });
    return response;
  } catch (error) {
    console.error(
      "Checkout creation failed",
      error instanceof Error ? error.name : "Unknown error"
    );
    return NextResponse.json(
      {
        error:
          "No pudimos preparar el pago. Verifica la dirección e intenta nuevamente o escríbenos.",
      },
      { status: 500 }
    );
  }
}
