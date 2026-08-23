'use client'

import { motion } from 'motion/react'
import { CountUp, Reveal, useInViewOnce } from '@/components/motion-primitives'

const points: { stat: number; suffix: string; decimals?: number; label: string }[] = [
  {
    stat: 27,
    suffix: '%',
    label: 'of production incidents trace back to a tool call the agent should never have made.',
  },
  {
    stat: 3.4,
    suffix: '×',
    decimals: 1,
    label: 'more failures once concurrency crosses 500 sessions than in single-user testing.',
  },
  {
    stat: 11,
    suffix: ' days',
    label: 'median time to detect silent goal drift without automated replay.',
  },
]

// failure rate (%) vs. deployment scale (concurrent sessions)
const series = [
  { x: 0, y: 12 },
  { x: 1, y: 19 },
  { x: 2, y: 24 },
  { x: 3, y: 38 },
  { x: 4, y: 44 },
  { x: 5, y: 57 },
  { x: 6, y: 63 },
  { x: 7, y: 70 },
]
const W = 460
const H = 190
const maxY = 80

const pt = (d: { x: number; y: number }) => ({
  px: (d.x / (series.length - 1)) * (W - 40) + 32,
  py: H - 26 - (d.y / maxY) * (H - 52),
})

const linePath = series
  .map((d, i) => {
    const { px, py } = pt(d)
    return `${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`
  })
  .join(' ')

const areaPath = `${linePath} L${pt(series[series.length - 1]).px.toFixed(1)},${H - 26} L${pt(series[0]).px.toFixed(1)},${H - 26} Z`

export function ProblemSection() {
  const [ref, inView] = useInViewOnce<HTMLDivElement>('-100px')

  return (
    <section id="problem" className="mx-auto w-full max-w-6xl px-5 py-24">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              The reliability gap
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="mt-5 text-balance text-3xl font-semibold leading-[1.1] tracking-[-0.02em] sm:text-4xl">
              <span className="text-primary">
                <CountUp to={70} suffix="%" />
              </span>{' '}
              of agent tasks fail in the real world.
            </h2>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
              Demos are single-path. Production is adversarial: partial data, flaky tools, users who
              change their mind mid-task, and permissions the agent was never meant to touch. Unit
              tests and vibe checks don&apos;t catch any of it.
            </p>
          </Reveal>

          <dl className="mt-10 divide-y divide-border/70 border-y border-border/70">
            {points.map((p, i) => (
              <Reveal key={p.label} delay={0.18 + i * 0.07}>
                <div className="flex items-baseline gap-5 py-4">
                  <dt className="w-24 shrink-0 font-mono text-xl font-semibold tracking-tight text-accent">
                    <CountUp to={p.stat} suffix={p.suffix} decimals={p.decimals ?? 0} />
                  </dt>
                  <dd className="text-sm leading-relaxed text-muted-foreground">{p.label}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>

        <Reveal delay={0.1}>
          <figure
            ref={ref}
            className="rounded-xl border border-border bg-card/70 p-5 backdrop-blur transition-colors hover:border-primary/40"
          >
            <figcaption className="flex items-baseline justify-between gap-3">
              <span className="text-sm font-medium">Failure rate vs. deployment scale</span>
              <span className="font-mono text-[11px] text-muted-foreground">
                agent: support-triage@1.9
              </span>
            </figcaption>

            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="mt-4 w-full"
              role="img"
              aria-label="Line chart showing agent failure rate rising from 12 percent at low concurrency to 70 percent at 5,000 concurrent sessions."
            >
              <defs>
                <linearGradient id="area-fill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
                </linearGradient>
              </defs>

              {[0, 20, 40, 60, 80].map((g) => {
                const y = H - 26 - (g / maxY) * (H - 52)
                return (
                  <g key={g}>
                    <line
                      x1="32"
                      x2={W - 8}
                      y1={y}
                      y2={y}
                      stroke="var(--border)"
                      strokeDasharray="3 5"
                    />
                    <text x="0" y={y + 3.5} fill="var(--muted-foreground)" fontSize="9">
                      {g}%
                    </text>
                  </g>
                )
              })}

              <motion.path
                d={areaPath}
                fill="url(#area-fill)"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.8, delay: 1 }}
              />
              <motion.path
                d={linePath}
                fill="none"
                stroke="var(--primary)"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={inView ? { pathLength: 1 } : {}}
                transition={{ duration: 1.6, ease: 'easeInOut' }}
              />
              {series.map((d, i) => {
                const { px, py } = pt(d)
                return (
                  <motion.circle
                    key={d.x}
                    cx={px}
                    cy={py}
                    r={i === series.length - 1 ? 4 : 2.5}
                    fill={i === series.length - 1 ? 'var(--destructive)' : 'var(--primary)'}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.2 + i * 0.18 }}
                  />
                )
              })}
              {['10', '100', '1k', '5k'].map((label, i) => (
                <text
                  key={label}
                  x={32 + (i / 3) * (W - 40)}
                  y={H - 8}
                  fill="var(--muted-foreground)"
                  fontSize="9"
                  textAnchor={i === 3 ? 'end' : 'middle'}
                >
                  {label}
                </text>
              ))}
            </svg>

            <p className="mt-3 border-t border-border/70 pt-3 font-mono text-[11px] leading-relaxed text-muted-foreground">
              concurrent sessions → observed task failure rate. Sampled across 42 deployed agents.
            </p>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
