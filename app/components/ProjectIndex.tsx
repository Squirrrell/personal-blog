"use client"

import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react"
import type { Project } from "../lib/content"

/**
 * Index-style project list. Hovering a row lifts its title and floats the
 * screenshot next to the cursor, so you can scan titles fast and still see
 * what each thing looks like. Cursor position rides motion values, never
 * React state, so it does not re-render on every pointer frame.
 */
export default function ProjectIndex({ projects }: { projects: Project[] }) {
  const [hovered, setHovered] = useState<number | null>(null)
  const [mounted, setMounted] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => setMounted(true), [])

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 170, damping: 22, mass: 0.5 })
  const springY = useSpring(y, { stiffness: 170, damping: 22, mass: 0.5 })

  const active = hovered !== null ? projects[hovered] : null

  return (
    <>
      {/* Desktop: index rows with a cursor-following preview. */}
      <div
        className="hidden md:block"
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return
          x.set(e.clientX + 28)
          y.set(e.clientY - 110)
        }}
        onPointerLeave={() => setHovered(null)}
      >
        <ul className="border-t border-border">
          {projects.map((project, i) => (
            <li key={project.slug}>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                onPointerEnter={() => setHovered(i)}
                onFocus={() => setHovered(i)}
                onBlur={() => setHovered(null)}
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-8 border-b border-border py-9 transition-opacity duration-300"
                style={{
                  opacity: hovered === null || hovered === i ? 1 : 0.38,
                }}
              >
                <span className="font-mono text-sm text-subtle transition-colors duration-300 group-hover:text-accent">
                  _{String(i + 1).padStart(2, "0")}
                </span>

                <div className="min-w-0">
                  <h2 className="text-3xl font-medium tracking-tight transition-transform duration-500 ease-out group-hover:translate-x-2 lg:text-4xl">
                    {project.title}
                  </h2>
                  <p className="mt-2 max-w-prose text-sm leading-relaxed text-subtle transition-transform duration-500 ease-out group-hover:translate-x-2">
                    {project.blurb}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2 transition-transform duration-500 ease-out group-hover:translate-x-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-border px-3 py-1 font-mono text-xs text-subtle"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-border-strong text-subtle transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
                  <ArrowUpRight className="h-5 w-5" />
                  <span className="sr-only">Open {project.title} on GitHub</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

      </div>

      {/* Portalled to body: a `fixed` element inside an animated (transformed)
          ancestor would be positioned against that ancestor instead of the viewport. */}
      {mounted &&
        !reduce &&
        createPortal(
          <AnimatePresence>
            {active && (
              <motion.div
                key={active.slug}
                style={{ x: springX, y: springY }}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none fixed left-0 top-0 z-30 hidden h-[220px] w-[320px] overflow-hidden rounded-2xl border border-border bg-surface-raised shadow-panel lg:block"
              >
                <Image
                  src={active.image}
                  alt=""
                  fill
                  sizes="320px"
                  className="object-contain p-5"
                />
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}

      {/* Mobile: the preview has nowhere to float, so the image comes inline. */}
      <ul className="grid gap-5 md:hidden">
        {projects.map((project, i) => (
          <li key={project.slug}>
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block overflow-hidden rounded-2xl border border-border bg-surface"
            >
              <div className="relative h-44 w-full bg-surface-raised">
                <Image
                  src={project.image}
                  alt=""
                  fill
                  sizes="100vw"
                  className="object-contain p-6"
                />
              </div>
              <div className="p-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="text-xl font-medium tracking-tight">{project.title}</h2>
                  <span className="font-mono text-xs text-subtle">
                    _{String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-subtle">{project.blurb}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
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
          </li>
        ))}
      </ul>
    </>
  )
}
