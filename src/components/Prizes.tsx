"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { absC, range, ease, clamp, f, bodyW, RUN } from "@/lib/u";

// Inside a card everything keeps its design pixels.
const fb = (x: number, y: number, w: number, h: number): React.CSSProperties => ({ position: "absolute", left: f(x), top: f(y), width: f(w), height: f(h) });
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
  <span className="bg-lime" style={{ padding: `0 ${f(2)}`, margin: `0 ${f(-2)}` }}>{text}</span>
);

const CARDS: Card[] = [
  {
    rank: 1, n: "2.", x: 264, y: 548, title: "MacBook Pro", bodyTop: 179,
    body: <>A {mark("shiny new laptop")} for your next big idea. It’s fast, it’s gorgeous, and it won’t judge you for those 84 open tabs. The perfect upgrade to take your creativity to the next level.</>,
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
      const t = ease(range(q, 0.42 + 0.1 * CARDS[i].rank, 0.64 + 0.1 * CARDS[i].rank));
      c.style.transform = `translateY(${(1 - t) * 45}vh)`;
      c.style.opacity = String(clamp(t * 1.6));
    });
    // circle round "1.", then the loop on the left, then the arc on the right
    const spans: [number, number][] = [[0.66, 0.84], [0.56, 0.72], [0.76, 0.95]];
    lines.current.forEach((l, i) => {
      const t = range(q, spans[i][0], spans[i][1]);
      l?.querySelectorAll("path").forEach((p) => (p.style.strokeDashoffset = String(1 - t)));
    });
  });

  const at = (y: number) => y; // fold-relative already
  return (
    <section id="prizes" ref={sec} className="grid-bg relative overflow-hidden" style={{ height: f(1153) }}>
      <Tags a="Prizes" b="</Output:Rewards>" style={{ position: "absolute", left: "50%", top: f(91), transform: "translateX(-50%)" }} />
      <h2 className="absolute inset-x-0 text-center" style={{ top: f(126), fontSize: f(72), lineHeight: f(70), color: "#0e0e0e" }}>
        <span className="f-season block" style={{ letterSpacing: f(-1.44) }}>Check Out</span>
        <span className="block font-medium" style={{ letterSpacing: f(-1.44) }}>Our Special Prizes</span>
      </h2>

      <Line svg={loop} refFn={(el) => { lines.current[1] = el; }} style={absC(403, at(371), 178, 95)} />
      <Line svg={arc} refFn={(el) => { lines.current[2] = el; }} style={absC(1193, at(323), 183, 228)} />

      {CARDS.map((c, i) => (
        <div
          key={c.n}
          ref={(el) => { cards.current[i] = el; }}
          className="absolute border-ink bg-paper will-change-transform"
          style={{ ...absC(c.x, c.y, 433, 433), borderWidth: f(1.27), borderStyle: "solid" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/img/${c.deco[0]}`} alt="" className="pointer-events-none" style={fb(c.deco[1], c.deco[2], c.deco[3], c.deco[4])} />
          {c.rank === 0 && <Line svg={circle} refFn={(el) => { lines.current[0] = el; }} style={fb(-24, -23, 127, 146)} />}
          <div className="f-season absolute" style={{ left: f(30), top: f(30), fontSize: f(71.1), lineHeight: f(71), letterSpacing: f(-0.71) }}>{c.n}</div>
          <div className="absolute font-medium" style={{ left: f(30), top: f(128), fontSize: f(30), lineHeight: f(30), letterSpacing: f(-0.6) }}>{c.title}</div>
          <p className="absolute" style={{ left: f(30), top: f(c.bodyTop), width: bodyW([294, 333, 283][c.rank]), ...RUN }}>{c.body}</p>
        </div>
      ))}
    </section>
  );
}
