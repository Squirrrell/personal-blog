import type { Metadata } from "next"
import { Github } from "lucide-react"
import PageShell from "../components/PageShell"
import PageHeader from "../components/PageHeader"
import ProjectIndex from "../components/ProjectIndex"
import { projects, site } from "../lib/content"

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Things Dobos Denis-Mihai has built: a local paper-summarising web app, a small compiler, and a Python autoclicker.",
}

export default function Projects() {
  return (
    <PageShell>
      <PageHeader
        title="Things I have built"
        lede="University projects, tools I wanted for myself, and a few experiments that taught me more than they shipped. Every one of them is on GitHub."
        aside={
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-border-strong px-5 py-3 text-sm transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            <Github className="h-4 w-4" />
            @Squirrrell
          </a>
        }
      />

      <section className="container pb-8">
        <ProjectIndex projects={projects} />

        <p className="mt-10 max-w-prose text-sm leading-relaxed text-subtle">
          The LFAC project was built together with Munteanu Stefan. The rest are solo work,
          and more are on the way as coursework and curiosity allow.
        </p>
      </section>
    </PageShell>
  )
}
