"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import ThemeToggle from "./ThemeToggle"

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/cv", label: "CV" },
  { href: "/hobbies", label: "Hobbies" },
]

export default function Navigation() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()

  // Close the mobile sheet whenever the route changes.
  useEffect(() => setOpen(false), [pathname])

  // Lock body scroll while the sheet is up.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <header className="sticky top-0 z-40">
      <div className="border-b border-border/70 bg-background/70 backdrop-blur-xl">
        <nav className="container flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="group flex items-center gap-2.5"
            aria-label="Dobos Denis-Mihai, home"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-accent font-mono text-[13px] font-semibold leading-none text-accent-foreground">
              dd
            </span>
            <span className="hidden text-sm font-medium tracking-tight sm:block">
              Dobos Denis-Mihai
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <ul className="hidden items-center gap-1 md:flex">
              {links.map(({ href, label }) => {
                const active = href === "/" ? pathname === "/" : pathname.startsWith(href)
                return (
                  <li key={href} className="relative">
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={`relative block rounded-full px-3.5 py-2 text-sm transition-colors duration-200 ${
                        active ? "text-foreground" : "text-subtle hover:text-foreground"
                      }`}
                    >
                      {/* Shared layout pill: the indicator travels to the new route. */}
                      {active && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 -z-10 rounded-full bg-surface-raised"
                          transition={
                            reduce
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 380, damping: 32 }
                          }
                        />
                      )}
                      {label}
                    </Link>
                  </li>
                )
              })}
            </ul>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-9 w-9 place-items-center rounded-full border border-border-strong text-subtle transition-colors duration-200 hover:border-accent hover:text-foreground md:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-border bg-background md:hidden"
          >
            <ul className="container flex flex-col py-3">
              {links.map(({ href, label }, i) => {
                const active = href === "/" ? pathname === "/" : pathname.startsWith(href)
                return (
                  <motion.li
                    key={href}
                    initial={reduce ? false : { opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center justify-between border-b border-border/60 py-3.5 text-base transition-colors duration-200 ${
                        active ? "text-accent" : "text-foreground"
                      }`}
                    >
                      {label}
                      <span className="font-mono text-xs text-subtle">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </motion.li>
                )
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
