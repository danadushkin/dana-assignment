"use client";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { abs, u, f, body, bodyW, RUN } from "@/lib/u";
import { useScrollFx } from "@/lib/useScrollFx";
import { SmallButton, Tags } from "./Bits";

let top = 10;

// Something you can pick up and move around inside the window frame.
function Drag({
  style,
  children,
  label,
}: {
  style: CSSProperties;
  children: ReactNode;
  label?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const onDown = (e: React.PointerEvent) => {
    const el = ref.current;
    const box = el?.parentElement;
    if (!el || !box) return;
    e.preventDefault();
    el.setPointerCapture(e.pointerId);
    const b = box.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const p0 = { ...pos.current };
    // keep the item inside the window
    const lim = {
      x0: p0.x - (r.left - b.left),
      x1: p0.x + (b.right - r.right),
      y0: p0.y - (r.top - b.top),
      y1: p0.y + (b.bottom - r.bottom),
    };
    const sx = e.clientX;
    const sy = e.clientY;
    el.style.zIndex = String(++top);
    el.style.cursor = "grabbing";
    el.style.scale = "1.04";
    const move = (ev: PointerEvent) => {
      const x = Math.min(lim.x1, Math.max(lim.x0, p0.x + ev.clientX - sx));
      const y = Math.min(lim.y1, Math.max(lim.y0, p0.y + ev.clientY - sy));
      pos.current = { x, y };
      el.style.translate = `${x}px ${y}px`;
    };
    const up = () => {
      el.style.cursor = "";
      el.style.scale = "1";
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
  };
  return (
    <div
      ref={ref}
      onPointerDown={onDown}
      aria-label={label}
      className="cursor-grab touch-none select-none transition-[scale] duration-200"
      style={style}
    >
      {children}
    </div>
  );
}

const Img = ({ f: file, w, h }: { f: string; w: number; h: number }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src={`/img/${file}`}
    alt=""
    draggable={false}
    className="block"
    style={{ width: f(w), height: f(h) }}
  />
);

const caption = (a: string, b: string, w: number) => (
  // one line under the picture, name on the left and colour code on the right, at the design's
  // largest size that still fits on one line within the picture width (Dana 30/12)
  <div
    className="f-crux flex justify-between whitespace-nowrap uppercase text-stone"
    style={{ width: f(w), fontSize: f(14), lineHeight: 1, marginTop: f(4) }}
  >
    <span>{a}</span>
    <span>{b}</span>
  </div>
);

const FEATURES: [string, string, string][] = [
  [
    "i-0.svg",
    "AI experiments",
    "Explore AI-powered ideas, experiment with different tools, test creative possibilities.",
  ],
  [
    "i-1.svg",
    "New product concepts",
    "Turn early ideas into something real, test fresh directions, show what could come next.",
  ],
  [
    "i-3.svg",
    "Smarter internal tools",
    "Build smarter tools for daily work, automate the small tasks, save your team real time.",
  ],
  [
    "i-4.svg",
    "Better workflows",
    "Rethink how work gets done, remove the friction, connect people and tools more easily.",
  ],
  [
    "i-5.svg",
    "Unexpected ideas",
    "Bring something completely unexpected, follow your curiosity, see where it takes you.",
  ],
  [
    "i-6.svg",
    "Beyond what exists",
    "Look past today’s limits, imagine what is missing, build something entirely new.",
  ],
];

export function About({ ellipse }: { ellipse: string }) {
  // the six project kinds come in one after another (icon + text together) when the row scrolls in
  const grid = useRef<HTMLDivElement>(null);
  // the six project kinds come in one after another as the grid scrolls up into view, and go
  // again (in reverse) when you scroll back (Dana: driven by the scroll, not a timed animation)
  useScrollFx(grid, (r, vh) => {
    const items = grid.current?.querySelectorAll(".feat-item");
    if (!items) return;
    // starts only once the whole grid (all six boxes) is on screen, then one after another
    const q = (vh - r.bottom) / (vh * 0.4);
    items.forEach((it, i) => it.classList.toggle("on", q > 0.02 + i * 0.15));
  });
  // window-relative coordinates: the frame sits at (0, 3515) in Figma
  const at = (x: number, y: number): CSSProperties => ({
    position: "absolute",
    left: u(x),
    top: f(y - 3515),
  });
  return (
    <section
      id="about"
      className="relative"
      style={{ height: f(1172), borderTop: "1px solid #e8c6ff" }}
    >
      {/* the playground */}
      <div
        className="grid-bg-lilac absolute overflow-hidden"
        style={{
          left: 0,
          top: 0,
          width: u(1280),
          // every line in this fold is 1px (Dana). The grid's last column line sits under the right
          // border and its last row line under the features' top rule, so neither doubles up.
          height: `calc(${f(845)} + 1px)`,
          borderRight: "1px solid #e8c6ff",
          backgroundOrigin: "border-box",
        }}
      >
        <Drag style={at(228, 3808)}>
          <Img f="b-arrow-left.svg" w={81} h={172} />
        </Drag>
        <Drag style={at(806, 3639)}>
          <Img f="b-arrow-right.svg" w={118} h={122} />
        </Drag>
        <Drag style={at(284, 3617)}>
          <Img f="b-code1.webp" w={159} h={77} />
        </Drag>
        <Drag style={at(936, 4029)}>
          <Img f="b-code2.webp" w={119} h={88} />
        </Drag>
        <Drag style={at(501, 3668)}>
          <Img f="b-img1.webp" w={121} h={121} />
          {caption("<module 01/>", "#14379C", 121)}
        </Drag>
        <Drag style={at(743, 3716)}>
          <Img f="b-img2.webp" w={121} h={121} />
          {caption("<module 02/>", "#8F48D1", 121)}
        </Drag>
        <Drag style={at(767, 4031)}>
          <Img f="b-img3.webp" w={121} h={169} />
          {caption("<module 03/>", "#116B69", 121)}
        </Drag>
        <Drag style={at(525, 4103)}>
          <Img f="b-img4.webp" w={121} h={121} />
          {caption("<module 04/>", "#466ACB", 121)}
        </Drag>
        <Drag style={at(678, 3590)}>
          <Img f="b-folder1.webp" w={102} h={97} />
        </Drag>
        <Drag style={at(334, 3968)}>
          <Img f="b-folder2.webp" w={99} h={95} />
        </Drag>
        <Drag style={at(823, 3761)}>
          <Img f="b-magnifier.webp" w={74} h={89} />
        </Drag>
        <Drag style={at(426, 3854)} label="Connected Pieces">
          <div
            className="relative text-center font-medium whitespace-nowrap"
            style={{
              width: f(364),
              fontSize: f(76.5),
              lineHeight: f(77),
              letterSpacing: f(-3.06),
              color: "#797979",
            }}
          >
            Connected
            <br />
            <span className="relative inline-block">
              Pieces
              <span
                className="pointer-events-none absolute"
                style={{
                  left: "50%",
                  top: "50%",
                  width: f(301),
                  height: f(125),
                  transform: "translate(-50%,-50%)",
                }}
                dangerouslySetInnerHTML={{ __html: ellipse }}
              />
            </span>
          </div>
        </Drag>
        <Drag style={at(299, 3740)}>
          <Img f="b-note2.webp" w={124} h={78} />
        </Drag>
        <Drag style={at(879, 3838)}>
          <Img f="b-note1.webp" w={225} h={162} />
        </Drag>
        {/* drawn after the notes so the hand sits on top of "Move the pieces" (Dana), nudging towards it */}
        <Drag style={at(336, 3808)}>
          <div className="hand-point">
            <Img f="b-hand.webp" w={50} h={58} />
          </div>
        </Drag>
      </div>

      {/* about copy */}
      <Tags a="About" b="</Future_proof>" style={abs(1337, 162)} />
      <h2
        className="font-medium"
        style={{
          ...abs(1336, 197),
          fontSize: f(72),
          lineHeight: f(70),
          letterSpacing: f(-2.16),
        }}
      >
        What It’s
        <br />
        About
      </h2>
      {/* copy + button in one column, so the button always clears the text (body text has a 16px floor) */}
      <div className="about-col" style={{ ...abs(1336, 355), width: bodyW(433) }} /* 35px of air (ink to ink) under the heading and above the button (Dana 30/12) */>
        {/* above 1920 the column widens while the text stays 16px, and "try." was left alone on its line (2560, 3440):
            there the browser balances the last lines, and "wanted to try." never splits. Up to 1920 the breaks are unchanged (Dana 30/12) */}
        <p className="about-copy" style={RUN}>
          Futureproof is Cyera’s annual hackathon — a chance to step outside the
          day-to-day, explore new ideas, experiment, and build. Think AI
          experiments, new product concepts, smarter internal tools, better
          workflows — or something completely unexpected. Bring a problem, a
          possibility, or something you’ve always wanted to try.
        </p>
        <SmallButton style={{ marginTop: f(30), marginLeft: f(1) }} />
      </div>

      {/* six kinds of projects */}
      <div
        ref={grid}
        className="feat absolute inset-x-0 grid grid-cols-3"
        style={{ top: f(845), borderTop: "1px solid #e8c6ff" }}
      >
        {FEATURES.map(([icon, title, desc]) => (
          <div
            key={title}
            className="flex items-start"
            style={{
              height: f(163.5),
              padding: `${f(46)} 0 0 ${u(56)}`,
              gap: f(28),
              borderRight: "1px solid #e8c6ff",
              borderBottom: "1px solid #e8c6ff",
            }}
          >
            <div className="feat-item flex items-start" style={{ gap: f(28) }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/img/${icon}`}
                alt=""
                style={{ width: f(67), height: f(67) }}
              />
              <div style={{ width: bodyW(353) }}>
                <div
                  className="font-medium"
                  style={{
                    fontSize: body(16),
                    lineHeight: 0.875,
                    letterSpacing: f(-0.4),
                  }}
                >
                  {title}
                </div>
                <div style={{ ...RUN, marginTop: f(7) }}>
                  {desc}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {[
        [633, 839],
        [1273, 839],
        [633, 1165],
        [1272, 1165],
      ].map(([x, y]) => (
        <span
          key={`${x}-${y}`}
          className="absolute bg-cream"
          style={{ ...abs(x, y, 13, 13), border: "1px solid #e8c6ff" }}
        />
      ))}
    </section>
  );
}
