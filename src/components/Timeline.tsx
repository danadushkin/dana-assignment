"use client";
import { useRef } from "react";
import { abs, u, range, f, crux, bodyW, RUN } from "@/lib/u";
import type { CSSProperties } from "react";

// The timeline frame is one picture: it scales as a whole with the layout (only its type keeps design size).
const box = (x: number, y: number, w?: number, h?: number): CSSProperties => ({ position: "absolute", left: u(x), top: u(y), ...(w != null && { width: u(w) }), ...(h != null && { height: u(h) }) });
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
  ["c-designer.svg", "Designer", 499, 88, "#6d2d93", "#f6f5f1", 5],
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
    const two = shown > DAY2_AT - 7;
    const twoActive = second > 0;
    d2.current?.classList.toggle("on", two);
    d2.current?.classList.toggle("active", twoActive);
  });

  return (
    <section id="timeline" ref={track} className="relative" style={{ height: `calc(${f(946)} + 210vh)` }}>
      <style>{`
        .tl-block{opacity:0;transform:translateY(${f(14)}) scale(.92);transition:opacity .35s ease,transform .5s cubic-bezier(.22,1,.36,1)}
        .tl-block.on{opacity:1;transform:none}
        .tl-day{transition:color .5s ease,opacity .5s ease,transform .6s cubic-bezier(.22,1,.36,1)}
        .tl-day2{opacity:0;transform:translateY(${f(24)});color:#a6a6a6}
        .tl-day2.on{opacity:1;transform:none}
        .tl-day2.active{color:#160923}
        .tl-day1.dim{color:#a6a6a6}
        .tl-days{--dg:28px}
        @media (max-width:1600px){.tl-days{--dg:41px}}
        @media (min-width:1921px){.tl-days{--dg:calc(41 * var(--f))}.tl-days .tl-day1{min-height:0!important}}
      `}</style>
      <div className="sticky overflow-hidden" style={{ top: `max(0px, calc((100vh - ${f(946)}) / 2))`, height: f(946) }}>
        {/* headings are 72/70 everywhere, with the tags 12px above them */}
        <Tags a="Schedule" b="</SET_TIMEOUT>" style={abs(43, 113)} />
        <h2 className="font-medium" style={{ ...abs(42, 148), fontSize: f(72), lineHeight: f(70), letterSpacing: f(-2.16) }}>
          48 Hours.
          <br />
          Your Rules.
        </h2>

        {/* Day 02 starts at its design spot (496), or --dg under Day 01 if that is lower (41px, the design gap, below 1600 wide; 28px up to 1920; above 1920 always the design gap 41, scaled, so the space stays even): on 14"
            screens the 16px text runs longer and the two days crowded together (Dana; 16" and up unchanged) */}
        <div className="tl-days absolute flex flex-col" style={abs(42, 331, 380) /* 6px closer to the heading (Dana 30/12) */}>
          <div ref={d1} className="tl-day tl-day1" style={{ minHeight: `calc(${f(159)} - var(--dg))` }}>
            <DayTitle n="01" title="Imagine & Build" />
            <p style={{ ...RUN, marginTop: f(14), width: bodyW(335) }}>
              Form your team, choose your challenge, and start making. Prototype fast. Test ideas. Break things. Change direction.
            </p>
          </div>
          <div ref={d2} className="tl-day tl-day2" style={{ marginTop: "var(--dg)" }}>
            <DayTitle n="02" title="Build & Pitch" />
            <p style={{ ...RUN, marginTop: f(14), width: bodyW(341) }}>
              Turn your idea into something people can see, try, or understand. Then pitch it to the judges. No six-month plan required. Just show us what
              the future could look like.
            </p>
          </div>
        </div>
        <div className="absolute overflow-hidden" style={{ ...box(639, 0, 1239, 763), top: f(88), border: `${u(0.96)} solid #e8c6ff` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/tl-grid.svg" alt="" className="absolute inset-0 size-full" />
          {["00:00", "12:00", "24:00", "36:00"].map((t, i) => (
            <span key={t} className="f-crux absolute text-violet" style={{ left: u(11 + i * 309.7), top: u(18), fontSize: crux(19.1), lineHeight: f(14) }}>{t}</span>
          ))}
          {["DAY 01", "DAY 02"].map((t, i) => (
            <span key={t} className="f-crux absolute text-violet" style={{ left: u(11 + i * 620), top: u(739), fontSize: crux(19.1), lineHeight: f(14) }}>{t}</span>
          ))}
          <span className="absolute inset-y-0 bg-violet" style={{ left: u(618), width: u(2) }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/tl-puzzle.webp" alt="" style={box(68, 459, 158, 218)} />

          {BLOCKS.map(([label, x, y, w, bg], i) => (
            <div
              key={i}
              ref={(el) => { blocks.current[i] = el; }}
              className="tl-block f-crux absolute flex items-center"
              style={{ ...box(x, y, w, 54), background: bg, borderRadius: u(26.8), paddingLeft: u(21), fontSize: crux(19.1) }}
            >
              {label}
            </div>
          ))}

          {CURSORS.map(([file, label, x, y, bg, fg], i) => (
            <div key={label} ref={(el) => { cursors.current[i] = el; }} className="tl-block absolute" style={box(x, y)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/img/${file}`} alt="" style={{ width: u(17.45), height: u(24.5), marginLeft: u(-0.73), marginTop: u(-0.75), maxWidth: "none" }} /* svg padded so the outline is not cut (Dana) */ />
              <span
                className="absolute flex items-center font-medium whitespace-nowrap"
                style={{ left: u(15), top: u(21), height: u(29), padding: `0 ${u(10)}`, borderRadius: u(7.6), background: bg, color: fg, fontSize: f(13.4) }}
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
    <div className="flex items-baseline" style={{ gap: f(8) }}>
      <span className="f-season" style={{ fontSize: f(20), letterSpacing: f(-0.4) }}>{`{ Day ${n} }`}</span>
      <span className="font-medium" style={{ fontSize: f(28), lineHeight: f(28), letterSpacing: f(-0.56) }}>{title}</span>
    </div>
  );
}
