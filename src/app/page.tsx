import fs from "node:fs";
import path from "node:path";
import { Hero } from "@/components/Hero";
import { Ticker } from "@/components/Ticker";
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
    .replace(/<svg ([^>]*?)width="[^"]*" height="[^"]*"/, '<svg $1width="100%" height="100%"');

export default function Page() {
  const logo = svg("logo.svg");
  return (
    <main>
      <Hero logo={logo} />
      <Ticker
        items={[
          { img: "t-asterisk.webp", w: 70, h: 71 },
          { text: "Think beyond what exists.", serif: true },
          { img: "t-shift.webp", w: 99, h: 84 },
          { text: "Build what could come next." },
          { img: "t-puzzle.webp", w: 83, h: 82 },
        ]}
      />
      <Canvas />
      <About ellipse={svg("b-ellipse.svg")} />
      <Timeline />
      <Prizes loop={svg("p-loop.svg")} circle={svg("p-circle.svg")} arc={svg("p-arc.svg")} />
      <Faq />
      <Ticker
        gap={29}
        items={[
          { img: "t2-rocket.webp", w: 72, h: 85 },
          { text: "Bring an idea", serif: true },
          { img: "t2-curve.webp", w: 86, h: 93 },
          { text: "Find your team" },
          { img: "t2-puzzle.webp", w: 64, h: 73 },
          { text: "Make it real", serif: true },
          { img: "t2-brick.webp", w: 74, h: 85 },
          { text: "Register Now" },
        ]}
      />
      <Footer logo={logo} />
    </main>
  );
}
