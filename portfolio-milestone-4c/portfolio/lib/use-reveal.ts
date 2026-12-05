"use client";

import { useEffect } from "react";

/**
 * Reveals any [data-reveal] element once, on first scroll-into-view.
 * Deliberately vanilla (no animation library) — this only needs opacity +
 * translateY, and IntersectionObserver already does the heavy lifting.
 */
export function useReveal(deps: unknown[] = []) {
  useEffect(() => {
    const t = setTimeout(() => {
      const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
      if (nodes.length === 0) return;

      nodes.forEach((el) => {
        if (el.dataset.revealed === "true") return;
        const delayMs = Number(el.dataset.revealDelay ?? 0);
        el.style.opacity = "0";
        el.style.transform = "translateY(34px)";
        el.style.transition = `opacity var(--duration-hero) var(--ease-out) ${delayMs}ms, transform var(--duration-hero) var(--ease-out) ${delayMs}ms`;
        el.style.willChange = "opacity, transform";
      });

      if (!("IntersectionObserver" in window)) {
        nodes.forEach((el) => {
          el.style.opacity = "1";
          el.style.transform = "none";
        });
        return;
      }

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const el = entry.target as HTMLElement;
              el.style.opacity = "1";
              el.style.transform = "translateY(0)";
              el.dataset.revealed = "true";
              io.unobserve(el);
            }
          });
        },
        { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
      );
      nodes.forEach((el) => io.observe(el));

      return () => io.disconnect();
    }, 80);

    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
