'use client'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { EmptyState, Tag, type Accent } from '@/components/ui'
import { cn } from '@/lib/utils'

export interface ListEntry {
  kind: 'blog' | 'diary'
  slug: string
  title: string
  date: string
  excerpt: string
  tags: string[]
  mood?: string
  readTime: number
  featured: boolean
}

const fmt = (iso: string) => new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(iso))

export default function EntryList({
  entries,
  accent,
  emptyMessage,
}: {
  entries: ListEntry[]
  accent: Accent
  emptyMessage: React.ReactNode
}) {
  const [tag, setTag] = useState<string | null>(null)
  const [q, setQ] = useState('')

  const tags = useMemo(() => {
    const counts = new Map<string, number>()
    entries.forEach((e) => e.tags.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)))
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([t]) => t)
  }, [entries])

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return entries.filter(
      (e) => (!tag || e.tags.includes(tag)) && (!needle || `${e.title} ${e.excerpt} ${e.tags.join(' ')}`.toLowerCase().includes(needle))
    )
  }, [entries, tag, q])

  if (entries.length === 0) return <EmptyState>{emptyMessage}</EmptyState>

  return (
    <div>
      <div className="mb-10 space-y-4">
        <label className="block w-full md:max-w-md">
          <span className="mb-1.5 block text-[15px] font-medium text-muted">Filter entries</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Title, words or tag"
            className="w-full rounded-none border border-muted bg-bg-2 px-3 py-2.5 text-base text-strong placeholder:text-muted hover:border-strong focus:border-strong"
          />
        </label>
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by tag">
            {['All', ...tags].map((t) => {
              const on = t === 'All' ? tag === null : tag === t
              return (
                <button
                  key={t}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setTag(t === 'All' ? null : t)}
                  className={cn(
                    'inline-flex min-h-11 items-center rounded-sm border px-3 font-serif text-[15px] font-medium transition-colors',
                    on ? 'border-strong bg-strong text-bg' : 'border-line/50 text-strong hover:bg-bg-2 active:bg-bg-3'
                  )}
                >
                  {t}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {shown.length === 0 ? (
        <EmptyState>Nothing matches that filter.</EmptyState>
      ) : (
        <ul className="border-t-2 border-line">
          {shown.map((e) => (
            <li key={`${e.kind}-${e.slug}`} className="border-b border-line/30">
              <Link
                href={`/${e.kind}/${e.slug}`}
                className="row-link -mx-2 grid gap-2 px-2 py-6 text-ink no-underline md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] md:gap-10"
              >
                <span className="text-[15px] text-muted">
                  <time dateTime={e.date} className="num block">
                    {fmt(e.date)}
                  </time>
                  <span className="block">
                    {e.readTime} min read{e.mood ? `, ${e.mood}` : ''}
                  </span>
                </span>
                <span>
                  <span className="row-title block font-serif text-[clamp(1.25rem,2.2vw,1.6rem)] font-semibold leading-tight text-strong">{e.title}</span>
                  {e.excerpt && <span className="mt-2 block max-w-[62ch] leading-relaxed">{e.excerpt}</span>}
                  {e.tags.length > 0 && (
                    <span className="mt-3 flex flex-wrap gap-1.5">
                      {e.tags.map((t) => (
                        <Tag key={t}>{t}</Tag>
                      ))}
                    </span>
                  )}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
