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
  title: "Futureproof 2026 — Build What’s Next",
  robots: { index: false, follow: false, nocache: true },
};

// The page is drawn on the 1920px design grid: --u is one design pixel in screen pixels.
// Set before paint so nothing jumps; 100vw/1920 is the fallback in globals.css.
const setUnit = `(function(){function s(){var w=document.documentElement.clientWidth/1920,d=document.documentElement.style;d.setProperty('--u',w+'px');d.setProperty('--f',Math.max(1,w)+'px')}s();addEventListener('resize',s)})()`;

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
