import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";

/** A page section with the small glowing label + big soft-serif title. */
export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-5 py-16 sm:px-6 sm:py-24">
      <Reveal>
        <p className="text-xs font-medium tracking-[0.25em] text-accent uppercase">{eyebrow}</p>
        <h2 className="font-display mt-2 text-3xl sm:text-4xl">{title}</h2>
        {intro && <p className="mt-3 max-w-2xl text-muted">{intro}</p>}
      </Reveal>
      <div className="mt-8 sm:mt-10">{children}</div>
    </section>
  );
}

/** Small rounded tag, e.g. a skill or a technology. */
export function Chip({ children, glow = false }: { children: ReactNode; glow?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs whitespace-nowrap ${
        glow
          ? "border-accent/40 bg-accent-strong/15 text-accent shadow-[0_0_14px_rgba(167,139,250,0.25)]"
          : "border-line bg-white/[0.03] text-muted"
      }`}
    >
      {children}
    </span>
  );
}
