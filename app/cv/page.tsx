import type { Metadata } from "next"
import { Download } from "lucide-react"
import PageShell from "../components/PageShell"
import PageHeader from "../components/PageHeader"
import Reveal from "../components/Reveal"
import { education, experience, site, skillGroups } from "../lib/content"

export const metadata: Metadata = {
  title: "CV",
  description: "Education, experience and technical skills of Dobos Denis-Mihai.",
}

export default function CV() {
  return (
    <PageShell>
      <PageHeader
        title="Curriculum vitae"
        lede="Where I have studied, what I have been building, and the tools I actually reach for. The full PDF is a click away."
        aside={
          <a
            href={site.cv}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-accent-foreground transition-transform duration-200 ease-out hover:-translate-y-[2px] active:translate-y-0"
          >
            <Download className="h-4 w-4" />
            Download CV
          </a>
        }
      />

      {/* Experience: a rail, so the dates read as a timeline rather than a table. */}
      <section className="container">
        <h2 className="text-4xl font-semibold tracking-tightest md:text-5xl">Experience</h2>
        <div className="mt-10 border-l border-border pl-7 md:pl-10">
          {experience.map((entry, i) => (
            <Reveal key={entry.title} delay={i}>
              <article className="relative">
                <span
                  aria-hidden
                  className="absolute -left-[33px] top-2 h-2.5 w-2.5 rounded-full bg-accent md:-left-[45px]"
                />
                <p className="font-mono text-sm text-accent">{entry.period}</p>
                <h3 className="mt-3 text-2xl font-medium tracking-tight md:text-3xl">
                  {entry.title}
                </h3>
                <p className="mt-1 text-subtle">{entry.org}</p>
                <ul className="mt-6 space-y-3">
                  {entry.points.map((point) => (
                    <li
                      key={point}
                      className="max-w-prose text-lg leading-relaxed text-subtle"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Education: three cards, stepped down so the sequence reads left to right. */}
      <section className="container py-20 md:py-28">
        <h2 className="text-4xl font-semibold tracking-tightest md:text-5xl">Education</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {education.map((entry, i) => (
            <Reveal
              key={entry.degree + entry.period}
              delay={i}
              className={i === 1 ? "md:mt-10" : i === 2 ? "md:mt-20" : undefined}
            >
              <article className="flex h-full flex-col rounded-2xl border border-border bg-surface p-7">
                <p className="font-mono text-sm text-subtle">{entry.period}</p>
                <h3 className="mt-4 text-xl font-medium leading-snug tracking-tight">
                  {entry.degree}
                </h3>
                <p className="mt-auto pt-4 text-sm leading-relaxed text-subtle">
                  {entry.school}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Skills: grouped into three clusters instead of one long hairline list. */}
      <section className="container pb-8">
        <h2 className="text-4xl font-semibold tracking-tightest md:text-5xl">Skills</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {skillGroups.map((group, i) => (
            <Reveal key={group.label} delay={i}>
              <div className="border-t border-border pt-6">
                <h3 className="text-lg font-medium tracking-tight">{group.label}</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-border bg-surface px-4 py-1.5 font-mono text-sm text-subtle"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </PageShell>
  )
}
