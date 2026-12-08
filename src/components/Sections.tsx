import Image from "next/image";
import type { ComponentType } from "react";
import Reveal from "@/components/Reveal";
import { Chip, Section } from "@/components/ui";
import {
  BadgeIcon,
  CapIcon,
  CodeIcon,
  ExternalIcon,
  GearIcon,
  GlobeIcon,
  PeopleIcon,
  TrophyIcon,
} from "@/components/Icons";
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

/* ── Skills (becomes the star constellation in Step 4) ── */
const GROUP_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  engineering: GearIcon,
  software: CodeIcon,
  leadership: PeopleIcon,
  languages: GlobeIcon,
};

export function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="What I work with">
      <div className="grid gap-4 sm:grid-cols-2">
        {skillGroups.map((g, i) => (
          <Reveal key={g.id} delay={i * 80}>
            <article className="glass glow-card h-full rounded-3xl p-6">
              <div className="flex items-center gap-3">
                <IconTile Icon={GROUP_ICONS[g.id] ?? GearIcon} />
                <h3 className="font-display text-xl">{g.name}</h3>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <Chip key={s.name}>{s.name}</Chip>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ── Experience (timeline) ─────────────────────────────── */
export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've built things">
      <ol className="relative space-y-5 border-l border-line pl-6 sm:pl-8">
        {experience.map((e, i) => (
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
              <article className="glass glow-card rounded-3xl p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-faint">
                  <span className="tracking-wide">{e.dates}</span>
                  {e.current && <Chip glow>Current</Chip>}
                </div>
                <h3 className="font-display mt-2 text-xl leading-snug">{e.role}</h3>
                <p className="mt-1 text-sm text-muted">
                  {[e.org, e.program, e.team].filter(Boolean).join(" · ")}
                  <span className="text-faint"> · {e.location}</span>
                </p>
                <p className="mt-3 text-text/85">{e.summary}</p>
                {e.highlight && (
                  <div className="mt-4">
                    <Chip glow>✦ {e.highlight}</Chip>
                  </div>
                )}
              </article>
            </Reveal>
          </li>
        ))}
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
            <article className="glass glow-card grid gap-6 rounded-3xl p-5 sm:grid-cols-[auto_1fr] sm:p-7">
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
                <ul className="mt-4 grid gap-1.5 text-sm text-muted sm:grid-cols-2">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <span className="text-accent">✦</span>
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </div>
                {p.url && (
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost mt-6 !py-2 text-sm"
                  >
                    Visit {p.name} <ExternalIcon className="h-4 w-4" />
                  </a>
                )}
              </div>
            </article>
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
          <Reveal key={a.id} delay={i * 100}>
            <article className="glass glow-card h-full rounded-3xl p-6">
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
            </article>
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
          <Reveal key={e.id} delay={i * 80}>
            <article className="glass glow-card h-full rounded-3xl p-6">
              <IconTile Icon={CapIcon} />
              <h3 className="font-display mt-4 text-lg leading-snug">{e.school}</h3>
              <p className="mt-1 text-sm text-text/85">{e.what}</p>
              <p className="mt-1 text-xs tracking-wide text-faint">
                {e.dates} · {e.location}
              </p>
              <ul className="mt-3 space-y-1 text-sm text-muted">
                {e.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </article>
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
