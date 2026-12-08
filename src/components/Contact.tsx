import Reveal from "@/components/Reveal";
import EmailButtons from "@/components/EmailButtons";
import { GitHubIcon, LinkedInIcon, SparkIcon } from "@/components/Icons";
import { profile } from "@/content/site";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-5 py-16 sm:px-6 sm:py-24">
      <Reveal>
        <div className="glass relative overflow-hidden rounded-[2rem] px-6 py-14 text-center sm:px-12 sm:py-20">
          {/* soft purple glow behind the card */}
          <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-accent-strong/20 blur-3xl" />
          <p className="relative text-xs font-medium tracking-[0.25em] text-accent uppercase">Contact</p>
          <h2 className="font-display relative mt-3 text-4xl sm:text-5xl">Let&apos;s build something.</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-balance text-muted">{profile.contactBlurb}</p>
          <div className="relative mt-8">
            <EmailButtons user={profile.emailParts.user} domain={profile.emailParts.domain} />
          </div>
          <div className="relative mt-6 flex items-center justify-center gap-3">
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost !py-2 text-sm"
            >
              <LinkedInIcon className="h-4 w-4" /> LinkedIn
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost !py-2 text-sm"
            >
              <GitHubIcon className="h-4 w-4" /> GitHub
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto max-w-5xl px-6 pt-4 pb-12 text-center text-sm text-faint">
      <p className="flex items-center justify-center gap-2">
        <SparkIcon className="h-3 w-3 text-accent" />
        {profile.footerLine}
      </p>
      <p className="mt-2">© 2026 {profile.name}</p>
    </footer>
  );
}
