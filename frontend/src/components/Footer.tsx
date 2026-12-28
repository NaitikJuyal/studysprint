import Link from "next/link";
import { Logo } from "./Logo";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "./icons";

const columns = [
  {
    heading: "App",
    links: [
      { href: "/dashboard", label: "Dashboard" },
      { href: "/planner", label: "Study planner" },
      { href: "/notes", label: "Notes and revision" },
      { href: "/forum", label: "Doubt forum" },
    ],
  },
  {
    heading: "Project",
    links: [
      { href: "/about", label: "About" },
      { href: "/login", label: "Log in" },
      { href: "/register", label: "Sign up" },
    ],
  },
];

// Social links are placeholders except GitHub, which points at the repo.
const socials = [
  { href: "https://github.com/NaitikJuyal/studysprint", label: "GitHub", Icon: GitHubIcon },
  { href: "#", label: "LinkedIn", Icon: LinkedInIcon },
  { href: "#", label: "Instagram", Icon: InstagramIcon },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-3 max-w-sm text-sm text-slate-600">
            Deadlines, study plans, AI revision and a doubt forum for college students.
          </p>
          <ul className="mt-4 flex gap-3">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                >
                  <Icon width={18} height={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        {columns.map((col) => (
          <div key={col.heading}>
            <h2 className="text-sm font-semibold text-slate-900">{col.heading}</h2>
            <ul className="mt-3 space-y-2">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-slate-600 hover:text-slate-900">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="border-t border-slate-100 px-4 py-4 text-center text-xs text-slate-500">
        © 2026 StudySprint · Built for the TBI-GEU Winter Internship Program
      </p>
    </footer>
  );
}
