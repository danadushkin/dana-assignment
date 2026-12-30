import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

// Dana’s brand fonts (fonts/), served with the site so nobody depends on a local install.
const haffer = localFont({ src: "../../fonts/HafferUprightsVF.ttf", variable: "--fb-haffer", weight: "100 1000", display: "swap" });
const season = localFont({ src: "../../fonts/SeasonMixUprightsVF.ttf", variable: "--fb-season", weight: "300 900", display: "swap" });
const crux = localFont({ src: "../../fonts/CodersCrux.otf", variable: "--fb-crux", weight: "400", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--fb-mono" });

// A one-page home assignment. Not for search engines: only people with the link should
// find it (robots below + X-Robots-Tag in next.config).
export const metadata: Metadata = {
  title: "Futureproof 2026",
  robots: { index: false, follow: false, nocache: true },
};

// The page is drawn on the 1920px design grid: --u is one design pixel in screen pixels.
// Set before paint so nothing jumps; 100vw/1920 is the fallback in globals.css.
// --hs / --ft: how many design px the hero / footer give up so each fits the screen height
// (Dana: on a 1920x1080 screen the hero's bottom row and badge must not be cut). The hero gives
// up whole 24px grid cells so its bottom row still sits on the grid lines.
// --gc: the hero grid's row height, 24 design px stretched (under 1%) so whole rows fill the hero and a line
// lands one row above its bottom on any screen height (the bottom row sits on it, Dana 30/12)
const setUnit = `(function(){function s(){var e=document.documentElement,w=e.clientWidth/1920,d=e.style,h=innerHeight/w;d.setProperty('--u',w+'px');d.setProperty('--f',w+'px');var c=Math.min(8,Math.max(-8,Math.ceil((1066-h)/24)));d.setProperty('--hs',24*c);d.setProperty('--hc',24*Math.floor(c/2));var H=Math.max(860*w,innerHeight);d.setProperty('--gc',H/Math.max(1,Math.round(H/(24*w)))+'px');d.setProperty('--ft',Math.min(180,Math.max(0,Math.ceil(1080-h))))}s();addEventListener('resize',s)})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${haffer.variable} ${mono.variable} ${season.variable} ${crux.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: setUnit }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
