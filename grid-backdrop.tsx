'use client'

import { motion, useScroll, useTransform } from 'motion/react'

/**
 * Faint circuit-grid backdrop. The grid drifts slowly on its own and
 * parallaxes on scroll; a few "pulses" travel along the lines.
 */
export function GridBackdrop() {
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const fade = useTransform(scrollYProgress, [0, 0.35], [1, 0.45])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div style={{ y, opacity: fade }} className="absolute inset-[-20%]">
        <motion.div
          className="grid-lines absolute inset-0 opacity-[0.5]"
          animate={{ backgroundPosition: ['0px 0px', '64px 64px'] }}
          transition={{ duration: 40, repeat: Number.POSITIVE_INFINITY, ease: 'linear' }}
        />
      </motion.div>

      {/* travelling circuit pulses */}
      <svg className="absolute inset-0 h-full w-full opacity-60" preserveAspectRatio="none">
        <defs>
          <linearGradient id="pulse-h" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0" />
            <stop offset="50%" stopColor="var(--primary)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="pulse-v" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
            <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>

        <motion.rect
          y="128"
          height="1"
          width="220"
          fill="url(#pulse-h)"
          animate={{ x: ['-15%', '110%'] }}
          transition={{ duration: 11, repeat: Number.POSITIVE_INFINITY, ease: 'linear' }}
        />
        <motion.rect
          y="448"
          height="1"
          width="160"
          fill="url(#pulse-h)"
          animate={{ x: ['110%', '-15%'] }}
          transition={{ duration: 17, repeat: Number.POSITIVE_INFINITY, ease: 'linear', delay: 3 }}
        />
        <motion.rect
          x="256"
          width="1"
          height="180"
          fill="url(#pulse-v)"
          animate={{ y: ['-20%', '110%'] }}
          transition={{ duration: 14, repeat: Number.POSITIVE_INFINITY, ease: 'linear', delay: 1.5 }}
        />
      </svg>

      {/* horizon glows */}
      <div className="absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-primary/12 blur-[140px]" />
      <div className="absolute bottom-0 right-[10%] h-[380px] w-[560px] rounded-full bg-accent/8 blur-[140px]" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/40 to-background" />
    </div>
  )
}
