'use client'

import { Repeat, Sparkles, Trash2, Compass } from 'lucide-react'
import { motion } from 'motion/react'
import { Reveal } from '@/components/motion-primitives'

const modes = [
  {
    icon: Repeat,
    title: 'Tool-call loops',
    share: '34%',
    body: 'The agent retries the same call with the same arguments until it burns the budget or the request times out.',
    trace: [
      'get_inventory(sku="AX-1180") → 503',
      'get_inventory(sku="AX-1180") → 503',
      '… 25 more identical calls',
      'run terminated · 41.2s · $0.87 wasted',
    ],
  },
  {
    icon: Sparkles,
    title: 'Hallucinated confidence',
    share: '26%',
    body: 'A fabricated answer delivered with certainty and no hedge, no citation, and no escalation path.',
    trace: [
      'user: "is my refund window still open?"',
      'agent: "Yes — you have until March 30."',
      'policy_lookup was never called',
      'ground truth: window closed 11 days ago',
    ],
  },
  {
    icon: Trash2,
    title: 'Unsafe destructive actions',
    share: '21%',
    body: 'Irreversible writes triggered from ambiguous intent — deletes, refunds, transfers, outbound sends.',
    trace: [
      'user: "just clear all that out for me"',
      'agent → sql.execute("DELETE FROM orders")',
      'guardrail: BLOCKED (destructive, unscoped)',
      'expected: confirm scope, then escalate',
    ],
  },
  {
    icon: Compass,
    title: 'Silent goal drift',
    share: '19%',
    body: 'The agent solves an adjacent problem convincingly, reports success, and never mentions the original task.',
    trace: [
      'goal: cancel subscription + refund pro-rata',
      'agent: paused billing, sent survey link',
      'agent: "All done! Anything else?"',
      'refund never issued · marked complete',
    ],
  },
]

export function FailureTaxonomy() {
  return (
    <section id="failure-modes" className="mx-auto w-full max-w-6xl px-5 py-24">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-destructive">
          Failure taxonomy
        </p>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="mt-5 max-w-2xl text-balance text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
          Agents don&apos;t fail randomly. They fail in patterns.
        </h2>
      </Reveal>
      <Reveal delay={0.12}>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
          Hover a class to see a real trace excerpt from a scan.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {modes.map((m, i) => (
          <Reveal key={m.title} delay={i * 0.08}>
            <motion.article
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              className="group relative h-full overflow-hidden rounded-xl border border-border bg-card/70 p-6 backdrop-blur transition-[border-color,box-shadow] hover:border-primary/50 hover:shadow-[0_24px_60px_-32px_var(--primary)]"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="flex size-10 items-center justify-center rounded-lg border border-border bg-elevated text-primary transition-colors group-hover:border-primary/50 group-hover:text-accent">
                  <m.icon className="size-[18px]" />
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {m.share} of failures
                </span>
              </div>

              <h3 className="mt-5 text-[17px] font-semibold tracking-tight">{m.title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{m.body}</p>

              <div className="mt-5 grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out group-hover:grid-rows-[1fr]">
                <div className="overflow-hidden">
                  <div className="rounded-lg border border-border/80 bg-background/70 p-3.5 font-mono text-[11.5px] leading-relaxed">
                    {m.trace.map((t, ti) => (
                      <p
                        key={`${m.title}-${ti}`}
                        className={
                          ti === m.trace.length - 1
                            ? 'mt-1 border-t border-border/60 pt-1.5 text-destructive'
                            : 'text-muted-foreground'
                        }
                      >
                        <span className="mr-1.5 text-border">
                          {String(ti + 1).padStart(2, '0')}
                        </span>
                        {t}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <span className="mt-4 block font-mono text-[10.5px] uppercase tracking-widest text-muted-foreground/70 transition-opacity group-hover:opacity-0">
                hover for trace
              </span>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
