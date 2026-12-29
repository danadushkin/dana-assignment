"use client";
import { useRef } from "react";
import { u, range, ease } from "@/lib/u";
import { useScrollFx, pinProgress } from "@/lib/useScrollFx";
import { Selected } from "./Bits";

// The illustration fold. Pinned while you scroll: the picture opens from a framed box to the
// whole screen, the guides + text rise over it a little later (see-through), then only the
// text changes while the picture stays.
export function Canvas() {
  const track = useRef<HTMLElement>(null);
  const pic = useRef<HTMLDivElement>(null);
  const over = useRef<HTMLDivElement>(null);
  const t1 = useRef<HTMLDivElement>(null);
  const t2 = useRef<HTMLDivElement>(null);

  useScrollFx(track, (r, vh) => {
    const p = pinProgress(r, vh);
    const unit = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--u")) || window.innerWidth / 1920;
    const open = ease(range(p, 0, 0.32));
    const top = 173 * unit * (1 - open);
    const side = 135 * unit * (1 - open);
    if (pic.current) pic.current.style.clipPath = `inset(${top}px ${side}px 0px ${side}px)`;
    const rise = ease(range(p, 0.08, 0.42));
    if (over.current) {
      over.current.style.transform = `translateY(${(1 - rise) * (top + vh * 0.35)}px)`;
      over.current.style.opacity = String(0.15 + 0.85 * rise);
    }
    const swap = range(p, 0.58, 0.74);
    if (t1.current) {
      t1.current.style.opacity = String(1 - swap);
      t1.current.style.transform = `translateY(${-swap * 40 * unit}px)`;
    }
    if (t2.current) {
      t2.current.style.opacity = String(swap);
      t2.current.style.transform = `translateY(${(1 - swap) * 40 * unit}px)`;
    }
  });

  const point = (x: number, y: number) => (
    <span className="absolute rounded-full bg-cream" style={{ left: u(x), top: u(y), width: u(9), height: u(9) }} />
  );
  const dashed = (y: number) => (
    <span className="absolute inset-x-0" style={{ top: u(y), borderTop: `${u(1.9)} dashed #f6f5f1` }} />
  );

  return (
    <section ref={track} className="relative" style={{ height: "320vh" }}>
      <div className="sticky top-0 h-screen overflow-hidden bg-cream">
        <div ref={pic} className="absolute inset-0" style={{ clipPath: `inset(${u(173)} ${u(135)} 0 ${u(135)})` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/valley.jpg" alt="Hand-drawn green valley at sunset" className="size-full object-cover" />
        </div>

        <div ref={over} className="absolute inset-x-0 top-0 h-full will-change-transform">
          <div className="absolute" style={{ left: u(490), top: u(206), width: u(964), height: u(668), background: "rgba(246,232,255,0.3)" }} />
          <span className="absolute inset-y-0 bg-cream" style={{ left: u(490), width: u(2) }} />
          <span className="absolute inset-y-0 bg-cream" style={{ left: u(1454), width: u(1) }} />
          {dashed(206)}
          {dashed(874)}
          {point(486, 202)}
          {point(1450, 202)}
          {point(486, 869)}
          {point(1450, 869)}

          <div ref={t1} className="absolute inset-x-0 text-center text-cream" style={{ top: u(355) }}>
            <div className="f-season" style={{ fontSize: u(40), lineHeight: u(34), letterSpacing: u(-0.8) }}>
              Sketch the future
            </div>
            <div className="font-medium" style={{ fontSize: u(120), lineHeight: u(112), letterSpacing: u(-3.6), marginTop: u(22) }}>
              For{" "}
              <Selected pad={[0, 4, 0, 6]}>two days</Selected>
              <br />
              the roadmap
              <br />
              can wait.
            </div>
          </div>

          <div ref={t2} className="absolute inset-x-0 text-center text-cream opacity-0" style={{ top: u(360), fontSize: u(90), lineHeight: u(88), letterSpacing: u(-2.7) }}>
            <div className="f-season">Start with a canvas</div>
            <div className="font-medium">
              and turn rough
              <br />
              sketches into real
              <br />
              <Selected pad={[6, 8, 6, 8]}>possibilities</Selected>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
