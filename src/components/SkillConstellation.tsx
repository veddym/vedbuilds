"use client";

import { useRef, useState } from "react";
import Modal from "@/components/Modal";

export type SkillUse = { title: string; sub: string };
export type SkillView = { name: string; note?: string; uses: SkillUse[] };
export type GroupView = { id: string; name: string; skills: SkillView[] };

// Small up/down nudges so each constellation looks hand-placed, not perfectly even
const JITTER = [0.03, -0.05, 0.06, -0.02, 0.05, -0.06, 0.02, -0.04, 0.04, -0.03];

/** Where each star sits (in %), zig-zagging between a top row and a bottom row. */
function layout(n: number) {
  const pad = n <= 2 ? 0.25 : n <= 4 ? 0.13 : 0.07;
  return Array.from({ length: n }, (_, i) => {
    const top = i % 2 === 0;
    return {
      x: (n === 1 ? 0.5 : pad + (i / (n - 1)) * (1 - 2 * pad)) * 100,
      y: ((top ? 0.36 : 0.66) + JITTER[i % JITTER.length]) * 100,
      top,
    };
  });
}

/** Skills used in more places get slightly bigger, brighter stars. */
const starSize = (s: SkillView) => Math.min(8 + s.uses.length * 2, 14);

export default function SkillConstellation({ groups }: { groups: GroupView[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [picked, setPicked] = useState<{ group: string; skill: SkillView } | null>(null);
  const [hover, setHover] = useState<string | null>(null); // "groupId:index"

  const open = (group: string, skill: SkillView) => {
    setPicked({ group, skill });
    dialogRef.current?.showModal();
  };

  return (
    <>
      {/* ── Laptops: star constellations ── */}
      <div className="hidden gap-4 md:grid md:grid-cols-2">
        {groups.map((g) => {
          const pts = layout(g.skills.length);
          const wide = g.skills.length > 5;
          return (
            <div key={g.id} className={`glass rounded-3xl p-6 ${wide ? "col-span-2" : ""}`}>
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-xl">{g.name}</h3>
                <span className="text-xs tracking-wide text-faint">
                  {g.skills.length} {g.skills.length === 1 ? "star" : "stars"}
                </span>
              </div>
              <div className="relative mt-2 h-52">
                {/* faint lines joining the stars */}
                <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  {pts.slice(1).map((p, i) => {
                    const lit = hover === `${g.id}:${i}` || hover === `${g.id}:${i + 1}`;
                    return (
                      <line
                        key={i}
                        x1={pts[i].x}
                        y1={pts[i].y}
                        x2={p.x}
                        y2={p.y}
                        vectorEffect="non-scaling-stroke"
                        className="transition-all duration-300"
                        stroke={lit ? "rgba(214,200,255,0.75)" : "rgba(196,181,253,0.22)"}
                        strokeWidth={lit ? 1.5 : 1}
                      />
                    );
                  })}
                </svg>

                {g.skills.map((s, i) => {
                  const p = pts[i];
                  const size = starSize(s);
                  const key = `${g.id}:${i}`;
                  return (
                    <button
                      key={s.name}
                      type="button"
                      onClick={() => open(g.name, s)}
                      onMouseEnter={() => setHover(key)}
                      onMouseLeave={() => setHover(null)}
                      onFocus={() => setHover(key)}
                      onBlur={() => setHover(null)}
                      aria-haspopup="dialog"
                      aria-label={`${s.name}: where I've used it`}
                      className="group absolute grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full"
                      style={{ left: `${p.x}%`, top: `${p.y}%` }}
                    >
                      <span
                        className="star-dot block rounded-full bg-white transition-transform duration-300 group-hover:scale-150 group-focus-visible:scale-150"
                        style={{ width: size, height: size, animationDelay: `${(i * 0.7) % 3}s` }}
                      />
                      <span
                        className={`pointer-events-none absolute left-1/2 -translate-x-1/2 text-xs whitespace-nowrap text-muted transition-colors duration-300 group-hover:text-text group-focus-visible:text-text ${
                          p.top ? "bottom-full mb-0.5" : "top-full mt-0.5"
                        }`}
                      >
                        {s.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Phones: glowing grid ── */}
      <div className="space-y-4 md:hidden">
        {groups.map((g) => (
          <div key={g.id} className="glass rounded-3xl p-5">
            <h3 className="font-display text-xl">{g.name}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {g.skills.map((s) => (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => open(g.name, s)}
                  aria-haspopup="dialog"
                  className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-strong/10 px-3.5 py-2.5 text-sm text-text/90 shadow-[0_0_12px_rgba(167,139,250,0.18)] transition active:scale-95"
                >
                  <span className="star-dot h-1.5 w-1.5 rounded-full bg-white" />
                  {s.name}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* ── The popup for whichever star was clicked ── */}
      <Modal dialogRef={dialogRef} label={picked ? picked.skill.name : "Skill"}>
        {picked && (
          <>
            <p className="pr-12 text-xs font-medium tracking-[0.2em] text-accent uppercase">{picked.group}</p>
            <h3 className="font-display mt-2 flex items-center gap-3 pr-12 text-3xl">
              <span className="star-dot inline-block h-3 w-3 shrink-0 rounded-full bg-white" />
              {picked.skill.name}
            </h3>
            {picked.skill.note && <p className="mt-4 text-text/85">{picked.skill.note}</p>}
            {picked.skill.uses.length > 0 && (
              <>
                <p className="mt-6 mb-3 text-xs font-medium tracking-[0.2em] text-accent uppercase">
                  Where I&apos;ve used it
                </p>
                <ul className="space-y-2.5">
                  {picked.skill.uses.map((u) => (
                    <li key={u.title + u.sub} className="rounded-2xl border border-line bg-white/[0.04] px-4 py-3">
                      <p className="font-medium">{u.title}</p>
                      <p className="mt-0.5 text-sm text-muted">{u.sub}</p>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </>
        )}
      </Modal>
    </>
  );
}
