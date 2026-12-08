import Image from "next/image";
import { ArrowIcon, GitHubIcon, LinkedInIcon } from "@/components/Icons";
import { profile } from "@/content/site";

export default function Hero() {
  return (
    <section className="mx-auto flex min-h-[100svh] max-w-5xl flex-col items-center justify-center px-6 pt-28 pb-20 text-center">
      <div className="rise">
        <div className="mx-auto mb-7 w-fit rounded-full p-[3px] shadow-[0_0_40px_rgba(167,139,250,0.35)] [background:linear-gradient(135deg,#a78bfa,#5b3aa8)]">
          <Image
            src={profile.photo}
            alt="Ved"
            width={64}
            height={64}
            priority
            className="h-16 w-16 rounded-full object-cover"
          />
        </div>
      </div>
      <div className="rise" style={{ animationDelay: "80ms" }}>
        <p className="dreamy-italic mb-3 text-2xl text-accent sm:text-3xl">Hi, I&apos;m Ved</p>
      </div>
      <div className="rise" style={{ animationDelay: "160ms" }}>
        <h1 className="font-display text-gradient text-5xl leading-[1.08] sm:text-7xl">{profile.name}</h1>
      </div>
      <div className="rise" style={{ animationDelay: "240ms" }}>
        <p className="mt-6 text-xl text-balance text-text/90 sm:text-2xl">{profile.tagline}</p>
      </div>
      <div className="rise" style={{ animationDelay: "320ms" }}>
        <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-sm text-muted sm:text-base">
          {profile.subline.map((s, i) => (
            <span key={s} className="flex items-center gap-2.5">
              {i > 0 && <span className="text-faint">·</span>}
              {s}
            </span>
          ))}
        </p>
      </div>
      <div className="rise" style={{ animationDelay: "400ms" }}>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a href="#projects" className="btn btn-primary">
            View my work <ArrowIcon />
          </a>
          <a href="#contact" className="btn btn-ghost">
            Contact me
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="btn btn-ghost !p-3"
          >
            <LinkedInIcon />
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="btn btn-ghost !p-3"
          >
            <GitHubIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
