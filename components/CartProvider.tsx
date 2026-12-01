"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { CartItem, Product } from "@/lib/types";

type CartContextValue = {
  items: CartItem[];
  ready: boolean;
  count: number;
  total: number;
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (product: Product, quantity?: number) => void;
  remove: (id: string) => void;
  update: (id: string, quantity: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try { setItems(JSON.parse(localStorage.getItem("sexkul-cart") || "[]")); } catch { setItems([]); }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem("sexkul-cart", JSON.stringify(items)); }, [items, ready]);

  const value = useMemo<CartContextValue>(() => ({
    items,
    ready,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    total: items.reduce((sum, item) => sum + item.product.price_cents * item.quantity, 0),
    open,
    setOpen,
    add: (product, quantity = 1) => {
      const limit = Math.min(10, Math.max(0, Math.floor(product.inventory)));
      if (!product.active || limit < 1 || !Number.isFinite(quantity)) return;
      const amount = Math.max(1, Math.min(Math.floor(quantity), limit));
      setItems((current) => current.some((item) => item.product.id === product.id)
        ? current.map((item) => item.product.id === product.id
          ? { product, quantity: Math.min(item.quantity + amount, limit) }
          : item)
        : [...current, { product, quantity: amount }]);
      setOpen(true);
    },
    remove: (id) => setItems((current) => current.filter((item) => item.product.id !== id)),
    update: (id, quantity) => setItems((current) => current.map((item) => item.product.id === id ? { ...item, quantity: Math.max(1, Math.min(Math.floor(quantity), item.product.inventory, 10)) } : item)),
    clear: () => { setItems([]); setOpen(false); },
  }), [items, open, ready]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside CartProvider");
  return value;
}
