"use client";
import { useEffect, useRef, useState } from "react";
import { abs, absR, u, f, crux, body, fTrim } from "@/lib/u";
import { Badge } from "./Bits";
import { GlitchText } from "./GlitchText";

// The hero starts empty: these objects only appear behind the cursor as it moves (over the text).
const TRAIL = ["h-cloud.webp", "h-cube.webp", "h-puzzle.webp", "h-key-ctrl.webp", "h-key-lime.webp", "h-folder.webp", "h-curve.webp", "h-magnifier.webp", "h-asterisk.webp", "h-pencil.webp", "h-stars.webp"];

// Crux sits high in its line box: push the menu words down so the space above and below them in the
// sticky box is the same (Dana). Measured: 0.6px at 20px type, 1.75px at 22px (a pixel font, so not linear).
const NAV_NUDGE = `calc(0.5625 * max(20px, ${"calc(22 * var(--f))"}) - 10.625px)`;

// the grid's row height (see --gc in layout): whole rows fill the hero, so there is always a line one row above its bottom
const GC = "var(--gc, calc(24 * var(--u)))";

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
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  const squareRef = useRef<HTMLSpanElement>(null);

  // the menu's cream backing once the page scrolls, and its purple square: it slides to the item
  // of the section on screen (click About and it moves next to ABOUT)
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>("a[data-nav]"));
    const targets = links.map((a) => document.querySelector<HTMLElement>(a.getAttribute("href")!));
    let current = -1;
    const place = (i: number) => {
      const sq = squareRef.current;
      if (!sq || i === current) return;
      current = i;
      const a = links[i];
      // just left of the item's word, on its middle
      const fu = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--f")) || 1;
      sq.style.transform = `translate(${a.offsetLeft - sq.offsetWidth - 10 * fu}px, -50%)`;
      links.forEach((l, k) => l.classList.toggle("is-active", k === i));
    };
    const on = () => {
      nav.classList.toggle("scrolled", window.scrollY > 40);
      // the last section whose top has passed the upper third of the screen
      const line = window.innerHeight * 0.35;
      let idx = 0;
      targets.forEach((t, i) => {
        if (t && t.getBoundingClientRect().top <= line) idx = i;
      });
      // at the very bottom the footer (Register now) wins even if it is short
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) idx = targets.length - 1;
      place(idx);
    };
    const reflow = () => {
      current = -1;
      on();
    };
    on();
    document.fonts?.ready.then(reflow);
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", reflow);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", reflow);
    };
  }, []);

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
    // and none round the Register Now button or the spinning badge, so they stay clear to click
    const pad = 70 * fu;
    const near = (el: Element | null | undefined) => {
      const b = el?.getBoundingClientRect();
      return !!b && e.clientX > b.left - pad && e.clientX < b.right + pad && e.clientY > b.top - pad && e.clientY < b.bottom + pad;
    };
    if (near(ctaRef.current) || near(badgeRef.current)) {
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
    const size = r.width * (0.065 + Math.random() * 0.035) * 0.85; // Dana: 15% smaller
    img.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${size}px;height:auto;pointer-events:none;--r:${(Math.random() * 40 - 20).toFixed(1)}deg;animation:trail 1.1s cubic-bezier(.22,1,.36,1) forwards`;
    box.appendChild(img);
    setTimeout(() => img.remove(), 1150);
  };

  return (
    <header id="top" className="grid-bg relative overflow-hidden" style={{ height: `max(${f(860)}, 100vh)`, backgroundSize: `calc(24 * var(--u)) ${GC}` }} onMouseMove={onMove} onMouseLeave={() => (last.current = null)}>

      <div ref={trailRef} className="pointer-events-none absolute inset-0 z-30" />

      {/* logo */}
      <a data-topbar href="#top" aria-label="Futureproof 2026" style={abs(25, 19, 169, 124)} className="z-20" dangerouslySetInnerHTML={{ __html: logo }} />

      {/* clocks */}
      <div data-topbar className="f-crux crux-bold absolute z-20 flex uppercase" style={{ left: u(265), top: f(30), fontSize: crux(22), lineHeight: f(18), gap: u(85) }}>
        <span>TLV(IS) {tlv}</span>
        <span>NYC(US) {nyc}</span>
      </div>

      {/* menu */}
      {/* the menu stays on screen (sticky); once the page scrolls it gets a cream backing so it reads over any fold */}
      <nav
        ref={navRef}
        className="site-nav f-crux crux-bold fixed z-50 flex items-center uppercase"
        style={{ right: `calc(${u(48)} - ${f(16)})`, top: `calc(${f(30)} - ${f(10)} - ${f(2)})`, padding: `calc(${f(8)} + ${NAV_NUDGE}) ${f(16)} calc(${f(8)} - ${NAV_NUDGE}) ${f(32)}`, borderRadius: f(10), fontSize: crux(22), lineHeight: 1, gap: u(56) /* 22 in the design, never under 20 */ }}
      >
        {/* the purple square: one for the whole menu, slid next to the current section's item.
            the words are nudged inside the box (NAV_NUDGE) so its middle is the middle of the capitals */}
        <span
          ref={squareRef}
          aria-hidden
          className="nav-square absolute left-0 bg-lilac"
          style={{ width: f(6), height: f(6), top: `calc(50% + max(0px, 0.8 * (${NAV_NUDGE} - 1.75px)))` /* follows the words' nudge on screens above 1920, so it stays on their middle (Dana) */, transform: "translate(0, -50%)" }}
        />
        {NAV.map(([label, href]) => (
          <a
            key={label}
            data-nav
            href={href}
            className="relative flex items-center"
            onClick={(e) => {
              const t = document.querySelector<HTMLElement>(href);
              if (!t) return;
              e.preventDefault();
              window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY, behavior: "smooth" });
              history.replaceState(null, "", href);
            }}
          >
            <GlitchText text={label.toUpperCase()} />
          </a>
        ))}
      </nav>

      {/* title */}
      <div className="absolute inset-x-0 z-20 text-center" style={{ top: fTrim(290, "--hc") }}>
        <div className="font-medium" style={{ fontSize: f(45.34), lineHeight: f(39), letterSpacing: f(-1.36) }}>
          Futureproof 2026
        </div>
        <h1 className="font-medium whitespace-nowrap" style={{ fontSize: f(140.5), lineHeight: f(119), letterSpacing: f(-4.21), marginTop: f(18) }}>
          <span className="relative isolate inline-block text-lilac">
            <span aria-hidden className="absolute -z-10 bg-plum" style={{ left: f(-3), top: f(1), width: f(315), height: f(129) }} />
            Build
          </span>{" "}
          What’s{" "}
          <span className="relative inline-block">
            Next
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/h-ellipse.svg" alt="" className="pointer-events-none absolute max-w-none" style={{ left: `calc(50% + ${f(39)})`, top: `calc(50% + ${f(6)})`, width: f(404), height: f(198), transform: "translate(-50%,-50%)" /* Figma 396x190 (Dana widened it 30/12), svg padded by 4 so the stroke is not cut */ }} />
          </span>
        </h1>
      </div>

      {/* paragraph + button in one column: the paragraph is 20px / 30px on every screen (Dana),
          so the button follows it instead of sitting at a fixed height */}
      <div className="absolute z-20 flex flex-col items-center" style={{ left: "50%", top: fTrim(521, "--hc"), transform: "translateX(-50%)" }}>
        <p className="text-center" style={{ width: `max(746px, ${f(746)})`, fontSize: `max(20px, ${f(20)})`, lineHeight: 1.5 }}>
          48 hours to explore bold ideas, experiment with new possibilities, and turn creative thinking into something real. Work together, build fast,
          and bring your vision to life. Challenge assumptions, push boundaries, and embrace the unexpected.
        </p>

        <a
          ref={ctaRef}
          href="#register"
          className="btn-dark group flex items-center font-medium whitespace-nowrap text-white"
          style={{ width: f(229), height: f(69), marginTop: f(27), borderRadius: f(17.5), padding: `${f(9.4)} ${f(9.4)} ${f(9.4)} ${f(26.9)}`, gap: f(16), fontSize: f(21), justifyContent: "space-between" }}
        >
          Register Now
          <span className="flex items-center justify-center bg-white" style={{ width: f(50), height: f(50), borderRadius: f(13) }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/btn-arrow.svg" alt="" style={{ width: f(20), height: f(19) }} />
          </span>
        </a>
      </div>

      {/* bottom row: lines rise one after another. Anchored to the hero's bottom on the grid (Dana 30/12, her screenshot):
          the logo and the values end 3px above the line one row up, the labels 2px above the line two rows higher */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/img/cyera.svg" alt="Cyera" className="fade-up z-20" style={{ ...abs(25, 1002, 119, 28), top: `calc(100% - ${GC} - ${f(30)})`, animationDelay: "0.2s" }} />
      {[
        ["What", "Futureproof Hackathon", 267],
        ["When", "December 21–22, 2026", 601],
        ["Where", "Cyera NYC Office", 987],
      ].map(([k, v, x], i) => (
        <div key={k} className="absolute z-20" style={{ left: u(x as number), top: `calc(100% - 3 * ${GC} - ${f(12)})` }}>
          <div className="overflow-hidden">
            <span className="rise f-crux crux-bold uppercase text-lilac" style={{ fontSize: crux(22), lineHeight: f(16), animationDelay: `${0.35 + i * 0.18}s` }}>
              {k}
            </span>
          </div>
          <div className="overflow-hidden" style={{ marginTop: `calc(2 * ${GC} - ${f(30)})` }}>
            <span className="rise font-medium whitespace-nowrap text-black" style={{ fontSize: body(20), lineHeight: 1.45, animationDelay: `${0.45 + i * 0.18}s` }}>
              {v}
            </span>
          </div>
        </div>
      ))}

      <div ref={badgeRef} className="absolute" style={{ ...absR(1618, 771, 260), top: `calc(100% - ${f(42 + 260)})` /* 42 from the right and the bottom on every screen (Dana 30/12) */, zIndex: 20 }}>
        <Badge />
      </div>
    </header>
  );
}
