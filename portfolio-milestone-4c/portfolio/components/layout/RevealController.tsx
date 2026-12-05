"use client";

import { usePathname } from "next/navigation";
import { useReveal } from "@/lib/use-reveal";

/** Renders nothing — just runs the reveal hook, re-scanning [data-reveal]
 *  elements whenever the route changes (App Router doesn't remount this
 *  otherwise, so newly-mounted page content would never get observed). */
export function RevealController() {
  const pathname = usePathname();
  useReveal([pathname]);
  return null;
}
