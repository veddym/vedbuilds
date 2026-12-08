import { SparkIcon } from "@/components/Icons";
import { profile } from "@/content/site";

const NAV = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#awards", label: "Awards" },
  { href: "#education", label: "Education" },
];

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-4 z-40 px-4">
      <nav className="glass-solid mx-auto flex min-h-14 max-w-5xl items-center justify-between rounded-full py-2 pr-2 pl-5">
        <a href="#top" className="font-display flex items-center gap-2 text-base whitespace-nowrap sm:text-lg">
          <SparkIcon className="h-3.5 w-3.5 shrink-0 text-accent" />
          {profile.name}
        </a>
        <ul className="hidden items-center gap-0.5 text-sm text-muted lg:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href} className="rounded-full px-3 py-2 transition hover:text-text">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2 max-sm:!hidden">
          {profile.hasResume && (
            <a href="/resume.pdf" target="_blank" className="btn btn-ghost !px-4 !py-2 text-sm">
              Résumé
            </a>
          )}
          <a href="#contact" className="btn btn-primary !px-4 !py-2 text-sm">
            Contact me
          </a>
        </div>
      </nav>
    </header>
  );
}
