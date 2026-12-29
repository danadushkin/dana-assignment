import type { Metadata } from "next";
import { Geist, Geist_Mono, Newsreader, VT323 } from "next/font/google";
import "./globals.css";

// Stand-ins until the brand fonts arrive: Haffer -> Geist, Season Mix -> Newsreader,
// Coder's Crux -> VT323. globals.css puts the real family first in each stack.
const geist = Geist({ subsets: ["latin"], variable: "--fb-haffer" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--fb-mono" });
const season = Newsreader({ subsets: ["latin"], variable: "--fb-season" });
const crux = VT323({ subsets: ["latin"], variable: "--fb-crux", weight: "400" });

// A one-page home assignment. Not for search engines: only people with the link should
// find it (robots below + X-Robots-Tag in next.config).
export const metadata: Metadata = {
  title: "Futureproof 2026 — Build What’s Next",
  robots: { index: false, follow: false, nocache: true },
};

// The page is drawn on the 1920px design grid: --u is one design pixel in screen pixels.
// Set before paint so nothing jumps; 100vw/1920 is the fallback in globals.css.
const setUnit = `(function(){function s(){document.documentElement.style.setProperty('--u',document.documentElement.clientWidth/1920+'px')}s();addEventListener('resize',s)})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${mono.variable} ${season.variable} ${crux.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: setUnit }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
