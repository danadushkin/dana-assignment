import fs from "node:fs";
import path from "node:path";
import { Hero } from "@/components/Hero";
import { Ticker } from "@/components/Ticker";
import { CodeTicker } from "@/components/CodeTicker";
import { Canvas } from "@/components/Canvas";
import { About } from "@/components/About";
import { Timeline } from "@/components/Timeline";
import { Prizes } from "@/components/Prizes";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";

// SVGs that need to be inline (to draw their lines, or to scale crisply as links).
const svg = (f: string) =>
  fs
    .readFileSync(path.join(process.cwd(), "public/img", f), "utf8")
    .replace(
      /<svg ([^>]*?)width="[^"]*" height="[^"]*"/,
      // overflow visible: hand-drawn strokes that touch the viewBox edge are not cut (Dana)
      '<svg overflow="visible" $1width="100%" height="100%"',
    );

export default function Page() {
  const logo = svg("logo.svg");
  return (
    <>
      {/* Phones and small tablets get a note instead of the page: it is designed for desktop only. */}
      <div
        className="desktop-only grid-bg fixed inset-0 z-[100] flex-col items-center justify-center px-8 text-center"
        role="dialog"
        aria-label="Desktop only"
      >
        <div
          style={{ width: 150, height: 110 }}
          dangerouslySetInnerHTML={{ __html: logo }}
        />
        <p
          className="font-medium"
          style={{
            fontSize: 34,
            lineHeight: 1.05,
            letterSpacing: -0.8,
            marginTop: 36,
          }}
        >
          Best seen on
          <br />a <span className="bg-plum px-1.5 text-lilac">bigger</span>{" "}
          screen
        </p>
        <p
          style={{
            fontSize: 17,
            lineHeight: 1.4,
            marginTop: 18,
            maxWidth: 300,
          }}
        >
          This site is available on desktop only. Open it on your computer to
          explore Futureproof 2026.
        </p>
        <span
          className="f-crux uppercase text-violet"
          style={{ fontSize: 20, marginTop: 28 }}
        >
          &lt;/desktop_only&gt;
        </span>
      </div>
      <main>
        <Hero logo={logo} />
        <Ticker
          items={[
            // icon, sentence, icon, sentence... (12 items so the loop never puts two icons side by side)
            { img: "t-asterisk.webp", w: 70, h: 71 },
            { text: "Think beyond what exists.", serif: true },
            { img: "t-shift.webp", w: 99, h: 84 },
            { text: "Build what could come next." },
            { img: "t-puzzle.webp", w: 83, h: 82 },
            { text: "Think beyond what exists.", serif: true },
            { img: "t-asterisk.webp", w: 70, h: 71 },
            { text: "Build what could come next." },
            { img: "t-shift.webp", w: 99, h: 84 },
            { text: "Think beyond what exists.", serif: true },
            { img: "t-puzzle.webp", w: 83, h: 82 },
            { text: "Build what could come next." },
          ]}
        />
        <Canvas />
        <About ellipse={svg("b-ellipse.svg")} />
        <Timeline />
        <Prizes
          loop={svg("p-loop.svg")}
          circle={svg("p-circle.svg")}
          arc={svg("p-arc.svg")}
        />
        <Faq />
        <CodeTicker />
        <Footer logo={logo} />
      </main>
    </>
  );
}
