import type { Metadata } from "next"
import { ArrowUpRight, Github } from "lucide-react"
import PageShell from "../components/PageShell"
import PageHeader from "../components/PageHeader"
import Reveal from "../components/Reveal"
import { site } from "../lib/content"

export const metadata: Metadata = {
  title: "About",
  description:
    "Dobos Denis-Mihai, a computer science student in Iași, on how he got into programming and what he is working on now.",
}

const chapters = [
  {
    heading: "How it started",
    body: [
      "It started with a stubborn question about how any of this actually works. Not the polished version in a tutorial, but the layer underneath: what the machine is really doing when you press run.",
      "So I poked at programming and networking until things broke, then read enough to fix them. Small projects, a lot of trial and error, and slowly the picture filled in.",
    ],
  },
  {
    heading: "How I work",
    body: [
      "I like problems that resist a bit. Compilers, systems, anything where the answer is not on the first page of results. Writing the naive version first, watching it fall over, and then understanding why is usually where the real learning happens.",
      "I care about code somebody else can read six months later, including me.",
    ],
  },
  {
    heading: "Right now",
    body: [
      "Studying computer science at Alexandru Ioan Cuza University in Iași, building web apps and small utilities on the side, and steadily getting better at C++ and Python.",
      "Open to internships and to projects where I would be the least experienced person in the room.",
    ],
  },
]

const quickFacts = [
  { label: "Based in", value: "Iași, Romania" },
  { label: "Studying", value: "BSc Computer Science, UAIC" },
  { label: "Leaning into", value: "Compilers and backend work" },
  { label: "Off the clock", value: "Trails, and ranked Valve games" },
]

export default function About() {
  return (
    <PageShell>
      <PageHeader
        title="A student who kept asking why"
        lede="I am Dobos Denis-Mihai. I write software, take things apart to see how they hold together, and generally treat curiosity as a full-time job."
      />

      <section className="container">
        {chapters.map((chapter, i) => (
          <Reveal key={chapter.heading} delay={i}>
            <div className="grid gap-6 border-t border-border py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-20 lg:py-14">
              <h2 className="text-2xl font-medium tracking-tight">{chapter.heading}</h2>
              <div className="space-y-5">
                {chapter.body.map((paragraph) => (
                  <p key={paragraph} className="max-w-prose text-lg leading-relaxed text-subtle">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="container py-20 md:py-28">
        <dl className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
          {quickFacts.map((fact) => (
            <div key={fact.label} className="bg-surface p-7">
              <dt className="font-mono text-xs text-subtle">{fact.label}</dt>
              <dd className="mt-2.5 text-lg tracking-tight">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container pb-8">
        <Reveal>
          <div className="flex flex-col gap-8 border-t border-border pt-12 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-4xl font-semibold tracking-tightest md:text-5xl">
                Say hello
              </h2>
              <p className="mt-4 max-w-prose text-lg text-subtle">
                Questions, project ideas, or just want to argue about semicolons. The inbox
                is open.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-accent-foreground transition-transform duration-200 ease-out hover:-translate-y-[2px] active:translate-y-0"
              >
                Email me
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-border-strong px-6 py-3.5 text-sm font-medium transition-colors duration-200 hover:border-accent hover:text-accent"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </PageShell>
  )
}
