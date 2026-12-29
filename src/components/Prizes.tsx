"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { abs, u, range, ease, clamp } from "@/lib/u";
import { useScrollFx } from "@/lib/useScrollFx";
import { Tags } from "./Bits";

type Card = {
  rank: number; // the order they come up in: 1st place first
  n: string;
  x: number;
  y: number;
  title: ReactNode;
  bodyTop: number;
  body: ReactNode;
  deco: [string, number, number, number, number];
};

const mark = (text: string) => (
  <span className="bg-lime" style={{ padding: `0 ${u(2)}`, margin: `0 ${u(-2)}` }}>{text}</span>
);

const CARDS: Card[] = [
  {
    rank: 1, n: "2.", x: 264, y: 548, title: "MacBook Pro", bodyTop: 179,
    body: <>A {mark("shiny new laptop")} for your next big idea. It’s fast, it’s gorgeous, and it won’t judge you for those 84 open tabs.</>,
    deco: ["p-wand.webp", 235, -59, 114, 150],
  },
  {
    rank: 0, n: "1.", x: 744, y: 428, title: <>All-expenses-paid trip<br />to San Francisco</>, bodyTop: 220,
    body: <>Pack light, dream big. Flights, hotel, food: {mark("All trip on us.")} You just bring comfy shoes, a hoodie for the fog, and your best Golden Gate selfie face.</>,
    deco: ["p-cloud.webp", 206, -83, 190, 149],
  },
  {
    rank: 2, n: "3.", x: 1224, y: 572, title: "AirPods Max", bodyTop: 182,
    body: <>{mark("The best headphones")} around. Very good at making the world go quiet. Perfect for deep focus, dramatic walks, with no distractions.</>,
    deco: ["p-brick.webp", 256, -63, 123, 142],
  },
];

// Hand-drawn line that draws itself as t goes 0 -> 1.
function Line({ svg, style, refFn }: { svg: string; style: React.CSSProperties; refFn: (el: HTMLSpanElement | null) => void }) {
  return <span ref={refFn} className="pointer-events-none absolute [&>svg]:size-full" style={style} dangerouslySetInnerHTML={{ __html: svg }} />;
}

export function Prizes({ loop, circle, arc }: { loop: string; circle: string; arc: string }) {
  const sec = useRef<HTMLElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const lines = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    lines.current.forEach((l) => {
      l?.querySelectorAll("path").forEach((p) => {
        p.setAttribute("pathLength", "1");
        p.style.strokeDasharray = "1";
        p.style.strokeDashoffset = "1";
      });
    });
  }, []);

  useScrollFx(sec, (r, vh) => {
    const q = clamp((vh - r.top) / r.height);
    cards.current.forEach((c, i) => {
      if (!c) return;
      const t = ease(range(q, 0.32 + 0.12 * CARDS[i].rank, 0.58 + 0.12 * CARDS[i].rank));
      c.style.transform = `translateY(${(1 - t) * 45}vh)`;
      c.style.opacity = String(clamp(t * 1.6));
    });
    // circle round "1.", then the loop on the left, then the arc on the right
    const spans: [number, number][] = [[0.58, 0.78], [0.46, 0.64], [0.7, 0.92]];
    lines.current.forEach((l, i) => {
      const t = range(q, spans[i][0], spans[i][1]);
      l?.querySelectorAll("path").forEach((p) => (p.style.strokeDashoffset = String(1 - t)));
    });
  });

  const at = (y: number) => y; // fold-relative already
  return (
    <section id="prizes" ref={sec} className="grid-bg relative overflow-hidden" style={{ height: u(1148) }}>
      <Tags a="Prizes" b="</Output:Rewards>" style={{ position: "absolute", left: "50%", top: u(92), transform: "translateX(-50%)" }} />
      <h2 className="absolute inset-x-0 text-center" style={{ top: u(126), fontSize: u(92), lineHeight: u(83), color: "#0e0e0e" }}>
        <span className="f-season block" style={{ letterSpacing: u(-1.84) }}>Check Out</span>
        <span className="block font-medium" style={{ letterSpacing: u(-1.84) }}>Our Special Prizes</span>
      </h2>

      <Line svg={loop} refFn={(el) => { lines.current[1] = el; }} style={abs(403, at(371), 178, 95)} />
      <Line svg={arc} refFn={(el) => { lines.current[2] = el; }} style={abs(1193, at(323), 183, 228)} />

      {CARDS.map((c, i) => (
        <div
          key={c.n}
          ref={(el) => { cards.current[i] = el; }}
          className="absolute border-ink bg-paper will-change-transform"
          style={{ ...abs(c.x, c.y, 433, 433), borderWidth: u(1.27), borderStyle: "solid" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/img/${c.deco[0]}`} alt="" className="pointer-events-none" style={abs(c.deco[1], c.deco[2], c.deco[3], c.deco[4])} />
          {c.rank === 0 && <Line svg={circle} refFn={(el) => { lines.current[0] = el; }} style={abs(-24, -23, 127, 146)} />}
          <div className="f-season absolute" style={{ left: u(30), top: u(30), fontSize: u(71.1), lineHeight: u(71), letterSpacing: u(-0.71) }}>{c.n}</div>
          <div className="absolute font-medium" style={{ left: u(30), top: u(128), fontSize: u(30), lineHeight: u(30), letterSpacing: u(-0.6) }}>{c.title}</div>
          <p className="absolute" style={{ left: u(30), top: u(c.bodyTop), width: u(c.rank === 0 ? 366 : 345), fontSize: u(20), lineHeight: u(26) }}>{c.body}</p>
        </div>
      ))}
    </section>
  );
}
