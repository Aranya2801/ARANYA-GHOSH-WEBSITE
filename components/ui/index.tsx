import { cn } from '@/lib/utils'

export type Accent = 'gold' | 'cyan' | 'violet' | 'green'

type AccentClasses = {
  text: string
  label: string
  border: string
  hoverBorderL: string
  hoverBorderT: string
  hoverText: string
  soft: string
  glow: string
  tagHover: string
  badge: string
}

/**
 * Almanac has one accent, a chart magenta kept under 5% of a screen. The four
 * section names stay so pages keep their props, but they all resolve to ink,
 * rules and that one magenta, used for state (hover, current) and the figure
 * a page points at.
 */
const ONE: AccentClasses = {
  text: 'text-strong',
  label: '',
  border: 'border-line',
  hoverBorderL: 'hover:border-l-accent',
  hoverBorderT: 'hover:border-t-accent',
  hoverText: 'group-hover:underline group-hover:decoration-accent group-hover:decoration-2',
  soft: 'bg-bg-2',
  glow: 'transparent',
  tagHover: '',
  badge: 'border-line/60 text-strong',
}

export const ACCENT: Record<Accent, AccentClasses> = { gold: ONE, cyan: ONE, violet: ONE, green: ONE }

/** A label over a block: sentence case, muted, over the firm rule. */
export function SectionLabel({ children }: { children: React.ReactNode; accent?: Accent }) {
  return <div className="section-label">{children}</div>
}

export function SectionHeading({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={cn('mb-6 border-b-2 border-line pb-3 font-serif text-[clamp(1.75rem,3.6vw,3rem)] font-semibold leading-[1.05]', className)}>
      {children}
    </h2>
  )
}

/** Page header: the title on the paper, one sentence under it, the firm rule below. */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  accent?: Accent
  eyebrow?: string
  title: React.ReactNode
  subtitle?: string
  children?: React.ReactNode
}) {
  return (
    <header className="border-b-2 border-line px-5 pb-12 pt-14 md:px-10 md:pb-16 md:pt-20">
      <div className="mx-auto max-w-6xl">
        {eyebrow && <p className="mb-3 text-[15px] font-medium text-muted first-letter:uppercase">{eyebrow}</p>}
        <h1 className="font-serif text-[clamp(2.75rem,8vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.035em]">{title}</h1>
        {subtitle && <p className="mt-5 max-w-2xl text-[clamp(1.15rem,1.8vw,1.35rem)] leading-snug text-ink">{subtitle}</p>}
        {children}
      </div>
    </header>
  )
}

/** Rows parted by hairlines under a firm rule. Children should use `Cell`. */
export function Panel({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('grid gap-x-10 border-t-2 border-line', className)}>{children}</div>
}

export function Cell({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('border-b border-line/30 py-6', className)}>{children}</div>
}

export function Tag({ children }: { children: React.ReactNode; accent?: Accent }) {
  return <span className="inline-block rounded-sm border border-line/40 px-2 py-0.5 text-[13px] leading-snug text-ink">{children}</span>
}

/** Data written in capitals ("INCOMING") reads in sentence case here. */
const sentence = (n: React.ReactNode) =>
  typeof n === 'string' && /^[A-Z][A-Z ]+$/.test(n) ? n.charAt(0) + n.slice(1).toLowerCase() : n

export function Badge({ children }: { children: React.ReactNode; accent?: Accent }) {
  return <span className="inline-block rounded-sm border border-line/60 px-2 py-0.5 text-[13px] font-medium leading-snug text-strong">{sentence(children)}</span>
}

export function EmptyState({ children }: { children: React.ReactNode }) {
  return <div className="border-t-2 border-line bg-bg-2 p-8 text-center text-[15px] leading-relaxed text-ink">{children}</div>
}
