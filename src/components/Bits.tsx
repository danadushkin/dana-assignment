import type { CSSProperties, ReactNode } from "react";
import { f, crux, body } from "@/lib/u";

// Green "Register Now" disc whose ring of text turns all the time.
export function Badge({ style }: { style?: CSSProperties }) {
  const ring = "Bring an idea • Make it real • Bring an idea • Make it real • Bring an idea • Make it real • ";
  return (
    <a href="#register" aria-label="Register now" className="group block rounded-full" style={{ width: f(260), height: f(260), ...style }}>
      <div className="relative size-full rounded-full bg-lime transition-colors duration-300 group-hover:bg-plum">
        <svg viewBox="0 0 260 260" className="spin-slow absolute inset-0 size-full" aria-hidden>
          <defs>
            <path id="badge-ring" d="M130,130 m-101,0 a101,101 0 1,1 202,0 a101,101 0 1,1 -202,0" />
          </defs>
          <text className="f-season fill-ink transition-colors duration-300 group-hover:fill-white" fontSize="15.6" letterSpacing="1.9">
            <textPath href="#badge-ring" textLength="630" lengthAdjust="spacing">{ring}</textPath>
          </text>
        </svg>
        <div
          className="f-haffer absolute inset-0 flex items-center justify-center text-center font-medium transition-colors duration-300 group-hover:text-white"
          style={{ fontSize: f(36.1), lineHeight: f(36), letterSpacing: f(-1.08) }}
        >
          Register
          <br />
          Now
        </div>
      </div>
    </a>
  );
}

// The purple + lime pill pair above section headings.
export function Tags({ a, b, style, size = 20 }: { a: string; b: string; style?: CSSProperties; size?: number }) {
  const pill: CSSProperties = { height: `max(23px, ${f(23)})`, padding: `0 ${f(9)}`, borderRadius: f(6), fontSize: crux(size), lineHeight: 1 };
  return (
    <div className="f-crux flex uppercase" style={{ gap: f(4), ...style }}>
      <span className="flex items-center bg-violet text-cream" style={pill}>{a}</span>
      <span className="flex items-center bg-lime text-ink" style={pill}>{b}</span>
    </div>
  );
}

// Small dark "Register Now" button (About, FAQ).
export function SmallButton({ style }: { style?: CSSProperties }) {
  return (
    <a
      href="#register"
      className="btn-dark f-haffer flex items-center justify-center font-medium text-cream"
      // never narrower than on a 16" screen (135px): on 14" the 16px label left it too tight (Dana)
      style={{ width: `max(${f(150)}, 135px)`, height: f(53), borderRadius: f(13), fontSize: body(16), ...style }}
    >
      Register Now
    </a>
  );
}

// Figma-style selection frame with corner handles around a word.
export function Selected({ children, pad = [0, 0, 0, 0], handle = 11, stroke = 2 }: { children: ReactNode; pad?: number[]; handle?: number; stroke?: number }) {
  const [t, r, b, l] = pad;
  const h = (pos: CSSProperties) => (
    <span
      className="absolute bg-cream"
      style={{ width: f(handle), height: f(handle), border: `${f(stroke)} solid #6d2d93`, transform: "translate(-50%,-50%)", ...pos }}
    />
  );
  return (
    <span className="relative inline-block">
      <span
        className="pointer-events-none absolute"
        style={{ top: f(-t), right: f(-r), bottom: f(-b), left: f(-l), border: `${f(stroke)} solid #6d2d93` }}
      >
        {h({ left: 0, top: 0 })}
        {h({ left: "100%", top: 0 })}
        {h({ left: 0, top: "100%" })}
        {h({ left: "100%", top: "100%" })}
      </span>
      {children}
    </span>
  );
}
