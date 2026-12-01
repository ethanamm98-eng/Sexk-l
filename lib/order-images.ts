import "server-only";

import { stripeClient } from "./stripe";
import type { Order } from "./types";

export async function getOrderImages(orders: Order[]) {
  const stripe = stripeClient();
  const images = new Map<string, string>();
  if (!stripe) return images;

  const ids = [...new Set(orders.flatMap(order =>
    order.order_items.map(item => item.stripe_product_id).filter((id): id is string => !!id),
  ))];
  await Promise.all(ids.map(async id => {
    try {
      const product = await stripe.products.retrieve(id);
      if (product.images[0]) images.set(id, product.images[0]);
    } catch {
      // A deleted product or missing image must not hide the purchase history.
    }
  }));

  return images;
}
