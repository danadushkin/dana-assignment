"use client";
import { useRef } from "react";
import { u, range, ease, f } from "@/lib/u";
import { useScrollFx } from "@/lib/useScrollFx";
import { Selected } from "./Bits";

// The illustration fold. Pinned while you scroll: the picture opens from a framed box to the
// whole screen, the guides + text rise over it a little later (see-through), then only the
// text changes while the picture stays.
// cream above the framed picture before it opens (Figma 173; Dana: keep it, only smaller)
const TOP = 70;

// gentle in-and-out curve for the rising box, so it never rushes in (ease() front-loads the motion)
const soft = (t: number) => (1 - Math.cos(Math.PI * t)) / 2;

export function Canvas() {
  const track = useRef<HTMLElement>(null);
  const pic = useRef<HTMLDivElement>(null);
  const over = useRef<HTMLDivElement>(null);
  const t1 = useRef<HTMLDivElement>(null);
  const t2 = useRef<HTMLDivElement>(null);

  useScrollFx(track, (r, vh) => {
    const unit = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--u")) || window.innerWidth / 1920;
    // timings in screens scrolled past the pin (s), not shares of the fold, so shortening the fold
    // does not speed them up. The picture opens while the fold scrolls in and is full screen
    // a third of a screen into the pin (as before 9:50, with the cream band lingering).
    const s = -r.top / vh;
    const open = ease(range(s, -0.55, 0.32));
    const fu = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--f")) || 1;
    const top = TOP * fu * (1 - open);
    const side = 135 * unit * (1 - open);
    if (pic.current) pic.current.style.clipPath = `inset(${top}px ${side}px 0px ${side}px)`;
    // the see-through box, guides and text start fading in while the picture is still only about
    // a third open (Dana's screenshot), riding up with the fold as it scrolls in, and are fully
    // there just as the fold pins
    const rise = soft(range(s, -0.45, 0.05));
    if (over.current) {
      over.current.style.transform = `translateY(${(1 - rise) * 0.12 * vh}px)`;
      over.current.style.opacity = String(rise);
    }
    const swap = range(s, 0.35, 0.65);
    if (t1.current) {
      t1.current.style.opacity = String(1 - swap);
      t1.current.style.transform = `translateY(${-swap * 40 * fu}px)`;
    }
    if (t2.current) {
      t2.current.style.opacity = String(swap);
      t2.current.style.transform = `translateY(${(1 - swap) * 40 * fu}px)`;
    }
  });

  const point = (x: number, y: number) => (
    <span className="absolute rounded-full bg-cream" style={{ left: u(x), top: f(y), width: f(9), height: f(9) }} />
  );
  const dashed = (y: number) => (
    <span className="absolute inset-x-0" style={{ top: f(y), borderTop: `${f(1.9)} dashed #f6f5f1` }} />
  );

  return (
    <section ref={track} className="relative" style={{ height: "185vh" }} /* Dana: less scrolling than the old 370vh; 0.85 screens pinned */>
      <div className="sticky top-0 h-screen overflow-hidden bg-cream">
        <div ref={pic} className="absolute inset-0" style={{ clipPath: `inset(${f(TOP)} ${u(135)} 0 ${u(135)})` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/valley.jpg" alt="Hand-drawn green valley at sunset" className="size-full object-cover" />
        </div>

        {/* the frame + text are a 1080-tall design block held on the middle of the screen, whatever its height */}
        <div ref={over} className="absolute inset-x-0 opacity-0 will-change-transform" style={{ top: `calc(50% - ${f(540)})`, height: f(1080) }}>
          <div className="absolute" style={{ left: u(490), top: f(206), width: u(964), height: f(668), background: "rgba(246,232,255,0.3)" }} />
          {/* the two upright guides run the full screen height */}
          <span className="absolute bg-cream" style={{ left: u(490), width: u(2), top: "-50vh", bottom: "-50vh" }} />
          <span className="absolute bg-cream" style={{ left: u(1454), width: u(1), top: "-50vh", bottom: "-50vh" }} />
          {dashed(206)}
          {dashed(874)}
          {point(486, 202)}
          {point(1450, 202)}
          {point(486, 869)}
          {point(1450, 869)}

          <div ref={t1} className="absolute inset-x-0 text-center text-cream" style={{ top: f(390) }}>
            <div className="f-season" style={{ fontSize: f(32), lineHeight: f(27.2), letterSpacing: f(-0.64) }}>
              Sketch the future
            </div>
            <div className="font-medium" style={{ fontSize: f(90), lineHeight: f(83.7), letterSpacing: f(-2.7), marginTop: f(15) }}>
              For{" "}
              <Selected pad={[0, 3, 0, 4.5]} handle={9} stroke={1.5}>two days</Selected>
              <br />
              the roadmap
              <br />
              can wait.
            </div>
          </div>

          <div ref={t2} className="absolute inset-x-0 text-center text-cream opacity-0" style={{ top: f(360), fontSize: f(90), lineHeight: f(88), letterSpacing: f(-2.7) }}>
            <div className="f-season">Start with a canvas</div>
            <div className="font-medium">
              and turn rough
              <br />
              sketches into real
              <br />
              <Selected pad={[6, 8, 6, 8]} stroke={1.5}>possibilities</Selected>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
