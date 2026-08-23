'use client'

import { ShieldCheck } from 'lucide-react'
import { motion } from 'motion/react'

const links = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Failure modes', href: '#failure-modes' },
  { label: 'Docs', href: '#cta' },
]

export function SiteNav() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl"
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-5"
      >
        <a href="#" className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-md border border-primary/40 bg-primary/15">
            <ShieldCheck className="size-4 text-primary" />
          </span>
          <span className="text-[15px] font-semibold tracking-tight">Sentinel</span>
          <span className="hidden rounded border border-border bg-secondary px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground sm:inline">
            beta
          </span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#cta"
            className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground sm:block"
          >
            Sign in
          </a>
          <a
            href="#cta"
            className="rounded-md bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground transition-all hover:brightness-110 hover:shadow-[0_0_24px_-4px_var(--primary)]"
          >
            Run a free scan
          </a>
        </div>
      </nav>
    </motion.header>
  )
}
