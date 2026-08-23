'use client'

import { ArrowRight, PlayCircle } from 'lucide-react'
import { motion } from 'motion/react'
import { TerminalMock } from '@/components/terminal-mock'

const stats = [
  { value: '248', label: 'scenarios per scan' },
  { value: '11', label: 'failure classes' },
  { value: '9s', label: 'median replay' },
]

export function Hero() {
  return (
    <section className="relative mx-auto w-full max-w-6xl px-5 pb-20 pt-16 sm:pt-24">
      <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_1fr] lg:gap-12">
        <div>
          <motion.a
            href="#problem"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 py-1.5 pl-1.5 pr-3.5 text-xs text-muted-foreground backdrop-blur transition-colors hover:border-primary/50 hover:text-foreground"
          >
            <span className="rounded-full bg-primary/15 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-primary">
              new
            </span>
            Guardrail testing for destructive tool calls
            <ArrowRight className="size-3.5" />
          </motion.a>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-pretty text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-[3.4rem]"
          >
            Ship AI agents that don&apos;t break in production.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-base"
          >
            Roughly <span className="text-foreground">70% of agent tasks fail</span> once they leave
            the demo and meet real users, real tools, and real edge cases. Sentinel generates
            adversarial scenarios, replays them in a sandbox, classifies every failure mode, and
            scores each version before it ever touches a customer.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <motion.a
              href="#cta"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-shadow hover:shadow-[0_0_36px_-6px_var(--primary)]"
            >
              Run a free scan
              <ArrowRight className="size-4" />
            </motion.a>
            <motion.a
              href="#dashboard"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-md border border-border bg-card/70 px-5 py-3 text-sm font-medium backdrop-blur transition-colors hover:border-accent/50 hover:text-accent"
            >
              <PlayCircle className="size-4" />
              See it in action
            </motion.a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 flex flex-wrap gap-x-10 gap-y-5 border-t border-border/70 pt-6"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="font-mono text-xl font-semibold tracking-tight text-foreground">
                  {s.value}
                </dt>
                <dd className="mt-0.5 text-xs uppercase tracking-wider text-muted-foreground">
                  {s.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <TerminalMock />
        </motion.div>
      </div>
    </section>
  )
}
