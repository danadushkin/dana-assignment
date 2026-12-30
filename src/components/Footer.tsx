"use client";
import { useEffect, useRef } from "react";
import { abs, absR, u, f, crux, body, fTrim } from "@/lib/u";
import { Badge, Selected } from "./Bits";

const CODE =
  'import { idea } from "./anywhere" const team = await find(people) const hours = 48 while (hours > 0) { explore(idea) prototype({ fast: true }) test(idea) if (broken) changeDirection() } // the roadmap can wait roadmap.pause({ days: 2 }) export const next = build(idea) pitch(next).to(judges) type Future = { problem?: string possibility?: string alwaysWantedToTry: true } ';
const NOISE = "!<>-_\\/[]{}=+*^?#%&$@01";
const esc = (c: string) => (c === "<" ? "&lt;" : c === ">" ? "&gt;" : c === "&" ? "&amp;" : c);
const RADIUS = 175.5; // design px: a 351px circle round the cursor (Dana: 10% smaller than 390)

// The code behind the closing words only glitches where the mouse is.
function Code() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let lines: string[] = [];
    let rows: HTMLDivElement[] = [];
    let cw = 12;
    let lh = 30;
    const build = () => {
      const unit = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--f")) || 1;
      const probe = document.createElement("span");
      probe.textContent = "0".repeat(100);
      probe.style.visibility = "hidden";
      el.appendChild(probe);
      cw = probe.getBoundingClientRect().width / 100;
      probe.remove();
      lh = 30 * unit;
      const cols = Math.floor(el.clientWidth / cw);
      const count = Math.ceil(el.clientHeight / lh) + 1;
      const words = CODE.repeat(14).split(" ");
      lines = [];
      let cur = "";
      for (const w of words) {
        if ((cur + " " + w).trim().length > cols) {
          lines.push(cur);
          cur = w;
          if (lines.length >= count) break;
        } else cur = cur ? cur + " " + w : w;
      }
      el.replaceChildren(
        ...lines.map((l) => {
          const d = document.createElement("div");
          d.textContent = l;
          return d;
        }),
      );
      rows = Array.from(el.children) as HTMLDivElement[];
    };
    build();
    document.fonts?.ready.then(build);

    let mouse: { x: number; y: number } | null = null;
    let lastMove = 0;
    let raf = 0;
    const dirty = new Set<number>();
    const frame = () => {
      raf = 0;
      const now = performance.now();
      const active = mouse && now - lastMove < 350;
      // put back what is no longer under the cursor
      dirty.forEach((i) => {
        rows[i].textContent = lines[i];
      });
      dirty.clear();
      if (active && mouse) {
        const R = RADIUS * (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--f")) || 1);
        const r0 = Math.max(0, Math.floor((mouse.y - R) / lh));
        const r1 = Math.min(lines.length - 1, Math.floor((mouse.y + R) / lh));
        for (let i = r0; i <= r1; i++) {
          const line = lines[i];
          const cy = i * lh + lh / 2;
          let html = "";
          let changed = false;
          for (let c = 0; c < line.length; c++) {
            const cx = c * cw + cw / 2;
            const ch = line[c];
            if (ch !== " " && Math.hypot(cx - mouse.x, cy - mouse.y) < R && Math.random() < 0.55) {
              // the glitched characters come out lighter, close to white (Dana)
              html += `<span style="color:rgba(255,255,255,.85)">${esc(NOISE[(Math.random() * NOISE.length) | 0])}</span>`;
              changed = true;
            } else html += esc(ch);
          }
          if (changed) {
            rows[i].innerHTML = html;
            dirty.add(i);
          }
        }
        raf = requestAnimationFrame(() => setTimeout(frame, 40));
      }
    };
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
      lastMove = performance.now();
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const host = el.parentElement!;
    host.addEventListener("mousemove", onMove);
    const onResize = () => build();
    window.addEventListener("resize", onResize);
    return () => {
      host.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={box}
      aria-hidden
      className="f-code absolute overflow-hidden whitespace-pre select-none"
      style={{ position: "absolute", left: u(40), top: f(36) /* 25px lower, a little more white space at the start (Dana 30/12) */, width: u(1840), height: fTrim(867, "--ft"), fontSize: `max(12px, ${f(20)})`, lineHeight: 1.5, color: "rgba(120,119,113,.19)" }}
    />
  );
}

export function Footer({ logo }: { logo: string }) {
  const big = { fontSize: f(226.26), lineHeight: f(214.9), letterSpacing: f(-6.79) }; // Dana made it smaller (was 266.5)
  return (
    <footer id="register" className="relative overflow-hidden bg-cream" style={{ height: fTrim(1080, "--ft") }}>
      {/* the whole fold fits the screen: the bottom part (badge, rule, logo, details) moves up by --ft */}
      <Code />
      <div className="pointer-events-none absolute font-medium whitespace-nowrap" style={{ ...abs(22, 52), ...big }}>Ready to</div>
      <div className="pointer-events-none absolute font-medium whitespace-nowrap" style={{ ...abs(22, 263), ...big }}>Build What’s</div>
      <div className="f-season pointer-events-none absolute whitespace-nowrap text-violet" style={{ ...abs(279, 459), ...big }}>
        <Selected pad={[-3.4, 18.7, 5.1, 18.7]} handle={20} stroke={3.4}>
          {/* a little air between the x and the t so they don’t touch */}
          Nex<span style={{ marginLeft: f(10) }}>t</span>?
        </Selected>
      </div>
      <Badge style={{ ...absR(1622, 644, 260), top: fTrim(644, "--ft"), zIndex: 2 }} />

      <span className="absolute bg-violet" style={{ position: "absolute", left: u(42), top: fTrim(945, "--ft"), width: u(1836), height: f(1) }} />
      <a href="#top" aria-label="Back to top" style={{ ...abs(42, 960, 138, 101), top: fTrim(960, "--ft") }} dangerouslySetInnerHTML={{ __html: logo }} />
      {[
        ["What", "Futureproof 2026", 960],
        ["When", "December 21–22, 2026", 1314],
        ["Where", "Cyera NYC Office", 1720],
      ].map(([k, v, x]) => (
        <div key={k as string} className="absolute" style={{ ...(k === "Where" ? { right: u(42) } : { left: u(x as number) }), top: fTrim(984, "--ft") }}>
          <div className="f-crux uppercase text-lilac" style={{ fontSize: crux(22), lineHeight: f(16) }}>{k}</div>
          <div className="font-medium whitespace-nowrap text-black" style={{ fontSize: body(20), lineHeight: 1.45, marginTop: f(12) }}>{v}</div>
        </div>
      ))}
    </footer>
  );
}
