"use client";
import { useRef } from "react";

const CHARS = "!<>-_\\/[]{}=+*^?#01ABCDEFGHJKLMNPRSTUVXYZ";

// On hover the letters scramble in purple and settle back left to right.
export function GlitchText({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const busy = useRef(0);
  const run = () => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(busy.current);
    const start = performance.now();
    const dur = 1250; // Dana: a little slower
    let swapped = 0;
    const tick = (now: number) => {
      const t = (now - start) / dur;
      // new random letters only every ~55ms (not every frame), so the flicker is calmer
      if (t < 1 && now - swapped < 55) {
        busy.current = requestAnimationFrame(tick);
        return;
      }
      swapped = now;
      const done = Math.floor(t * text.length);
      let html = "";
      for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (i < done || c === " ") html += c;
        else html += `<span style="color:#6d2d93">${CHARS[(Math.random() * CHARS.length) | 0]}</span>`;
      }
      el.innerHTML = html;
      if (t < 1) busy.current = requestAnimationFrame(tick);
      else el.textContent = text;
    };
    busy.current = requestAnimationFrame(tick);
  };
  return (
    <span ref={ref} onMouseEnter={run} aria-label={text}>
      {text}
    </span>
  );
}
