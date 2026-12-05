"use client";

import { useEffect, useRef } from "react";
import styles from "./motion.module.css";

/**
 * A pill label that follows the pointer inside its parent with a soft
 * spring lag, the way the reference site's "View More +" badge trails the
 * cursor over project images. Mounted inside a `position: relative`
 * element; only active for fine pointers (mouse/trackpad). It moves only
 * in direct response to the pointer, so it stays on under reduced motion.
 */
export function CursorPill({ label }: { label: string }) {
  const pillRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const pill = pillRef.current;
    const host = pill?.parentElement;
    if (!pill || !host) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let raf = 0;
    let active = false;

    const tick = () => {
      x += (targetX - x) * 0.18;
      y += (targetY - y) * 0.18;
      pill.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${active ? 1 : 0.4})`;
      if (active || Math.abs(targetX - x) > 0.5 || Math.abs(targetY - y) > 0.5) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const place = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      targetX = e.clientX - r.left;
      targetY = e.clientY - r.top;
    };

    const onEnter = (e: PointerEvent) => {
      place(e);
      x = targetX;
      y = targetY;
      active = true;
      pill.dataset.on = "true";
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      place(e);
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      active = false;
      pill.dataset.on = "false";
      if (!raf) raf = requestAnimationFrame(tick);
    };

    host.addEventListener("pointerenter", onEnter);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      host.removeEventListener("pointerenter", onEnter);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <span ref={pillRef} className={styles.pill} data-on="false" aria-hidden="true">
      {label} <span className={styles.pillPlus}>+</span>
    </span>
  );
}
