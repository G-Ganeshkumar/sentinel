'use client'

import { ArrowRight, Check, Loader2, ShieldCheck } from 'lucide-react'
import { motion } from 'motion/react'
import { useState, useTransition } from 'react'
import { Reveal } from '@/components/motion-primitives'
import { joinWaitlist } from '@/app/actions/waitlist'

export function CtaFooter() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [status, setStatus] = useState<string | null>(null)
  const [failed, setFailed] = useState(false)
  const [pending, startTransition] = useTransition()

  return (
    <footer id="cta" className="relative mx-auto w-full max-w-6xl px-5 pb-14 pt-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card/70 px-6 py-14 text-center backdrop-blur sm:px-12">
          <div className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-48 w-[70%] rounded-full bg-primary/20 blur-[100px]" />

          <p className="relative font-mono text-xs uppercase tracking-[0.2em] text-accent">
            Continuous integration for your agents
          </p>
          <h2 className="relative mt-5 text-balance text-3xl font-semibold tracking-[-0.02em] sm:text-[2.6rem] sm:leading-[1.1]">
            Know the score before your users do.
          </h2>
          <p className="relative mx-auto mt-4 max-w-lg text-pretty text-[15px] leading-relaxed text-muted-foreground">
            Point Sentinel at a staging endpoint and get a full reliability scorecard on your first
            agent in under ten minutes. No card, no sales call.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (!email.trim() || pending) return
              const data = new FormData()
              data.set('email', email)
              startTransition(async () => {
                const res = await joinWaitlist(data)
                setSent(res.ok)
                setFailed(!res.ok)
                setStatus(res.message)
              })
            }}
            className="relative mx-auto mt-9 flex w-full max-w-md flex-col gap-2.5 sm:flex-row"
          >
            <label htmlFor="cta-email" className="sr-only">
              Work email
            </label>
            <input
              id="cta-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="min-w-0 flex-1 rounded-md border border-input bg-background/70 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/25"
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              disabled={pending || sent}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-shadow hover:shadow-[0_0_36px_-6px_var(--primary)] disabled:opacity-80"
            >
              {pending ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Sending
                </>
              ) : sent ? (
                <>
                  <Check className="size-4" />
                  On the list
                </>
              ) : (
                <>
                  Run a free scan
                  <ArrowRight className="size-4" />
                </>
              )}
            </motion.button>
          </form>

          <p
            aria-live="polite"
            className={`relative mt-4 font-mono text-[11px] uppercase tracking-widest ${
              failed ? 'text-destructive' : sent ? 'text-accent' : 'text-muted-foreground'
            }`}
          >
            {status ?? 'SOC 2 Type II · SSO · self-hosted runners'}
          </p>
        </div>
      </Reveal>

      <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-border/70 pt-8 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <span className="flex size-7 items-center justify-center rounded-md border border-primary/40 bg-primary/15">
            <ShieldCheck className="size-3.5 text-primary" />
          </span>
          <span className="text-sm font-semibold tracking-tight">Sentinel</span>
          <span className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Sentinel Labs
          </span>
        </div>
        <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-xs text-muted-foreground">
          {['Docs', 'Changelog', 'Security', 'Status', 'Privacy'].map((l) => (
            <li key={l}>
              <a href="#" className="transition-colors hover:text-foreground">
                {l}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
