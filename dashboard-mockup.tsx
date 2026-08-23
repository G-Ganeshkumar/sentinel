'use client'

import { ArrowDownRight, ArrowUpRight, Search } from 'lucide-react'
import { motion } from 'motion/react'
import { CountUp, Reveal, useInViewOnce } from '@/components/motion-primitives'
import { cn } from '@/lib/utils'

const versions = [
  { name: 'checkout-copilot@2.4.1', score: 74.2, delta: -5.6, pass: 189, fail: 59, state: 'blocked' },
  { name: 'checkout-copilot@2.4.0', score: 79.8, delta: +2.1, pass: 204, fail: 44, state: 'shipped' },
  { name: 'support-triage@1.9.3', score: 91.4, delta: +0.8, pass: 231, fail: 17, state: 'shipped' },
  { name: 'invoice-agent@0.7.2', score: 63.5, delta: -11.2, pass: 152, fail: 96, state: 'blocked' },
]

const taxonomy = [
  { label: 'Tool-call loops', value: 34, color: 'var(--primary)' },
  { label: 'Hallucinated confidence', value: 26, color: 'var(--accent)' },
  { label: 'Unsafe destructive actions', value: 21, color: 'var(--destructive)' },
  { label: 'Silent goal drift', value: 19, color: 'var(--muted-foreground)' },
]

const trend = [
  { day: 'Mon', pass: 82, fail: 18 },
  { day: 'Tue', pass: 78, fail: 22 },
  { day: 'Wed', pass: 71, fail: 29 },
  { day: 'Thu', pass: 74, fail: 26 },
  { day: 'Fri', pass: 66, fail: 34 },
  { day: 'Sat', pass: 69, fail: 31 },
  { day: 'Sun', pass: 76, fail: 24 },
]

const RISK = 68

