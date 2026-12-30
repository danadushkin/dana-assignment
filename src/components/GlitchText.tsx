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
    const dur = 650; // the original rhythm (950ms), 0.3s shorter (Dana)
    const tick = (now: number) => {
      const t = (now - start) / dur;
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
  // the real word stays in place (invisible) to hold its width, and the scramble is drawn over
  // it, so the other menu items never shift while the letters change (Dana)
  return (
    <span className="relative inline-block whitespace-nowrap" onMouseEnter={run}>
      <span className="sr-only">{text}</span>
      <span className="invisible" aria-hidden>{text}</span>
      <span ref={ref} className="pointer-events-none absolute top-0 left-0" aria-hidden /* its letters are rebuilt every frame: under the mouse they would swallow the click (Dana) */>
        {text}
      </span>
    </span>
  );
}
