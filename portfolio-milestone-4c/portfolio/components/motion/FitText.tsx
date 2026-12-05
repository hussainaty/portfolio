"use client";

import { useEffect, useRef } from "react";

/**
 * Sizes a single line of text so it spans its container exactly — used for
 * the giant wordmarks. Measures at a known size and scales, re-running on
 * resize and once web fonts have loaded (glyph widths change then).
 */
export function FitText({
  children,
  className,
  max = 520,
  tracking = "-0.055em",
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
  /** Letter-spacing in em, set here: an inherited value would be a fixed px
   *  amount from the parent's size and throw off the measurement. */
  tracking?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;
    const fit = () => {
      el.style.fontSize = "100px";
      const natural = el.scrollWidth;
      const avail = parent.clientWidth;
      if (natural > 0) el.style.fontSize = `${Math.min(max, (100 * avail) / natural)}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    // A weight used only here may load after `ready` first resolves.
    document.fonts?.addEventListener("loadingdone", fit);
    const ro = new ResizeObserver(fit);
    ro.observe(parent);
    return () => {
      ro.disconnect();
      document.fonts?.removeEventListener("loadingdone", fit);
    };
  }, [children, max]);

  return (
    <span ref={ref} className={className} style={{ display: "inline-block", whiteSpace: "nowrap", letterSpacing: tracking }}>
      {children}
    </span>
  );
}
