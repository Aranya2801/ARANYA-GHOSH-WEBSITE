'use client'
import Link from 'next/link'
import { Mail } from 'lucide-react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ACCENT, type Accent } from '@/components/ui'
import { cn } from '@/lib/utils'

export interface World {
  href: string
  title: string
  tagline: string
  desc: string
  accent: Accent
}

export interface Result {
  label: string
  value: string
  detail?: string
  rank?: boolean
}

function WorldCard({ world }: { world: World }) {
  const still = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), { stiffness: 200, damping: 20 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-4, 4]), { stiffness: 200, damping: 20 })

  return (
    <motion.div
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={(e) => {
        if (still || e.pointerType !== 'mouse') return
        const r = e.currentTarget.getBoundingClientRect()
        mx.set((e.clientX - r.left) / r.width - 0.5)
        my.set((e.clientY - r.top) / r.height - 0.5)
      }}
      onPointerLeave={() => {
        mx.set(0)
        my.set(0)
      }}
    >
      <Link
        href={world.href}
        className={cn(
          'block h-full border border-line/15 border-t-2 border-t-transparent bg-bg-2 p-6 transition-colors',
          ACCENT[world.accent].hoverBorderT
        )}
      >
        <h2 className="font-serif text-2xl font-bold text-strong">{world.title}</h2>
        <p className="mt-1 text-sm text-ink">{world.tagline}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{world.desc}</p>
      </Link>
    </motion.div>
  )
}

export default function Hero({
  name,
  tagline,
  blurb,
  email,
  results,
  worlds,
}: {
  name: string
  tagline: string
  blurb: string
  email: string
  results: Result[]
  worlds: World[]
}) {
  return (
    <section className="px-6 pb-20 pt-14 md:px-12 md:pt-20">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-end">
        <div>
          <p className="mb-4 font-mono text-xs text-muted">{tagline}</p>
          <h1 className="font-serif text-[clamp(3rem,9vw,7rem)] font-bold leading-[0.92] text-strong [overflow-wrap:break-word]">
            {name}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink md:text-lg">{blurb}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${email}`}
              className="inline-flex min-h-11 items-center gap-2 border border-pro-cyan bg-pro-cyan/10 px-5 font-mono text-[13px] text-pro-cyan transition-colors hover:bg-pro-cyan/20"
            >
              <Mail size={14} aria-hidden /> Email me
            </a>
            <Link
              href="/professional"
              className="inline-flex min-h-11 items-center border border-line/25 px-5 font-mono text-[13px] text-ink transition-colors hover:border-line/50 hover:text-strong"
            >
              CV
            </Link>
          </div>
        </div>

        <table className="w-full border-collapse text-left">
          <caption className="sr-only">Results</caption>
          <tbody>
            {results.map((r) => (
              <tr key={r.label} className="border-t border-line/15 last:border-b">
                <th scope="row" className="py-3 pr-4 align-baseline text-sm font-normal text-ink">
                  {r.label}
                  {r.detail && <span className="mt-0.5 block font-mono text-xs text-muted">{r.detail}</span>}
                </th>
                <td
                  className={cn(
                    'whitespace-nowrap py-3 text-right align-baseline font-serif text-2xl font-bold tabular-nums md:text-3xl',
                    r.rank ? 'text-pro-cyan' : 'text-strong'
                  )}
                >
                  {r.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mx-auto mt-16 grid max-w-6xl gap-4 md:grid-cols-2 lg:grid-cols-4">
        {worlds.map((w) => (
          <WorldCard key={w.href} world={w} />
        ))}
      </div>
    </section>
  )
}
