import type { Product } from "./types";

export function productImage(product: Pick<Product, "name" | "slug" | "image_url">) {
  const identity = `${product.name} ${product.slug}`.toLowerCase();
  return product.image_url || "/images/sex-education-tools.jpg";
}
