import { demoPosts } from "./demo-data";
import { getStripeProducts } from "./stripe";
import { createClient } from "./supabase/server";
import type { BlogPost, Product } from "./types";

export async function getProducts(featuredOnly = false): Promise<Product[]> {
  const products = await getStripeProducts(featuredOnly);
  return products.map((product) => ({
    ...product,
    description: product.description.replace(
      /sexualidad(?! humana)/gi,
      "sexualidad humana"
    ),
  }));
}

export async function getPosts(limit?: number): Promise<BlogPost[]> {
  const supabase = await createClient();
  if (!supabase) return limit ? demoPosts.slice(0, limit) : demoPosts;
  let query = supabase
    .from("blog_posts")
    .select("*")
    .eq("published", true)
    .order("published_at", { ascending: false });
  if (limit) query = query.limit(limit);
  const { data, error } = await query;
  if (error || !data?.length)
    return limit ? demoPosts.slice(0, limit) : demoPosts;
  return (data as BlogPost[]).map(humanPost);
}

export async function getPost(slug: string): Promise<BlogPost | null> {
  const supabase = await createClient();
  if (!supabase) return demoPosts.find((post) => post.slug === slug) ?? null;
  const { data } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  const post =
    (data as BlogPost | null) ??
    demoPosts.find((post) => post.slug === slug) ??
    null;

  console.log("getPost", slug, post);
  return post ? post : null;
}

function humanPost(post: BlogPost): BlogPost {
  const copy = (text: string) =>
    text.replace(/sexualidad(?! humana)/gi, "sexualidad humana");
  return {
    ...post,
    title: copy(post.title),
    excerpt: copy(post.excerpt),
    content: copy(post.content),
  };
}
