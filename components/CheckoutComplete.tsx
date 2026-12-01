"use client";

import { useEffect, useRef } from "react";
import { useCart } from "./CartProvider";

export default function CheckoutComplete({ sessionId }: { sessionId: string }) {
  const { clear, ready } = useCart();
  const handled = useRef(false);

  useEffect(() => {
    if (!ready || handled.current) return;
    handled.current = true;
    const key = `sexkul-checkout-cleared:${sessionId}`;
    if (localStorage.getItem(key)) return;
    clear();
    localStorage.setItem(key, "true");
  }, [sessionId, clear, ready]);

  return null;
}
