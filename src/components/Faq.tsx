"use client";
import { useState } from "react";
import { abs, u, f, crux, body, bodyW, RUN } from "@/lib/u";
import { SmallButton, Tags } from "./Bits";

const GROUPS: [string, [string, string][]][] = [
  ["The basics", [
    ["What is Futureproof?", "Futureproof is Cyera’s annual hackathon, where curiosity takes the lead. A chance to explore new possibilities, challenge the way we think, experiment with fresh ideas, and turn bold concepts into something real. Two days to turn curiosity into action, ideas into experiments, and possibilities into something tangible."],
    ["Who can join?", "Everyone at Cyera. Engineering, design, product, data, marketing, operations and everyone in between. You don’t need to write code to build something worth showing."],
    ["Do I need a team to sign up?", "No. Sign up on your own or with a team. On day one you can pitch your idea, join someone else’s, or get matched with people who want to build the same thing."],
  ]],
  ["The build", [
    ["What can we build?", "Anything that points to what could come next: AI experiments, new product concepts, smarter internal tools, better workflows, or something completely unexpected."],
    ["Which tools can we use?", "Whatever helps you move fast. Code, no-code, AI tools, prototypes, sketches on paper. If it helps you show the idea, it counts."],
  ]],
  ["Judging + prizes", [
    ["How are the winners picked?", "On day two every team pitches to the judges. They look at the idea, how far you got in 48 hours, and how clearly you show what the future could look like."],
    ["What can we win?", "1st place: an all-expenses-paid trip to San Francisco. 2nd place: a MacBook Pro. 3rd place: AirPods Max."],
  ]],
];

// Accordion as on cyera.com/platform/dspm (Dana 30/12): one answer open at a time; the answer slides
// open and the chevron turns over in the same 0.4s ease-out (measured on their page).
const EASE = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";
const LINE = "#d4d2c8";

export function Faq() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section id="faq" className="relative" style={{ minHeight: f(915), paddingBottom: f(96) }}>
      <Tags a="FAQ" b="get_answers()" style={abs(42, 102)} />
      <h2 style={{ ...abs(42, 151), fontSize: f(72), lineHeight: f(70), letterSpacing: f(-2.16) }}>
        <span className="f-season block">Everything</span>
        <span className="block font-medium">
          You Need
          <br />
          to Know
        </span>
      </h2>
      <SmallButton style={abs(42, 387)} />

      <div style={{ marginLeft: u(959), width: u(919), paddingTop: f(96) }}>
        {GROUPS.map(([group, rows], gi) => (
          <div key={group} style={{ marginTop: gi ? f(61) : 0 }}>
            <div className="f-crux flex items-center uppercase text-violet" style={{ gap: f(13), fontSize: crux(20), lineHeight: f(13), height: f(13), marginBottom: f(16) }}>
              <span className="shrink-0 bg-violet" style={{ width: f(9), height: f(9) }} />
              {group}
            </div>
            <div style={{ borderTop: `1px solid ${LINE}` }}>
              {rows.map(([q, a]) => {
                const isOpen = open === q;
                return (
                  <div key={q} style={{ borderBottom: `1px solid ${LINE}` }}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpen(isOpen ? null : q)}
                      className="flex w-full cursor-pointer items-center justify-between text-left"
                      style={{ height: f(72) }}
                    >
                      <span className="font-medium" style={{ fontSize: body(20), lineHeight: 1.5, letterSpacing: f(-0.32) }}>
                        {q}
                      </span>
                      <svg
                        viewBox="0 0 32 32"
                        aria-hidden
                        className="shrink-0"
                        style={{ width: f(32), height: f(32), transform: `rotate(${isOpen ? 180 : 0}deg)`, transition: `transform 0.4s ${EASE}` }}
                      >
                        <path d="M9.5 12.5 16.05 19 22.6 12.5" fill="none" stroke="#160923" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    <div className="grid" style={{ gridTemplateRows: isOpen ? "1fr" : "0fr", transition: `grid-template-rows 0.4s ${EASE}` }}>
                      <div className="overflow-hidden">
                        <p style={{ width: bodyW(680), ...RUN, paddingBottom: f(32) }} /* lines break at 680 (Dana) */>{a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
