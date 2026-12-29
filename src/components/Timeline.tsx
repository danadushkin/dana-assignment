"use client";
import { useRef } from "react";
import { abs, u, range } from "@/lib/u";
import { useScrollFx, pinProgress } from "@/lib/useScrollFx";
import { Tags } from "./Bits";

// [label, x, y, w, colour] in timeline coordinates (the frame starts at 639, 4763 in Figma).
const BLOCKS: [string, number, number, number, string][] = [
  ["/team", 0, 54, 155, "#d28eff"],
  ["form( )", 155, 54, 193, "#e8c6ff"],
  ["/choose", 77, 109, 232, "#ff978b"],
  ["challenge", 310, 109, 155, "#e2e1d9"],
  ["/imagine", 232, 163, 271, "#fbfbfb"],
  ["//", 271, 218, 77, "#bfffa2"],
  ["/prototype.fast", 348, 218, 271, "#d28eff"],
  ["test", 387, 272, 116, "#ff978b"],
  ["ideas={ }", 503, 272, 232, "#e8c6ff"],
  ["break", 464, 327, 155, "#fbfbfb"],
  ["things", 619, 327, 155, "#e2e1d9"],
  ["+", 542, 381, 77, "#bfffa2"],
  ["change.direction", 619, 381, 271, "#d28eff"],
  ["/build", 658, 436, 193, "#ff978b"],
  ["see", 851, 436, 155, "#fbfbfb"],
  ["//", 735, 490, 77, "#bfffa2"],
  ["try={ }", 813, 490, 232, "#e8c6ff"],
  ["/presentation", 851, 545, 232, "#e2e1d9"],
  ["/pitch.judges", 890, 599, 271, "#bfffa2"],
  ["48:00 ={!}", 1084, 654, 155, "#d28eff"],
];
// [file, label, x, y, colour, text colour, appears after block #]
const CURSORS: [string, string, number, number, string, string, number][] = [
  ["c-designer.svg", "Designer", 534, 183, "#6d2d93", "#f6f5f1", 5],
  ["c-engineer.svg", "Engineer", 961, 204, "#ff978b", "#160923", 7],
  ["c-product.svg", "Product", 402, 507, "#bfffa2", "#160923", 15],
];
const DAY2_AT = 10; // "things": the first block past the day line

