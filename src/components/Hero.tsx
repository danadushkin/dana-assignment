"use client";
import { useEffect, useRef, useState } from "react";
import { abs, u } from "@/lib/u";
import { Badge } from "./Bits";
import { GlitchText } from "./GlitchText";

// [file, x, y, w, h] in Figma frame coordinates, in Figma layer order.
const OBJECTS: [string, number, number, number, number][] = [
  ["h-asterisk.webp", 129, 228, 91, 91],
  ["h-arrow-left.svg", 44, 397, 60, 135],
  ["h-key-lime.webp", 340, 624, 106, 121],
  ["h-folder.webp", 129, 459, 211, 193],
  ["h-note.webp", 108, 700, 241, 165],
  ["h-cloud.webp", 1564, 104, 320, 255],
  ["h-curve.webp", 360, 674, 193, 208],
  ["h-cube.webp", 1582, 440, 210, 194],
  ["h-puzzle.webp", 1345, 635, 118, 163],
  ["h-arrow-right.svg", 1771, 318, 84, 150],
  ["h-hand.webp", 301, 814, 49, 61],
  ["h-magnifier.webp", 70, 274, 134, 160],
  ["h-pencil.webp", 1465, 733, 84, 97],
  ["h-scribble2.svg", 1322, 797, 142, 97],
  ["h-key-ctrl.webp", 1458, 612, 118, 111],
  ["h-stars.webp", 58, 595, 87, 91],
];
// What the cursor leaves behind as it moves over the hero.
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
  const last = useRef<{ x: number; y: number } | null>(null);
  const n = useRef(0);

  const onMove = (e: React.MouseEvent) => {
    const box = trailRef.current;
    if (!box) return;
    const r = box.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const step = r.width * 0.06;
    if (last.current && Math.hypot(x - last.current.x, y - last.current.y) < step) return;
    last.current = { x, y };
    const img = document.createElement("img");
    img.src = `/img/${TRAIL[n.current++ % TRAIL.length]}`;
    img.alt = "";
    img.draggable = false;
    const size = r.width * (0.065 + Math.random() * 0.035);
    img.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${size}px;height:auto;pointer-events:none;--r:${(Math.random() * 40 - 20).toFixed(1)}deg;animation:trail 1.1s cubic-bezier(.22,1,.36,1) forwards`;
    box.appendChild(img);
    setTimeout(() => img.remove(), 1150);
  };

  return (
    <header id="top" className="grid-bg relative overflow-hidden" style={{ height: u(1066) }} onMouseMove={onMove} onMouseLeave={() => (last.current = null)}>
      {OBJECTS.map(([f, x, y, w, h]) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={f} src={`/img/${f}`} alt="" draggable={false} className="pointer-events-none select-none" style={abs(x, y, w, h)} />
      ))}

      <div ref={trailRef} className="pointer-events-none absolute inset-0 z-10" />

      {/* logo */}
      <a href="#top" aria-label="Futureproof 2026" style={abs(25, 19, 169, 124)} className="z-20" dangerouslySetInnerHTML={{ __html: logo }} />

      {/* clocks */}
      <div className="f-crux absolute z-20 flex uppercase" style={{ left: u(265), top: u(30), fontSize: u(22), lineHeight: u(18), gap: u(85) }}>
        <span>TLV(IS) {tlv}</span>
        <span>NYC(US) {nyc}</span>
      </div>

      {/* menu */}
      <nav className="f-crux absolute z-20 flex items-center uppercase" style={{ right: u(48), top: u(30), fontSize: u(22), lineHeight: u(18), gap: u(56) }}>
        {NAV.map(([label, href], i) => (
          <a key={label} href={href} className="relative flex items-center" style={{ gap: u(8) }}>
            {i === 0 && <span className="bg-lilac" style={{ width: u(7), height: u(7) }} />}
            <GlitchText text={label.toUpperCase()} />
          </a>
        ))}
      </nav>

      {/* title */}
      <div className="absolute inset-x-0 z-20 text-center" style={{ top: u(290) }}>
        <div className="font-medium" style={{ fontSize: u(45.34), lineHeight: u(39), letterSpacing: u(-1.36) }}>
          Futureproof 2026
        </div>
        <h1 className="font-medium whitespace-nowrap" style={{ fontSize: u(140.5), lineHeight: u(119), letterSpacing: u(-4.21), marginTop: u(14) }}>
          <span className="bg-plum text-lilac" style={{ padding: `${u(5)} ${u(4)}`, marginRight: u(16) }}>Build</span>
          What’s{" "}
          <span className="relative inline-block">
            Next
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/h-ellipse.svg" alt="" className="pointer-events-none absolute max-w-none" style={{ left: `calc(50% + ${u(43)})`, top: "50%", width: u(436), height: u(180), transform: "translate(-50%,-50%)" }} />
          </span>
        </h1>
      </div>

      <p className="absolute z-20 text-center" style={{ left: u(584), top: u(521), width: u(753), fontSize: u(20), lineHeight: u(26) }}>
        48 hours to explore bold ideas, experiment with new possibilities, and turn creative thinking into something real. Work together, build fast,
        and bring your vision to life. Challenge assumptions, push boundaries, and embrace the unexpected.
      </p>

      <a
        href="#register"
        className="btn-dark group absolute z-20 flex items-center font-medium whitespace-nowrap text-white"
        style={{ ...abs(845, 626, 229, 69), borderRadius: u(17.5), padding: `${u(9.4)} ${u(9.4)} ${u(9.4)} ${u(26.9)}`, gap: u(16), fontSize: u(21), justifyContent: "space-between" }}
      >
        Register Now
        <span className="flex items-center justify-center bg-white" style={{ width: u(50), height: u(50), borderRadius: u(13) }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/btn-arrow.svg" alt="" className="transition-transform duration-300 group-hover:translate-x-[15%]" style={{ width: u(20), height: u(19) }} />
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
        <div key={k} className="absolute z-20" style={{ left: u(x as number), top: u(972) }}>
          <div className="overflow-hidden">
            <span className="rise f-crux uppercase text-lilac" style={{ fontSize: u(22), lineHeight: u(16), animationDelay: `${0.35 + i * 0.18}s` }}>
              {k}
            </span>
          </div>
          <div className="overflow-hidden" style={{ marginTop: u(12) }}>
            <span className="rise font-medium whitespace-nowrap text-black" style={{ fontSize: u(20), lineHeight: u(29), animationDelay: `${0.45 + i * 0.18}s` }}>
              {v}
            </span>
          </div>
        </div>
      ))}

      <Badge style={{ ...abs(1618, 771), zIndex: 20 }} />
    </header>
  );
}
