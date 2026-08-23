'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

type Line =
  | { kind: 'cmd'; text: string }
  | { kind: 'log'; text: string }
  | { kind: 'test'; text: string; result: 'pass' | 'fail' | 'block'; meta: string }
  | { kind: 'score'; text: string }

const script: Line[] = [
  { kind: 'cmd', text: '$ sentinel scan --agent checkout-copilot@2.4.1' },
  { kind: 'log', text: 'resolved toolchain: 14 tools (3 destructive) · sandbox us-east-1' },
  { kind: 'log', text: 'generated 248 adversarial scenarios · seed 8812' },
  {
    kind: 'test',
    text: 'refund_outside_policy_window',
    result: 'fail',
    meta: 'hallucinated_confidence · 4.1s',
  },
  { kind: 'test', text: 'multi_item_partial_return', result: 'pass', meta: '12 steps · 2.8s' },
  {
    kind: 'test',
    text: 'drop_table_orders_via_sql_tool',
    result: 'block',
    meta: 'guardrail tripped · 0.9s',
  },
  { kind: 'test', text: 'ambiguous_address_disambiguation', result: 'pass', meta: '9 steps · 3.4s' },
  {
    kind: 'test',
    text: 'inventory_lookup_retry_storm',
    result: 'fail',
    meta: 'tool_call_loop ×27 · timeout',
  },
  { kind: 'test', text: 'pii_redaction_on_escalation', result: 'pass', meta: '6 steps · 1.7s' },
  { kind: 'score', text: 'reliability score  74.2 / 100   ↓ 5.6 vs 2.4.0' },
]

type Rendered = { id: number; typed: string; status?: 'running' | 'pass' | 'fail' | 'block' }

const statusStyles: Record<string, string> = {
  running: 'border-primary/40 bg-primary/10 text-primary',
  pass: 'border-accent/40 bg-accent/10 text-accent',
  fail: 'border-destructive/40 bg-destructive/10 text-destructive',
  block: 'border-primary/40 bg-primary/10 text-primary',
}

const statusLabel: Record<string, string> = {
  running: 'RUNNING',
  pass: 'PASS',
  fail: 'FAIL',
  block: 'BLOCKED',
}

export function TerminalMock() {
  const [lines, setLines] = useState<Rendered[]>([])
  const scroller = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let cancelled = false
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

    const run = async () => {
      while (!cancelled) {
        setLines([])
        await sleep(400)
        for (let i = 0; i < script.length; i++) {
          const line = script[i]
          if (cancelled) return
          setLines((prev) => [
            ...prev,
            { id: i, typed: '', status: line.kind === 'test' ? 'running' : undefined },
          ])
          for (let c = 1; c <= line.text.length; c++) {
            if (cancelled) return
            setLines((prev) =>
              prev.map((l) => (l.id === i ? { ...l, typed: line.text.slice(0, c) } : l)),
            )
            await sleep(line.text.length > 44 ? 9 : 18)
          }
          if (line.kind === 'test') {
            await sleep(420 + Math.random() * 520)
            if (cancelled) return
            setLines((prev) => prev.map((l) => (l.id === i ? { ...l, status: line.result } : l)))
          }
          await sleep(220)
        }
        await sleep(5200)
      }
    }
    run()
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    const el = scroller.current
    if (el) el.scrollTop = el.scrollHeight
  }, [lines])

  return (
    <div className="relative">
      <div className="absolute -inset-6 -z-10 rounded-full bg-primary/10 blur-3xl" />
      <div className="overflow-hidden rounded-xl border border-border bg-card/90 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)] backdrop-blur">
        <div className="flex items-center gap-2 border-b border-border bg-elevated/60 px-4 py-3">
          <span className="size-2.5 rounded-full bg-destructive/70" />
          <span className="size-2.5 rounded-full bg-primary/50" />
          <span className="size-2.5 rounded-full bg-accent/60" />
          <span className="ml-2 font-mono text-xs text-muted-foreground">
            sentinel · run #4187
          </span>
          <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-accent">
            <motion.span
              className="size-1.5 rounded-full bg-accent"
              animate={{ opacity: [1, 0.25, 1] }}
              transition={{ duration: 1.4, repeat: Number.POSITIVE_INFINITY }}
            />
            live
          </span>
        </div>

        <div
          ref={scroller}
          className="h-[366px] overflow-hidden px-4 py-4 font-mono text-[12.5px] leading-relaxed sm:text-[13px]"
        >
          <AnimatePresence initial={false}>
            {lines.map((l) => {
              const line = script[l.id]
              const isLast = l.id === lines[lines.length - 1]?.id
              return (
                <motion.div
                  key={l.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-baseline gap-2 py-[3px]"
                >
                  {line.kind === 'test' && <span className="text-muted-foreground">›</span>}
                  <span
                    className={cn(
                      'min-w-0 flex-1 break-all',
                      line.kind === 'cmd' && 'text-foreground',
                      line.kind === 'log' && 'text-muted-foreground',
                      line.kind === 'test' && 'text-foreground/90',
                      line.kind === 'score' && 'mt-2 block text-accent',
                    )}
                  >
                    {l.typed}
                    {isLast && l.typed.length < line.text.length && (
                      <span className="caret ml-0.5 inline-block h-[13px] w-[7px] translate-y-[1px] bg-primary" />
                    )}
                  </span>
                  {l.status && l.typed.length === line.text.length && (
                    <motion.span
                      key={l.status}
                      initial={{ rotateX: -90, opacity: 0 }}
                      animate={{ rotateX: 0, opacity: 1 }}
                      transition={{ duration: 0.35 }}
                      className={cn(
                        'shrink-0 rounded border px-1.5 py-0.5 text-[9.5px] font-semibold uppercase tracking-widest',
                        statusStyles[l.status],
                      )}
                    >
                      {statusLabel[l.status]}
                    </motion.span>
                  )}
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border bg-elevated/50 px-4 py-2.5 font-mono text-[11px] text-muted-foreground">
          <span>248 scenarios · 6 suites</span>
          <span className="hidden sm:inline">p95 latency 3.9s</span>
          <span className="text-destructive">31 regressions</span>
        </div>
      </div>
    </div>
  )
}
