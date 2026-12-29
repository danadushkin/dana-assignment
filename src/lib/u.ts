import type { CSSProperties } from "react";

// One design pixel (the Figma frame is 1920 wide), in screen pixels.
export const u = (n: number) => `calc(${n} * var(--u))`;

// Absolute box at design coordinates.
export function abs(x: number, y: number, w?: number, h?: number): CSSProperties {
  return {
    position: "absolute",
    left: u(x),
    top: u(y),
    ...(w != null && { width: u(w) }),
    ...(h != null && { height: u(h) }),
  };
}

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
// 0..1 progress of p between a and b.
export const range = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
export const ease = (t: number) => 1 - Math.pow(1 - t, 3);