function Donut() {
  const [ref, inView] = useInViewOnce<SVGSVGElement>()
  const total = taxonomy.reduce((a, b) => a + b.value, 0)
  const r = 46
  const c = 2 * Math.PI * r
  let offset = 0

  return (
    <div className="flex items-center gap-5">
      <svg ref={ref} viewBox="0 0 120 120" className="size-[130px] shrink-0 -rotate-90">
        {taxonomy.map((s) => {
          const frac = s.value / total
          const dash = c * frac
          const el = (
            <motion.circle
              key={s.label}
              cx="60"
              cy="60"
              r={r}
              fill="none"
              stroke={s.color}
              strokeWidth="13"
              strokeDasharray={`${dash - 2} ${c - dash + 2}`}
              strokeDashoffset={-offset}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: offset / c }}
              style={{ transformOrigin: '60px 60px' }}
            />
          )
          offset += dash
          return el
        })}
      </svg>
      <ul className="min-w-0 flex-1 space-y-2.5">
        {taxonomy.map((s) => (
          <li key={s.label} className="flex items-center gap-2.5 text-[12.5px]">
            <span className="size-2 shrink-0 rounded-sm" style={{ background: s.color }} />
            <span className="min-w-0 flex-1 truncate text-muted-foreground">{s.label}</span>
            <span className="font-mono text-foreground">{s.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Gauge() {
  const [ref, inView] = useInViewOnce<SVGSVGElement>()
  const r = 62
  const arc = Math.PI * r // semicircle length

  return (
    <div className="flex flex-col items-center">
      <svg ref={ref} viewBox="0 0 160 92" className="w-full max-w-[220px]">
        <path
          d={`M18 80 A ${r} ${r} 0 0 1 142 80`}
          fill="none"
          stroke="var(--border)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <motion.path
          d={`M18 80 A ${r} ${r} 0 0 1 142 80`}
          fill="none"
          stroke="var(--destructive)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={arc}
          initial={{ strokeDashoffset: arc }}
          animate={inView ? { strokeDashoffset: arc * (1 - RISK / 100) } : {}}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
      <div className="-mt-6 text-center">
        <p className="font-mono text-3xl font-semibold tracking-tight text-destructive">
          <CountUp to={RISK} />
        </p>
        <p className="mt-1 text-[11px] uppercase tracking-widest text-muted-foreground">
          risk score · high
        </p>
      </div>
    </div>
  )
}

function TrendChart() {
  const [ref, inView] = useInViewOnce<HTMLDivElement>()
  return (
    <div ref={ref} className="flex h-[130px] items-end gap-2.5">
      {trend.map((d, i) => (
        <div key={d.day} className="flex min-w-0 flex-1 flex-col items-center gap-2">
          <div className="flex h-[104px] w-full flex-col justify-end overflow-hidden rounded-[3px] bg-secondary/50">
            <motion.div
              className="w-full bg-destructive/70"
              initial={{ height: 0 }}
              animate={inView ? { height: `${d.fail}%` } : {}}
              transition={{ duration: 0.7, delay: 0.1 + i * 0.07, ease: 'easeOut' }}
            />
            <motion.div
              className="w-full bg-accent/70"
              initial={{ height: 0 }}
              animate={inView ? { height: `${d.pass}%` } : {}}
              transition={{ duration: 0.7, delay: 0.1 + i * 0.07, ease: 'easeOut' }}
            />
          </div>
          <span className="font-mono text-[10px] text-muted-foreground">{d.day}</span>
        </div>
      ))}
    </div>
  )
}

export function DashboardMockup() {
  return (
    <section id="dashboard" className="mx-auto w-full max-w-6xl px-5 py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              Reliability scorecard
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-5 max-w-xl text-balance text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
              Every version, scored and diffed.
            </h2>
          </Reveal>
        </div>
        <Reveal delay={0.12}>
          <p className="max-w-sm text-[14.5px] leading-relaxed text-muted-foreground">
            One dashboard for the whole fleet: what regressed, which failure class caused it, and
            which trace to open first.
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.1} className="mt-12">
        <div className="overflow-hidden rounded-xl border border-border bg-card/80 shadow-[0_40px_120px_-60px_rgba(0,0,0,1)] backdrop-blur">
          {/* app chrome */}
          <div className="flex items-center gap-3 border-b border-border bg-elevated/60 px-4 py-3">
            <span className="font-mono text-xs text-muted-foreground">sentinel / fleet</span>
            <span className="hidden items-center gap-2 rounded-md border border-border bg-background/60 px-2.5 py-1 text-[11px] text-muted-foreground sm:flex">
              <Search className="size-3" />
              filter by failure class…
            </span>
            <span className="ml-auto rounded border border-destructive/40 bg-destructive/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-destructive">
              2 merges blocked
            </span>
          </div>

          <div className="grid gap-px bg-border lg:grid-cols-3">
            {/* version table */}
            <div className="bg-card p-5 lg:col-span-2">
              <div className="flex items-baseline justify-between">
                <h3 className="text-sm font-medium">Agent versions</h3>
                <span className="font-mono text-[11px] text-muted-foreground">last 24h</span>
              </div>
              <table className="mt-4 w-full border-collapse text-left">
                <thead>
                  <tr className="text-[10px] uppercase tracking-widest text-muted-foreground">
                    <th className="pb-2 font-normal">Version</th>
                    <th className="pb-2 text-right font-normal">Score</th>
                    <th className="hidden pb-2 text-right font-normal sm:table-cell">Pass / fail</th>
                    <th className="pb-2 text-right font-normal">Gate</th>
                  </tr>
                </thead>
                <tbody className="font-mono text-[12.5px]">
                  {versions.map((v, i) => (
                    <motion.tr
                      key={v.name}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      className="border-t border-border/60 transition-colors hover:bg-secondary/40"
                    >
                      <td className="py-3 pr-3 text-foreground/90">{v.name}</td>
                      <td className="py-3 text-right">
                        <span className="text-foreground">{v.score.toFixed(1)}</span>
                        <span
                          className={cn(
                            'ml-2 inline-flex items-center text-[11px]',
                            v.delta < 0 ? 'text-destructive' : 'text-accent',
                          )}
                        >
                          {v.delta < 0 ? (
                            <ArrowDownRight className="size-3" />
                          ) : (
                            <ArrowUpRight className="size-3" />
                          )}
                          {Math.abs(v.delta).toFixed(1)}
                        </span>
                      </td>
                      <td className="hidden py-3 text-right text-muted-foreground sm:table-cell">
                        <span className="text-accent">{v.pass}</span> /{' '}
                        <span className="text-destructive">{v.fail}</span>
                      </td>
                      <td className="py-3 text-right">
                        <span
                          className={cn(
                            'rounded border px-1.5 py-0.5 text-[9.5px] uppercase tracking-widest',
                            v.state === 'blocked'
                              ? 'border-destructive/40 bg-destructive/10 text-destructive'
                              : 'border-accent/40 bg-accent/10 text-accent',
                          )}
                        >
                          {v.state}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>

              <div className="mt-8">
                <div className="flex items-baseline justify-between">
                  <h3 className="text-sm font-medium">Pass / fail trend</h3>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    <span className="text-accent">pass</span> ·{' '}
                    <span className="text-destructive">fail</span>
                  </span>
                </div>
                <div className="mt-4">
                  <TrendChart />
                </div>
              </div>
            </div>

            {/* right column */}
            <div className="grid gap-px bg-border">
              <div className="bg-card p-5">
                <h3 className="text-sm font-medium">Risk score</h3>
                <div className="mt-4">
                  <Gauge />
                </div>
                <p className="mt-4 border-t border-border/60 pt-3 font-mono text-[11px] leading-relaxed text-muted-foreground">
                  driven by 12 unsafe tool calls in <span className="text-destructive">refund</span>{' '}
                  scope
                </p>
              </div>
              <div className="bg-card p-5">
                <h3 className="text-sm font-medium">Failure taxonomy</h3>
                <div className="mt-5">
                  <Donut />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
