import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import PageShell from "./components/PageShell"
import Reveal from "./components/Reveal"
import StackMarquee from "./components/StackMarquee"
import { projects, site } from "./lib/content"

const facts = [
  { label: "Studying", value: "CS at UAIC Iași" },
  { label: "Building", value: "Web apps, small tools" },
  { label: "Reading", value: "Compilers, systems" },
]

const [lead, ...rest] = projects

export default function Home() {
  return (
    <PageShell>
      {/* Hero: type carries the left, the mark and the facts carry the right. */}
      <section className="container grid items-end gap-12 pb-20 pt-16 md:pt-24 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          {/* Two explicit lines: the hyphenated name would otherwise break at the
              hyphen and read as "Denis-" on its own line. */}
          <h1 className="text-5xl font-semibold leading-[0.95] tracking-tightest sm:text-6xl md:text-7xl lg:text-8xl">
            <span className="block">Dobos</span>
            <span className="block text-accent">Denis-Mihai</span>
          </h1>
          <p className="mt-7 max-w-prose text-lg leading-relaxed text-subtle md:text-xl">
            Computer science student in Iași. I build small tools and web apps, and I like
            taking things apart.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-accent-foreground transition-transform duration-200 ease-out hover:-translate-y-[2px] active:translate-y-0"
            >
              View projects
              <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1" />
            </Link>
            <a
              href={site.cv}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-border-strong px-6 py-3.5 text-sm font-medium transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              Download CV
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-border bg-surface">
            <div className="relative h-40 overflow-hidden bg-accent-soft md:h-48">
              <span
                aria-hidden
                className="absolute -bottom-6 left-6 font-mono text-[8rem] font-bold leading-none tracking-tightest text-accent md:text-[10rem]"
              >
                dd
              </span>
            </div>
            <dl>
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-baseline justify-between gap-6 border-t border-border px-6 py-4"
                >
                  <dt className="font-mono text-xs text-subtle">{fact.label}</dt>
                  <dd className="text-right text-sm">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <StackMarquee />

      {/* Selected work: one lead tile plus two supporting tiles. Three items, three cells. */}
      <section className="container py-20 md:py-28">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-4xl font-semibold tracking-tightest md:text-5xl">
              Selected work
            </h2>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-1.5 text-sm text-subtle transition-colors duration-200 hover:text-accent"
            >
              View projects
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3 md:grid-rows-2">
          <Reveal className="md:col-span-2 md:row-span-2">
            <a
              href={lead.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors duration-300 hover:border-accent"
            >
              <div className="relative min-h-[240px] flex-1 overflow-hidden bg-surface-raised">
                <Image
                  src={lead.image}
                  alt={`${lead.title} interface`}
                  fill
                  sizes="(max-width: 768px) 100vw, 60vw"
                  loading="lazy"
                  className="object-contain p-8 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="border-t border-border p-7">
                <h3 className="text-2xl font-medium tracking-tight">{lead.title}</h3>
                <p className="mt-2 max-w-prose text-sm leading-relaxed text-subtle">
                  {lead.detail}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {lead.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-border px-3 py-1 font-mono text-xs text-subtle"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </a>
          </Reveal>

          {rest.map((project, i) => (
            <Reveal key={project.slug} delay={i + 1}>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-start gap-5 rounded-2xl border border-border bg-surface p-6 transition-colors duration-300 hover:border-accent"
              >
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-surface-raised">
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    sizes="64px"
                    className="object-contain p-2.5"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="flex items-center gap-1.5 text-lg font-medium tracking-tight">
                    {project.title}
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-subtle transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-subtle">{project.blurb}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Away from the keyboard: image left, copy right. Used once on this page. */}
      <section className="container py-20 md:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            {/* TODO: swap for a real photo, 1200x1500. */}
            <img
              src="https://picsum.photos/seed/denis-forest-trail/1200/1500"
              alt="Forest trail on a hike"
              width={1200}
              height={1500}
              loading="lazy"
              className="aspect-[4/5] w-full rounded-2xl border border-border object-cover"
            />
          </Reveal>
          <Reveal delay={1}>
            <h2 className="text-4xl font-semibold tracking-tightest md:text-5xl">
              Away from the keyboard
            </h2>
            <p className="mt-6 max-w-prose text-lg leading-relaxed text-subtle">
              Long walks where the phone stays in the pocket, and the same competitive
              streak poured into Deadlock and Counter-Strike. Eternus, and FACEIT level 10.
            </p>
            <Link
              href="/hobbies"
              className="group mt-8 inline-flex items-center gap-2 rounded-full border border-border-strong px-6 py-3.5 text-sm font-medium transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              See my hobbies
              <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Contact: one statement, one action. */}
      <section className="container pb-8 pt-12 md:pb-16">
        <Reveal>
          <div className="rounded-2xl border border-border bg-surface px-7 py-16 text-center md:px-16 md:py-24">
            <h2 className="mx-auto max-w-3xl text-balance text-4xl font-semibold leading-tight tracking-tightest md:text-6xl">
              Got something worth building?
            </h2>
            <p className="mx-auto mt-6 max-w-prose text-lg text-subtle">
              I am always up for a project, a question, or a bug someone else gave up on.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-10 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-accent-foreground transition-transform duration-200 ease-out hover:-translate-y-[2px] active:translate-y-0"
            >
              Email me
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </section>
    </PageShell>
  )
}
