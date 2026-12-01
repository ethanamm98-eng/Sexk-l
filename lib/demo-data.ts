import { featuredPostContent } from "./featured-post-content";
import type { BlogPost, Product } from "./types";

export const demoProducts: Product[] = [
  { id: "demo-1", name: "Boricuir Memory", slug: "boricuir-memory", description: "Juego de memoria con 80 pares para aprender, conversar y celebrar nuestras identidades boricuas y cuir.", price_cents: 3200, image_url: "/images/sex-education-tools.jpg", inventory: 30, active: true, featured: true },
  { id: "demo-2", name: "Sexplora", slug: "sexplora", description: "Libro de actividades educativas sobre identidad, género, feminismo, orientaciones sexuales y salud sexual.", price_cents: 2400, image_url: "/images/mitchell-portrait.jpg", inventory: 20, active: true, featured: true },
  { id: "demo-3", name: "Conocimiento sexual", slug: "conocimiento-sexual", description: "Libro de colorear para aprender conceptos de sexualidad humana de forma creativa.", price_cents: 1800, image_url: "/images/sex-education-tools.jpg", inventory: 25, active: true, featured: false },
  { id: "demo-4", name: "Hola, yo soy…", slug: "hola-yo-soy", description: "Herramienta educativa para conversar sobre productos de recolección menstrual.", price_cents: 1600, image_url: "/images/mitchell-stage.jpg", inventory: 18, active: true, featured: false },
  { id: "demo-5", name: "Kit para educadores", slug: "kit-educadores", description: "Selección de recursos Sexkúl para abrir conversaciones seguras y culturalmente pertinentes.", price_cents: 6800, image_url: "/images/mitchell-portrait.jpg", inventory: 12, active: true, featured: true },
];

export const demoPosts: BlogPost[] = [
  { id: "post-1", ...featuredPostContent[0], published: true, published_at: "2026-09-18T12:00:00Z" },
  { id: "post-2", ...featuredPostContent[1], published: true, published_at: "2026-09-04T12:00:00Z" },
];
