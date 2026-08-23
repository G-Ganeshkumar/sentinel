'use client'

import { Reveal } from '@/components/motion-primitives'

const companies = [
  { name: 'Northwind', mono: false, hover: 'hover:text-primary' },
  { name: 'ledgerly', mono: true, hover: 'hover:text-accent' },
  { name: 'Cartograph', mono: false, hover: 'hover:text-foreground' },
  { name: 'halcyon.dev', mono: true, hover: 'hover:text-primary' },
  { name: 'Fieldwire', mono: false, hover: 'hover:text-accent' },
  { name: 'otterbase', mono: true, hover: 'hover:text-foreground' },
]

export function SocialProof() {
  return (
    <section className="border-y border-border/70 bg-card/30 py-14 backdrop-blur">
      <div className="mx-auto w-full max-w-6xl px-5">
        <Reveal>
          <blockquote className="mx-auto max-w-3xl text-balance text-center text-lg leading-relaxed sm:text-xl">
            &ldquo;We shipped an agent that quietly refunded{' '}
            <span className="text-destructive">$41k</span> in three days. Sentinel caught the same
            class of bug on the next release candidate before it merged.&rdquo;
          </blockquote>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mt-5 text-center font-mono text-[11.5px] uppercase tracking-widest text-muted-foreground">
            Priya Raghavan · Staff Engineer, Platform AI at Ledgerly
          </p>
        </Reveal>

        <Reveal delay={0.14}>
          <ul className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
            {companies.map((c) => (
              <li key={c.name}>
                <span
                  className={`cursor-default text-[17px] font-semibold tracking-tight text-muted-foreground/50 saturate-0 transition-all duration-300 hover:saturate-100 ${c.hover} ${
                    c.mono ? 'font-mono text-[15px] lowercase tracking-tighter' : ''
                  }`}
                >
                  {c.name}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
