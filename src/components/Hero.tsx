"use client";
import { useEffect, useRef, useState } from "react";
import { abs, absC, absR, u, f, crux, body, bodyW } from "@/lib/u";
import { Badge } from "./Bits";
import { GlitchText } from "./GlitchText";

// The hero starts empty: these objects only appear behind the cursor as it moves,
// half of them under the text and half over it.
const TRAIL = ["h-cloud.webp", "h-cube.webp", "h-puzzle.webp", "h-key-ctrl.webp", "h-key-lime.webp", "h-folder.webp", "h-curve.webp", "h-magnifier.webp", "h-asterisk.webp", "h-pencil.webp", "h-stars.webp"];

const NAV: [string, string][] = [
  ["Home", "#top"],
  ["About", "#about"],
  ["Timeline", "#timeline"],
  ["Prizes", "#prizes"],
  ["FAQ", "#faq"],
  ["Register now", "#register"],
];

function useClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const fmt = (tz: string) => {
    if (!now) return "-- --";
    const p = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(now);
    const g = (t: string) => p.find((x) => x.type === t)?.value ?? "--";
    return `${g("hour")} ${g("minute")}`;
  };
  return { tlv: fmt("Asia/Jerusalem"), nyc: fmt("America/New_York") };
}

export function Hero({ logo }: { logo: string }) {
  const { tlv, nyc } = useClock();
  const trailRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const n = useRef(0);

  const onMove = (e: React.MouseEvent) => {
    const box = trailRef.current;
    if (!box) return;
    // no trail over the top bar (logo, clocks, menu)
    if ((e.target as Element).closest("nav, [data-topbar]")) {
      last.current = null;
      return;
    }
    const r = box.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    // nor in the strip the menu sits in
    const fu = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--f")) || 1;
    if (y < 80 * fu) {
      last.current = null;
      return;
    }
    const step = r.width * 0.06;
    if (last.current && Math.hypot(x - last.current.x, y - last.current.y) < step) return;
    last.current = { x, y };
    const img = document.createElement("img");
    img.src = `/img/${TRAIL[n.current++ % TRAIL.length]}`;
    img.alt = "";
    img.draggable = false;
    const size = r.width * (0.065 + Math.random() * 0.035);
    img.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${size}px;height:auto;pointer-events:none;--r:${(Math.random() * 40 - 20).toFixed(1)}deg;animation:trail 1.1s cubic-bezier(.22,1,.36,1) forwards`;
    // every other object goes behind the title/text, the rest in front
    (n.current % 2 ? box : backRef.current ?? box).appendChild(img);
    setTimeout(() => img.remove(), 1150);
  };

  return (
    <header id="top" className="grid-bg relative overflow-hidden" style={{ height: f(1066) }} onMouseMove={onMove} onMouseLeave={() => (last.current = null)}>

      <div ref={backRef} className="pointer-events-none absolute inset-0 z-10" />
      <div ref={trailRef} className="pointer-events-none absolute inset-0 z-30" />

      {/* logo */}
      <a data-topbar href="#top" aria-label="Futureproof 2026" style={abs(25, 19, 169, 124)} className="z-20" dangerouslySetInnerHTML={{ __html: logo }} />

      {/* clocks */}
      <div data-topbar className="f-crux absolute z-20 flex uppercase" style={{ left: u(265), top: f(30), fontSize: crux(22), lineHeight: f(18), gap: u(85) }}>
        <span>TLV(IS) {tlv}</span>
        <span>NYC(US) {nyc}</span>
      </div>

      {/* menu */}
      <nav className="f-crux absolute z-20 flex items-center uppercase" style={{ right: u(48), top: f(30), fontSize: `max(22px, ${f(22)})`, lineHeight: f(18), gap: u(56) }}>
        {NAV.map(([label, href], i) => (
          <a key={label} href={href} className="relative flex items-center" style={{ gap: f(8) }}>
            {i === 0 && <span className="bg-lilac" style={{ width: f(7), height: f(7) }} />}
            <GlitchText text={label.toUpperCase()} />
          </a>
        ))}
      </nav>

      {/* title */}
      <div className="absolute inset-x-0 z-20 text-center" style={{ top: f(290) }}>
        <div className="font-medium" style={{ fontSize: f(45.34), lineHeight: f(39), letterSpacing: f(-1.36) }}>
          Futureproof 2026
        </div>
        <h1 className="font-medium whitespace-nowrap" style={{ fontSize: f(140.5), lineHeight: f(119), letterSpacing: f(-4.21), marginTop: f(14) }}>
          <span className="bg-plum text-lilac" style={{ padding: `${f(5)} ${f(4)}`, marginRight: f(16) }}>Build</span>
          What’s{" "}
          <span className="relative inline-block">
            Next
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/h-ellipse.svg" alt="" className="pointer-events-none absolute max-w-none" style={{ left: `calc(50% + ${f(43)})`, top: "50%", width: f(436), height: f(180), transform: "translate(-50%,-50%)" }} />
          </span>
        </h1>
      </div>

      <p className="absolute z-20 text-center" style={{ ...absC(587, 521, 746), width: bodyW(746, 20), left: `calc(50% - ${bodyW(746, 20)} / 2)`, fontSize: body(20), lineHeight: 1.4 }}>
        48 hours to explore bold ideas, experiment with new possibilities, and turn creative thinking into something real. Work together, build fast,
        and bring your vision to life. Challenge assumptions, push boundaries, and embrace the unexpected.
      </p>

      <a
        href="#register"
        className="btn-dark group absolute z-20 flex items-center font-medium whitespace-nowrap text-white"
        style={{ ...absC(845, 626, 229, 69), borderRadius: f(17.5), padding: `${f(9.4)} ${f(9.4)} ${f(9.4)} ${f(26.9)}`, gap: f(16), fontSize: f(21), justifyContent: "space-between" }}
      >
        Register Now
        <span className="flex items-center justify-center bg-white" style={{ width: f(50), height: f(50), borderRadius: f(13) }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/btn-arrow.svg" alt="" style={{ width: f(20), height: f(19) }} />
        </span>
      </a>

      {/* bottom row: lines rise one after another */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/img/cyera.svg" alt="Cyera" className="fade-up z-20" style={{ ...abs(25, 1002, 119, 28), animationDelay: "0.2s" }} />
      {[
        ["What", "Futureproof Hackathon", 267],
        ["When", "December 21–22, 2026", 601],
        ["Where", "Cyera NYC Office", 987],
      ].map(([k, v, x], i) => (
        <div key={k} className="absolute z-20" style={{ left: u(x as number), top: f(972) }}>
          <div className="overflow-hidden">
            <span className="rise f-crux uppercase text-lilac" style={{ fontSize: crux(22), lineHeight: f(16), animationDelay: `${0.35 + i * 0.18}s` }}>
              {k}
            </span>
          </div>
          <div className="overflow-hidden" style={{ marginTop: f(12) }}>
            <span className="rise font-medium whitespace-nowrap text-black" style={{ fontSize: body(20), lineHeight: 1.45, animationDelay: `${0.45 + i * 0.18}s` }}>
              {v}
            </span>
          </div>
        </div>
      ))}

      <Badge style={{ ...absR(1618, 771, 260), zIndex: 20 }} />
    </header>
  );
}
