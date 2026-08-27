import type { ReactNode } from "react"
import Reveal from "./Reveal"

export default function PageHeader({
  title,
  lede,
  aside,
}: {
  title: string
  lede: string
  aside?: ReactNode
}) {
  return (
    <header className="container pb-14 pt-16 md:pb-20 md:pt-24">
      <Reveal>
        <h1 className="max-w-4xl text-balance text-5xl font-semibold leading-[1.05] tracking-tightest md:text-7xl">
          {title}
        </h1>
      </Reveal>

      <div className="mt-8 flex flex-col gap-6 border-t border-border pt-8 md:flex-row md:items-end md:justify-between">
        <Reveal delay={1}>
          <p className="max-w-prose text-lg leading-relaxed text-subtle">{lede}</p>
        </Reveal>
        {aside && <Reveal delay={2}>{aside}</Reveal>}
      </div>
    </header>
  )
}
