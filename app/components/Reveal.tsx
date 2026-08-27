"use client"

import { motion, useReducedMotion } from "motion/react"
import type { ReactNode } from "react"

type RevealProps = {
  children: ReactNode
  /** Stagger position within a group. Each step adds 60ms. */
  delay?: number
  className?: string
  as?: "div" | "li" | "section" | "span"
}

/**
 * Scroll-reveal primitive. Content enters once as it comes into view, which
 * gives each section a moment of its own instead of dumping the page at you.
 * Collapses to a plain static render under prefers-reduced-motion.
 */
export default function Reveal({ children, delay = 0, className, as = "div" }: RevealProps) {
  const reduce = useReducedMotion()
  const Tag = motion[as]

  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay: delay * 0.06, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Tag>
  )
}
