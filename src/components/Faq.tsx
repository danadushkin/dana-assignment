"use client";
import { useState } from "react";
import { abs, u, f, crux, body, bodyW } from "@/lib/u";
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

export function Faq() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section id="faq" className="relative" style={{ minHeight: f(870), paddingBottom: f(96) }}>
      <Tags a="FAQ" b="get_answers()" style={abs(42, 102)} />
      <h2 style={{ ...abs(42, 151), fontSize: f(92), lineHeight: f(92), letterSpacing: f(-2.76) }}>
        <span className="f-season block">Everything</span>
        <span className="block font-medium">
          You Need
          <br />
          to Know
        </span>
      </h2>
      <SmallButton style={abs(42, 464)} />

      <div style={{ marginLeft: u(959), width: u(919), paddingTop: f(94) }}>
        {GROUPS.map(([group, rows], gi) => (
          <div key={group} style={{ marginTop: gi ? f(62) : 0 }}>
            <div className="f-crux flex items-center uppercase text-violet" style={{ gap: f(13), fontSize: crux(20), lineHeight: f(13), height: f(17), marginBottom: f(12) }}>
              <span className="bg-violet" style={{ width: f(9), height: f(9) }} />
              {group}
            </div>
            <div className="border-t border-violet">
              {rows.map(([q, a]) => {
                const isOpen = open === q;
                return (
                  <div key={q} className="border-b border-violet">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpen(isOpen ? null : q)}
                      className="group flex w-full cursor-pointer items-center justify-between text-left"
                      style={{ height: f(61) }}
                    >
                      <span className="font-medium transition-colors duration-300 group-hover:text-violet" style={{ fontSize: f(28), lineHeight: f(33), letterSpacing: f(-0.84) }}>
                        {q}
                      </span>
                      <span className="relative text-violet" style={{ width: f(18), height: f(18) }} aria-hidden>
                        <span className="absolute inset-x-0 top-1/2 bg-violet" style={{ height: f(1.5), transform: "translateY(-50%)" }} />
                        <span
                          className="absolute inset-y-0 left-1/2 bg-violet transition-transform duration-300"
                          style={{ width: f(1.5), transform: `translateX(-50%) scaleY(${isOpen ? 0 : 1})` }}
                        />
                      </span>
                    </button>
                    <div className="grid transition-[grid-template-rows] duration-500 ease-out" style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}>
                      <div className="overflow-hidden">
                        <p style={{ width: bodyW(639), fontSize: body(16), lineHeight: 1.375, padding: `${f(19)} 0 ${f(15)}` }}>{a}</p>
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
