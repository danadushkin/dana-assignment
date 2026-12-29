"use client";
import { useRef } from "react";
import { f, crux } from "@/lib/u";
import { useScrollFx } from "@/lib/useScrollFx";

// Ticker 03E (Figma 318:28679): three rows of <code tags/> on plum. The rows only move with the
// scroll, each one the other way from the row above it.
const TAGS = ["Bring an idea", "Find your team", "Make it real", "Register Now"];
const SET = 784; // design px: one run of the four tags in Figma (the real run is measured)
const ROWS = [
  { y: 8, x: -10, bracket: "text-lilac", label: "text-lilac-soft", dir: -1 },
  { y: 42, x: -260, bracket: "text-lime", label: "text-lime", dir: 1 },
  { y: 76, x: -470, bracket: "text-lilac", label: "text-lilac-soft", dir: -1 },
];
const COPIES = 5; // enough runs to cover a 1920 screen plus a full period of travel
const SPEED = 0.45; // screen px of sideways travel per px of scroll

export function CodeTicker() {
  const band = useRef<HTMLDivElement>(null);
  const rows = useRef<(HTMLDivElement | null)[]>([]);

  useScrollFx(band, (r) => {
    const unit = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--f")) || 1;
    const s = -r.top * SPEED;
    rows.current.forEach((el, i) => {
      if (!el) return;
      // one run as rendered (the browser's Crux is a touch wider than Figma's), the loop's period
      const period = (el.firstElementChild as HTMLElement | null)?.offsetWidth || SET * unit;
      const { x, dir } = ROWS[i];
      // wrap into [-period, 0) so a copy always fills the left edge
      const d = (((dir * s) % period) + period) % period;
      el.style.transform = `translateX(${x * unit + d - period}px)`;
    });
  });

  return (
    <div ref={band} aria-hidden className="relative overflow-hidden bg-plum" style={{ height: f(116) }}>
      {ROWS.map((row, i) => (
        <div
          key={row.y}
          ref={(el) => {
            rows.current[i] = el;
          }}
          className="f-crux absolute left-0 flex whitespace-nowrap will-change-transform"
          style={{ top: f(row.y), height: f(34), fontSize: crux(32), lineHeight: f(18), transform: `translateX(${f(row.x - SET)})` }}
        >
          {Array.from({ length: COPIES }, (_, c) => (
            <span key={c} className="flex shrink-0 items-center" style={{ gap: f(14), padding: `0 ${f(7)}` }}>
              {TAGS.map((t) => (
                <span key={t} className="flex shrink-0 items-center" style={{ gap: f(4) }}>
                  <span className={row.bracket}>&lt;</span>
                  <span className={row.label}>{t}</span>
                  <span className={row.bracket}>/&gt;</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
