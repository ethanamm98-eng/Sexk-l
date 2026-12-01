export function formatCurrency(cents: number) {
  return new Intl.NumberFormat("es-PR", { style: "currency", currency: "USD" }).format(cents / 100);
}

export function slugify(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
