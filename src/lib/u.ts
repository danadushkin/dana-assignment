import type { CSSProperties } from "react";

// The page is drawn on the 1920px Figma frame and scales with the screen width.
// u = one design pixel of layout. f = the same unit (kept separate so it can diverge again).
// Dana (29/12): keep the proportional layout, but text never drops below a readable size:
//   crux() — Coder's Crux, at least 20px everywhere, the menu included (Dana);  body() — Haffer running text, at least 16px.
export const u = (n: number) => `calc(${n} * var(--u))`;
export const f = (n: number) => `calc(${n} * var(--f))`;
// a design y measured up from a fold's bottom edge that moves up when the fold is trimmed to the screen
export const fTrim = (n: number, v: "--hs" | "--hc" | "--ft") => `calc((${n} - var(${v}, 0)) * var(--f))`;
// running text: always 16px on 24px (Dana), whatever the screen
export const RUN = { fontSize: "16px", lineHeight: "24px" } as const;
export const crux = (n: number) => `max(20px, ${f(n)})`;
export const body = (n: number) => `max(16px, ${f(n)})`;

// Box at design coordinates: x follows the layout, y and size keep their design pixels.
export function abs(x: number, y: number, w?: number, h?: number): CSSProperties {
  return {
    position: "absolute",
    left: u(x),
    top: f(y),
    ...(w != null && { width: f(w) }),
    ...(h != null && { height: f(h) }),
  };
}

// Same, but held to the centre of the screen (for things that sit on the middle axis).
export function absC(x: number, y: number, w: number, h?: number): CSSProperties {
  return {
    position: "absolute",
    left: `calc(50% + ${f(x - 960)})`,
    top: f(y),
    width: f(w),
    ...(h != null && { height: f(h) }),
  };
}

// Same, but held to the right edge (x + w measured from the right of the 1920 frame).
export function absR(x: number, y: number, w: number, h?: number): CSSProperties {
  return {
    position: "absolute",
    right: u(1920 - x - w),
    top: f(y),
    width: f(w),
    ...(h != null && { height: f(h) }),
  };
}

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
// 0..1 progress of p between a and b.
export const range = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
export const ease = (t: number) => 1 - Math.pow(1 - t, 3);

// Width of a box holding body() text: grows with the 16px floor so lines break as in the design.
export const bodyW = (n: number, size = 16) => `max(${((n * 16) / size).toFixed(1)}px, ${f(n)})`;
