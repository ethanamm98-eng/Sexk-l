"use client";

import { useEffect, useRef, useCallback } from "react";
import { confirmAction } from "./confirm-action";

let activeGuard: (() => Promise<boolean>) | null = null;

export async function confirmUnsavedNavigation() {
  return activeGuard ? activeGuard() : true;
}

export function useUnsavedChanges(dirty: boolean, busy = false, watchNavigation = true) {
  const current = useRef({ dirty, busy });
  current.current = { dirty, busy };
  const asking = useRef(false);

  const canDiscard = useCallback(async () => {
    if (current.current.busy || asking.current) return false;
    if (!current.current.dirty) return true;
    asking.current = true;
    try {
      return await confirmAction({
        title: "¿Descartar los cambios?",
        text: "Tienes cambios sin guardar. Si continúas, se perderán.",
        confirmText: "Sí, descartar",
      });
    } finally { asking.current = false; }
  }, []);

  useEffect(() => {
    if (!watchNavigation) return;
    const permitNavigation = async () => {
      if (!await canDiscard()) return false;
      current.current = { dirty: false, busy: false };
      return true;
    };
    activeGuard = canDiscard;
    const originalUrl = window.location.href;
    const originalState = window.history.state;
    const back = async (event: PopStateEvent) => {
      if (!current.current.dirty && !current.current.busy) return;
      const destination = window.location.href;
      event.stopImmediatePropagation();
      window.history.pushState(originalState, "", originalUrl);
      if (await permitNavigation()) window.location.assign(destination);
    };
    const unload = (event: BeforeUnloadEvent) => {
      if (!current.current.dirty && !current.current.busy) return;
      event.preventDefault();
      event.returnValue = "";
    };
    const leave = async (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link || link.target === "_blank" || link.hasAttribute("download") ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      const destination = new URL(link.href, window.location.href);
      if (destination.pathname === location.pathname && destination.search === location.search) return;
      if (!current.current.dirty && !current.current.busy) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      if (await canDiscard()) {
        current.current = { dirty: false, busy: false };
        window.location.assign(link.href);
      }
    };
    window.addEventListener("beforeunload", unload);
    window.addEventListener("popstate", back, true);
    document.addEventListener("click", leave, true);
    return () => {
      if (activeGuard === canDiscard) activeGuard = null;
      window.removeEventListener("beforeunload", unload);
      window.removeEventListener("popstate", back, true);
      document.removeEventListener("click", leave, true);
    };
  }, [canDiscard, watchNavigation]);

  return canDiscard;
}
