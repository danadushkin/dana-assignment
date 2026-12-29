"use client";
import { useEffect, type RefObject } from "react";

// Calls fn(rect, viewportHeight) on every animation frame the page scrolls or resizes.
// Effects write styles straight to the DOM so scrolling never re-renders React.
export function useScrollFx(ref: RefObject<HTMLElement | null>, fn: (r: DOMRect, vh: number) => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const run = () => {
      raf = 0;
      fn(el.getBoundingClientRect(), window.innerHeight);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    run();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
    // fn is defined inline by callers and only touches refs
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref]);
}

// Progress through a pinned (sticky) track: 0 when its top reaches the top of the screen,
// 1 when its bottom reaches the bottom.
export const pinProgress = (r: DOMRect, vh: number) => {
  const total = r.height - vh;
  return total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
};
