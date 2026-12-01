"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function SectionTransitions() {
  const pathname = usePathname();

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !("IntersectionObserver" in window)) return;

    const targets = Array.from(document.querySelectorAll<HTMLElement>(
      "main section:not(.hero), main .blog-article, main .orders-page > header",
    ));
    const animations = new Set<Animation>();
    const enhancedPage = ["/", "/about", "/contact"].includes(pathname);

    function animate(element: HTMLElement, delay = 0) {
      // The separate translate property preserves tablet and artwork rotations.
      const animation = element.animate([
        { opacity: 0, translate: "0 24px" },
        { opacity: 1, translate: "0 0" },
      ], {
        duration: 1000,
        delay,
        easing: "cubic-bezier(.22,1,.36,1)",
        fill: "backwards",
      });
      animations.add(animation);
      animation.onfinish = () => animations.delete(animation);
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        const section = target as HTMLElement;
        animate(section);

        if (enhancedPage) {
          // Reveal the main content groups with a gentle, capped stagger.
          Array.from(section.children).forEach((child, index) => {
            if (!(child instanceof HTMLElement)) return;
            if (child.getAttribute("aria-hidden") === "true") return;
            if (getComputedStyle(child).position === "absolute") return;
            animate(child, Math.min(index * 100, 250));
          });
        }
        observer.unobserve(section);
      });
    }, { threshold: 0, rootMargin: "0px 0px -20px 0px" });

    targets.forEach(target => observer.observe(target));

    function stopMotion() {
      if (!motion.matches) return;
      observer.disconnect();
      animations.forEach(animation => animation.cancel());
      animations.clear();
    }

    motion.addEventListener("change", stopMotion);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", stopMotion);
      animations.forEach(animation => animation.cancel());
    };
  }, [pathname]);

  return null;
}
