import Link from "next/link"
import { Github, Mail } from "lucide-react"
import { site } from "../lib/content"

const pages = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "CV", href: "/cv" },
  { label: "Hobbies", href: "/hobbies" },
]

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="container flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-mono text-sm text-accent">{site.name}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-subtle">
            {site.role} in {site.location}. Currently building small tools and web apps.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="grid h-10 w-10 place-items-center rounded-full border border-border-strong text-subtle transition-colors duration-200 hover:border-accent hover:text-foreground"
          >
            <Github className="h-4 w-4" />
            <span className="sr-only">GitHub</span>
          </a>
          <a
            href={`mailto:${site.email}`}
            className="grid h-10 w-10 place-items-center rounded-full border border-border-strong text-subtle transition-colors duration-200 hover:border-accent hover:text-foreground"
          >
            <Mail className="h-4 w-4" />
            <span className="sr-only">Email</span>
          </a>
        </div>
      </div>

      {/* Pages run inline rather than stacked, so the footer stays one band deep. */}
      <div className="container flex flex-col gap-5 border-t border-border py-6 md:flex-row-reverse md:items-center md:justify-between">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {pages.map((page) => (
              <li key={page.href}>
                <Link
                  href={page.href}
                  className="text-sm text-subtle transition-colors duration-200 hover:text-accent"
                >
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="font-mono text-xs text-subtle">
          &copy; {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  )
}
