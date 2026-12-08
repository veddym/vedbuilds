import Image from "next/image";
import type { ComponentType, ReactNode } from "react";
import Reveal from "@/components/Reveal";
import DetailCard from "@/components/DetailCard";
import SkillConstellation, { type GroupView, type SkillUse } from "@/components/SkillConstellation";
import { Chip, Section } from "@/components/ui";
import { BadgeIcon, CapIcon, ExternalIcon, TrophyIcon } from "@/components/Icons";
import {
  awards,
  certifications,
  education,
  experience,
  profile,
  projects,
  skillGroups,
} from "@/content/site";

/** Rounded icon tile with a soft glow. */
function IconTile({ Icon }: { Icon: ComponentType<{ className?: string }> }) {
  return (
    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-accent-strong/15 text-accent shadow-[0_0_18px_rgba(167,139,250,0.25)]">
      <Icon className="h-5 w-5" />
    </span>
  );
}

/** Sparkle bullet list used inside popups. */
function StarList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((b) => (
        <li key={b} className="flex gap-3 text-text/85">
          <span className="mt-0.5 text-accent">✦</span>
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}

/** Small label above a group of things in a popup. */
function PopupLabel({ children }: { children: ReactNode }) {
  return <p className="mt-6 mb-3 text-xs font-medium tracking-[0.2em] text-accent uppercase">{children}</p>;
}

/** The "More details" hint at the bottom of a clickable card. */
function MoreHint() {
  return <p className="mt-4 text-xs text-faint transition group-hover:text-accent">Click for details</p>;
}

/* ── About ─────────────────────────────────────────────── */
export function About() {
  return (
    <Section id="about" eyebrow="About" title="A little about me">
      <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:gap-12">
        <Reveal className="space-y-4 text-lg leading-relaxed text-text/85">
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
        <Reveal delay={120}>
          <dl className="grid grid-cols-2 gap-3">
            {profile.facts.map((f) => (
              <div key={f.label} className="glass rounded-2xl p-4">
                <dt className="text-xs tracking-wide text-faint uppercase">{f.label}</dt>
                <dd className="mt-1 text-sm font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}

/* ── Skills: the star constellation ────────────────────── */

/** Turns an id from a skill's usedIn list into a title + subtitle for its popup. */
function describeUse(id: string): SkillUse | null {
  const e = experience.find((x) => x.id === id);
  if (e) return { title: `${e.role}`, sub: [e.org, e.program, e.dates].filter(Boolean).join(" · ") };
  const p = projects.find((x) => x.id === id);
  if (p) return { title: p.name, sub: p.oneLiner };
  const ed = education.find((x) => x.id === id);
  if (ed) return { title: ed.school, sub: `${ed.what} · ${ed.dates}` };
  return null;
}

export function Skills() {
  const groups: GroupView[] = skillGroups.map((g) => ({
    id: g.id,
    name: g.name,
    skills: g.skills.map((s) => ({
      name: s.name,
      note: s.note,
      uses: s.usedIn.map(describeUse).filter((u): u is SkillUse => u !== null),
    })),
  }));

  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="What I work with"
      intro="Every star is a skill. Pick one to see where I've used it."
    >
      <Reveal>
        <SkillConstellation groups={groups} />
      </Reveal>
    </Section>
  );
}

/* ── Experience (timeline) ─────────────────────────────── */
export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've built things">
      <ol className="relative space-y-5 border-l border-line pl-6 sm:pl-8">
        {experience.map((e, i) => {
          const where = [e.org, e.program, e.team].filter(Boolean).join(" · ");
          return (
            <li key={e.id} className="relative">
              {/* glowing dot on the timeline */}
              <span
                className={`absolute top-7 -left-[31px] h-3 w-3 rounded-full sm:-left-[39px] ${
                  e.current
                    ? "bg-accent shadow-[0_0_14px_4px_rgba(167,139,250,0.55)]"
                    : "border border-accent/60 bg-bg"
                }`}
              />
              <Reveal delay={i * 60}>
                <DetailCard
                  label={`${e.role}, ${e.org}`}
                  className="rounded-3xl p-5 pr-14 sm:p-6 sm:pr-16"
                  face={
                    <>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-faint">
                        <span className="tracking-wide">{e.dates}</span>
                        {e.current && <Chip glow>Current</Chip>}
                      </div>
                      <h3 className="font-display mt-2 text-xl leading-snug">{e.role}</h3>
                      <p className="mt-1 text-sm text-muted">
                        {where}
                        <span className="text-faint"> · {e.location}</span>
                      </p>
                      <p className="mt-3 text-text/85">{e.summary}</p>
                      {e.highlight && (
                        <div className="mt-4">
                          <Chip glow>✦ {e.highlight}</Chip>
                        </div>
                      )}
                    </>
                  }
                >
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pr-12 text-xs text-faint">
                    <span className="tracking-wide">{e.dates}</span>
                    {e.current && <Chip glow>Current</Chip>}
                  </div>
                  <h3 className="font-display mt-2 pr-12 text-2xl leading-snug sm:text-3xl">{e.role}</h3>
                  <p className="mt-2 text-muted">{where}</p>
                  <p className="text-sm text-faint">{e.location}</p>
                  {e.highlight && (
                    <div className="mt-4">
                      <Chip glow>✦ {e.highlight}</Chip>
                    </div>
                  )}
                  <PopupLabel>What I did</PopupLabel>
                  <StarList items={e.bullets} />
                </DetailCard>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

/* ── Projects ──────────────────────────────────────────── */
export function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Things I've made">
      <div className="grid gap-4">
        {projects.map((p) => (
          <Reveal key={p.id}>
            <DetailCard
              label={p.name}
              className="grid gap-6 rounded-3xl p-5 pr-14 sm:grid-cols-[auto_1fr] sm:p-7 sm:pr-16"
              face={
                <>
                  <Image
                    src={`/projects/${p.id}.png`}
                    alt={`${p.name} logo`}
                    width={112}
                    height={112}
                    className="h-20 w-20 rounded-2xl shadow-[0_0_30px_rgba(167,139,250,0.25)] [image-rendering:pixelated] sm:h-28 sm:w-28"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-display text-2xl">{p.name}</h3>
                      <Chip glow>● {p.status}</Chip>
                    </div>
                    <p className="mt-2 text-lg text-text/85">{p.oneLiner}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {p.tech.map((t) => (
                        <Chip key={t}>{t}</Chip>
                      ))}
                    </div>
                    <MoreHint />
                  </div>
                </>
              }
            >
              <div className="flex items-center gap-4 pr-12">
                <Image
                  src={`/projects/${p.id}.png`}
                  alt=""
                  width={64}
                  height={64}
                  className="h-16 w-16 rounded-2xl [image-rendering:pixelated]"
                />
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl">{p.name}</h3>
                  <Chip glow>● {p.status}</Chip>
                </div>
              </div>
              <p className="mt-5 text-lg text-text/90">{p.oneLiner}</p>
              <div className="mt-3 space-y-3 text-text/80">
                {p.description.map((d) => (
                  <p key={d}>{d}</p>
                ))}
              </div>
              <PopupLabel>Highlights</PopupLabel>
              <StarList items={p.highlights} />
              <PopupLabel>Built with</PopupLabel>
              <div className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
              {p.url && (
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-7">
                  Visit {p.name} <ExternalIcon className="h-4 w-4" />
                </a>
              )}
            </DetailCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ── Awards ────────────────────────────────────────────── */
export function Awards() {
  return (
    <Section id="awards" eyebrow="Awards" title="Recognition">
      <div className="grid gap-4 sm:grid-cols-2">
        {awards.map((a, i) => (
          <Reveal key={a.id} delay={i * 100} className="h-full">
            <DetailCard
              label={a.name}
              className="rounded-3xl p-6 pr-14"
              face={
                <div className="flex items-start gap-4">
                  <IconTile Icon={TrophyIcon} />
                  <div>
                    <h3 className="font-display text-lg leading-snug">{a.name}</h3>
                    <p className="mt-1 text-sm text-muted">{a.event}</p>
                    <p className="mt-3 text-xs tracking-wide text-faint">
                      {a.team} · {a.season}
                    </p>
                  </div>
                </div>
              }
            >
              <IconTile Icon={TrophyIcon} />
              <h3 className="font-display mt-4 pr-12 text-2xl leading-snug sm:text-3xl">{a.name}</h3>
              <p className="mt-2 text-muted">{a.event}</p>
              <p className="text-sm text-faint">
                {a.team} · {a.season}
              </p>
              <p className="mt-5 text-text/85">{a.detail}</p>
            </DetailCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ── Education ─────────────────────────────────────────── */
export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Learning">
      <div className="grid gap-4 md:grid-cols-3">
        {education.map((e, i) => (
          <Reveal key={e.id} delay={i * 80} className="h-full">
            <DetailCard
              label={e.school}
              className="rounded-3xl p-6"
              face={
                <>
                  <IconTile Icon={CapIcon} />
                  <h3 className="font-display mt-4 text-lg leading-snug">{e.school}</h3>
                  <p className="mt-1 text-sm text-text/85">{e.what}</p>
                  <p className="mt-1 text-xs tracking-wide text-faint">
                    {e.dates} · {e.location}
                  </p>
                </>
              }
            >
              <IconTile Icon={CapIcon} />
              <h3 className="font-display mt-4 pr-12 text-2xl leading-snug sm:text-3xl">{e.school}</h3>
              <p className="mt-2 text-text/85">{e.what}</p>
              <p className="text-sm text-faint">
                {e.dates} · {e.location}
              </p>
              <PopupLabel>Details</PopupLabel>
              <StarList items={e.details} />
            </DetailCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ── Certifications (hidden until the first one is added) ── */
export function Certifications() {
  if (certifications.length === 0) return null;
  return (
    <Section id="certifications" eyebrow="Certifications" title="Credentials">
      <div className="grid gap-4 sm:grid-cols-2">
        {certifications.map((c, i) => (
          <Reveal key={c.id} delay={i * 80}>
            <article className="glass glow-card h-full rounded-3xl p-6">
              <div className="flex items-start gap-4">
                <IconTile Icon={BadgeIcon} />
                <div>
                  <h3 className="font-display text-lg leading-snug">{c.name}</h3>
                  <p className="mt-1 text-sm text-muted">{c.issuer}</p>
                  <p className="mt-2 text-xs text-faint">{c.date}</p>
                  {c.verifyUrl && (
                    <a
                      href={c.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-sm text-accent hover:underline"
                    >
                      Verify <ExternalIcon className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