export function Timeline() {
  const track = useRef<HTMLElement>(null);
  const blocks = useRef<(HTMLDivElement | null)[]>([]);
  const cursors = useRef<(HTMLDivElement | null)[]>([]);
  const d1 = useRef<HTMLDivElement>(null);
  const d2 = useRef<HTMLDivElement>(null);

  useScrollFx(track, (r, vh) => {
    const p = pinProgress(r, vh);
    // Day 01's blocks drop in one by one, then the scroll holds (Day 02 already showing in grey),
    // then Day 02 turns dark and its blocks follow.
    const first = Math.floor(range(p, 0.04, 0.34) * DAY2_AT + (p > 0.04 ? 1 : 0));
    const second = Math.floor(range(p, 0.6, 0.9) * (BLOCKS.length - DAY2_AT) + (p >= 0.6 ? 1 : 0));
    const shown = Math.min(DAY2_AT, first) + second;
    blocks.current.forEach((b, i) => b?.classList.toggle("on", i < shown));
    cursors.current.forEach((c, i) => c?.classList.toggle("on", shown > CURSORS[i][6]));
    const two = shown > DAY2_AT - 4;
    const twoActive = second > 0;
    d2.current?.classList.toggle("on", two);
    d2.current?.classList.toggle("active", twoActive);
    d1.current?.classList.toggle("dim", twoActive);
  });

  return (
    <section id="timeline" ref={track} className="relative" style={{ height: `calc(${u(923)} + 210vh)` }}>
      <style>{`
        .tl-block{opacity:0;transform:translateY(${u(14)}) scale(.92);transition:opacity .35s ease,transform .5s cubic-bezier(.22,1,.36,1)}
        .tl-block.on{opacity:1;transform:none}
        .tl-day{transition:color .5s ease,opacity .5s ease,transform .6s cubic-bezier(.22,1,.36,1)}
        .tl-day2{opacity:0;transform:translateY(${u(24)});color:#a6a6a6}
        .tl-day2.on{opacity:1;transform:none}
        .tl-day2.active{color:#160923}
        .tl-day1.dim{color:#a6a6a6}
      `}</style>
      <div className="sticky overflow-hidden" style={{ top: `max(0px, calc((100vh - ${u(923)}) / 2))`, height: u(923) }}>
        <Tags a="Schedule" b="</SET_TIMEOUT>" style={abs(43, 71)} />
        <h2 className="font-medium" style={{ ...abs(42, 114), fontSize: u(92), lineHeight: u(87), letterSpacing: u(-2.76) }}>
          48 Hours.
          <br />
          Your Rules.
        </h2>

        <div ref={d1} className="tl-day tl-day1" style={abs(42, 340, 380)}>
          <DayTitle n="01" title="Imagine & Build" />
          <p style={{ fontSize: u(16), lineHeight: u(21), marginTop: u(14), width: u(370) }}>
            Form your team, choose your challenge, and start making. Prototype fast. Test ideas. Break things. Change direction.
          </p>
        </div>
        <div ref={d2} className="tl-day tl-day2" style={abs(42, 522, 380)}>
          <DayTitle n="02" title="Build & Pitch" />
          <p style={{ fontSize: u(16), lineHeight: u(21), marginTop: u(14), width: u(370) }}>
            Turn your idea into something people can see, try, or understand. Then pitch it to the judges. No six-month plan required. Just show us what
            the future could look like.
          </p>
        </div>

        <div className="absolute overflow-hidden" style={{ ...abs(639, 76, 1239, 763), border: `${u(0.96)} solid #e8c6ff` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/tl-grid.svg" alt="" className="absolute inset-0 size-full" />
          {["00:00", "12:00", "24:00", "36:00"].map((t, i) => (
            <span key={t} className="f-crux absolute text-violet" style={{ left: u(11 + i * 309.7), top: u(18), fontSize: u(19.1), lineHeight: u(14) }}>{t}</span>
          ))}
          {["DAY 01", "DAY 02"].map((t, i) => (
            <span key={t} className="f-crux absolute text-violet" style={{ left: u(11 + i * 620), top: u(739), fontSize: u(19.1), lineHeight: u(14) }}>{t}</span>
          ))}
          <span className="absolute inset-y-0 bg-violet" style={{ left: u(618), width: u(2) }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/tl-puzzle.webp" alt="" style={abs(68, 459, 158, 218)} />

          {BLOCKS.map(([label, x, y, w, bg], i) => (
            <div
              key={i}
              ref={(el) => { blocks.current[i] = el; }}
              className="tl-block f-crux absolute flex items-center"
              style={{ ...abs(x, y, w, 54), background: bg, borderRadius: u(26.8), paddingLeft: u(21), fontSize: u(19.1) }}
            >
              {label}
            </div>
          ))}

          {CURSORS.map(([f, label, x, y, bg, fg], i) => (
            <div key={label} ref={(el) => { cursors.current[i] = el; }} className="tl-block absolute" style={abs(x, y)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/img/${f}`} alt="" style={{ width: u(16), height: u(23) }} />
              <span
                className="absolute flex items-center font-medium whitespace-nowrap"
                style={{ left: u(15), top: u(21), height: u(29), padding: `0 ${u(10)}`, borderRadius: u(7.6), background: bg, color: fg, fontSize: u(13.4) }}
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DayTitle({ n, title }: { n: string; title: string }) {
  return (
    <div className="flex items-baseline" style={{ gap: u(8) }}>
      <span className="f-season" style={{ fontSize: u(20) }}>{`{ Day ${n} }`}</span>
      <span className="font-medium" style={{ fontSize: u(30), lineHeight: u(30), letterSpacing: u(-0.6) }}>{title}</span>
    </div>
  );
}
