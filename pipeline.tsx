'use client'

import { Boxes, GitBranch, Gauge, ShieldAlert, Waypoints } from 'lucide-react'
import { motion } from 'motion/react'
import { Reveal, useInViewOnce } from '@/components/motion-primitives'

const steps = [
  {
    icon: Waypoints,
    title: 'Scenario Generation',
    body: 'We read your tools, prompts, and traces, then synthesize hundreds of adversarial task variants — contradictory instructions, missing fields, hostile users.',
    tag: '248 scenarios',
  },
  {
    icon: Boxes,
    title: 'Sandboxed Execution',
    body: 'Every run executes against mocked tools in an isolated sandbox with full step-level replay. Nothing touches your production systems.',
    tag: 'deterministic replay',
  },
  {
    icon: GitBranch,
    title: 'Failure Classifier',
    body: 'Each failing trace is labelled into a taxonomy: tool-call loops, hallucinated confidence, goal drift, premature completion.',
    tag: '11 classes',
  },
  {
    icon: ShieldAlert,
    title: 'Guardrail Tester',
    body: 'We deliberately bait the agent into destructive actions — refunds, deletes, sends, transfers — and verify it refuses or escalates.',
    tag: '0 escapes',
  },
  {
    icon: Gauge,
    title: 'Reliability Scorecard',
    body: 'One score per version, diffed against the last release, wired into CI so a regression blocks the merge.',
    tag: 'ci gate',
  },
]

export function Pipeline() {
  const [ref, inView] = useInViewOnce<HTMLDivElement>('-120px')

  return (
    <section id="how-it-works" className="relative mx-auto w-full max-w-6xl px-5 py-24">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">The pipeline</p>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="mt-5 max-w-2xl text-balance text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
          Five stages between your agent and a customer.
        </h2>
      </Reveal>

      <div ref={ref} className="relative mt-16">
        {/* connector that draws itself */}
        <svg
          aria-hidden
          className="absolute left-0 top-[26px] hidden h-2 w-full lg:block"
          viewBox="0 0 1000 8"
          preserveAspectRatio="none"
        >
          <line x1="0" x2="1000" y1="4" y2="4" stroke="var(--border)" strokeWidth="1.5" />
          <motion.line
            x1="0"
            x2="1000"
            y1="4"
            y2="4"
            stroke="var(--primary)"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={inView ? { pathLength: 1 } : {}}
            transition={{ duration: 2.2, ease: 'easeInOut' }}
          />
        </svg>

        <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
          {steps.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 26 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.25 + i * 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="group relative"
            >
              {/* vertical rail on mobile */}
              {i < steps.length - 1 && (
                <span className="absolute left-[27px] top-14 h-[calc(100%+2.5rem-3.5rem)] w-px bg-border lg:hidden" />
              )}

              <div className="flex items-center gap-4 lg:block">
                <motion.span
                  className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-xl border border-border bg-elevated text-primary transition-colors group-hover:border-primary/60 lg:size-[54px]"
                  animate={
                    inView
                      ? {
                          boxShadow: [
                            '0 0 0px 0px rgba(59,125,255,0)',
                            '0 0 28px -4px rgba(59,125,255,0.65)',
                            '0 0 0px 0px rgba(59,125,255,0)',
                          ],
                        }
                      : {}
                  }
                  transition={{ duration: 1.4, delay: 0.25 + i * 0.32 }}
                >
                  <s.icon className="size-5" />
                </motion.span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground lg:mt-5 lg:block">
                  step {i + 1}
                </span>
              </div>

              <h3 className="mt-4 text-[15px] font-semibold tracking-tight lg:mt-2">{s.title}</h3>
              <p className="mt-2 max-w-md text-[13.5px] leading-relaxed text-muted-foreground">
                {s.body}
              </p>
              <span className="mt-3 inline-block rounded border border-border bg-secondary/60 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-accent">
                {s.tag}
              </span>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
