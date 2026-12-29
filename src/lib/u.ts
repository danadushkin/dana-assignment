import type { CSSProperties } from "react";

// Two units. The page is drawn on the 1920px Figma frame:
// u = one design pixel of horizontal layout: shrinks with the screen so the composition fits.
// f = one design pixel of everything else (type, boxes, pictures, vertical rhythm): never below
//     the design size (Dana: sizes must stay as designed on 14"/16" laptops), grows above 1920.
export const u = (n: number) => `calc(${n} * var(--u))`;
export const f = (n: number) => `calc(${n} * var(--f))`;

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
