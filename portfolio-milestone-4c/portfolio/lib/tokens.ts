/**
 * JS-side mirror of the CSS custom properties in app/globals.css.
 *
 * Why this exists: CSS custom properties can't be read inside media-query
 * breakpoints or passed as numeric durations into GSAP/matter-js. Anything
 * animation code needs as a *number* (ms, px) lives here; anything CSS-only
 * (colors used purely in stylesheets) stays in globals.css. Keep both in
 * sync manually — there are few enough values that a build-time codegen
 * step would be more complexity than it saves.
 */

export const motion = {
  durationFast: 150,
  durationBase: 300,
  durationSlow: 600,
  durationHero: 900,
  easeOut: "cubic-bezier(0.22, 1, 0.36, 1)",
  easeInOut: "cubic-bezier(0.65, 0, 0.35, 1)",
} as const;

export const breakpoints = {
  mobile: 480,
  tablet: 768,
  laptop: 1024,
  desktop: 1440,
} as const;

export type Breakpoint = keyof typeof breakpoints;
