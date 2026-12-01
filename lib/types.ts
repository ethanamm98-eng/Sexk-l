export type UserRole = "admin" | "member";

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price_cents: number;
  image_url: string | null;
  inventory: number;
  active: boolean;
  featured: boolean;
  stripe_price_id?: string;
  currency?: string;
  created_at?: string;
};

export type BlogPost = {
  author_name?: string;
  post_date?: string | null;
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image_url: string | null;
  published: boolean;
  published_at: string | null;
  created_at?: string;
};

export type CartItem = { product: Product; quantity: number };

export type Order = {
  id: string;
  status: string;
  total_cents: number;
  created_at: string;
  shipping_name: string | null;
  shipping_address?: { line1?: string; line2?: string; city?: string; state?: string; postal_code?: string; country?: string } | null;
  order_items: Array<{
    id: string;
    product_name: string;
    quantity: number;
    unit_price_cents: number;
    stripe_product_id?: string | null;
    products?: { image_url: string | null } | null;
  }>;
};
