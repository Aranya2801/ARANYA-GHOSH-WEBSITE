'use client'
import { useMemo, useState } from 'react'
import { EmptyState } from '@/components/ui'
import { PROJECT_CATEGORIES, repoUrl, type ProjectCategory, type RepoProject } from '@/lib/projects'
import { cn } from '@/lib/utils'

export default function ProjectExplorer({ projects }: { projects: RepoProject[] }) {
  const [cat, setCat] = useState<ProjectCategory | null>(null)
  const [q, setQ] = useState('')

  const counts = useMemo(() => {
    const m = new Map<ProjectCategory, number>()
    projects.forEach((p) => m.set(p.category, (m.get(p.category) ?? 0) + 1))
    return m
  }, [projects])

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return projects.filter(
      (p) =>
        (!cat || p.category === cat) &&
        (!needle || `${p.title} ${p.repo} ${p.summary} ${p.language} ${p.category}`.toLowerCase().includes(needle))
    )
  }, [projects, cat, q])

  // Keep the category order from lib/projects.ts so the page reads the same every time.
  const groups = PROJECT_CATEGORIES.map((c) => [c, shown.filter((p) => p.category === c)] as const).filter(([, ps]) => ps.length > 0)

  return (
    <div>
      <div className="mb-12 space-y-4">
        <label className="block w-full md:max-w-md">
          <span className="mb-1.5 block text-[15px] font-medium text-muted">Search projects</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Name, topic or language"
            className="w-full rounded-none border border-muted bg-bg-2 px-3 py-2.5 text-base text-strong placeholder:text-muted hover:border-strong focus:border-strong"
          />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by area">
          <Chip on={cat === null} onClick={() => setCat(null)}>
            All <span className="num">{projects.length}</span>
          </Chip>
          {PROJECT_CATEGORIES.filter((c) => counts.has(c)).map((c) => (
            <Chip key={c} on={cat === c} onClick={() => setCat(cat === c ? null : c)}>
              {c} <span className="num">{counts.get(c)}</span>
            </Chip>
          ))}
        </div>
        <p role="status" aria-live="polite" className="text-[15px] text-muted">
          Showing <span className="num text-strong">{shown.length}</span> of <span className="num">{projects.length}</span>
          {cat ? ` in ${cat}` : ''}
          {q.trim() ? ` matching “${q.trim()}”` : ''}.
        </p>
      </div>

      {groups.length === 0 ? (
        <EmptyState>Nothing matches that search. Try a language such as Python, or clear the filter.</EmptyState>
      ) : (
        <div className="space-y-16">
          {groups.map(([c, ps]) => (
            <section key={c} aria-labelledby={`cat-${c}`}>
              <h3 id={`cat-${c}`} className="flex items-baseline justify-between gap-3 border-b-2 border-line pb-2 font-serif text-xl font-semibold text-strong">
                {c}
                <span className="num text-[15px] font-normal text-muted">{ps.length}</span>
              </h3>
              <ul className="[overflow-wrap:anywhere]">
                {ps.map((p) => (
                  <li key={p.repo} className="border-b border-line/30">
                    <a
                      href={repoUrl(p.repo)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="row-link -mx-2 grid gap-1 px-2 py-4 text-ink no-underline md:grid-cols-[minmax(0,3fr)_minmax(0,7fr)_minmax(0,2fr)] md:items-baseline md:gap-6"
                    >
                      <span className="row-title font-serif text-lg font-semibold leading-snug text-strong">{p.title}</span>
                      <span className="leading-relaxed">{p.summary}</span>
                      <span className="text-sm text-muted md:text-right">{p.language}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn(
        'inline-flex min-h-11 items-center gap-2 rounded-sm border px-3 font-serif text-[15px] font-medium transition-colors',
        on ? 'border-strong bg-strong text-bg' : 'border-line/50 text-strong hover:bg-bg-2 active:bg-bg-3'
      )}
    >
      {children}
    </button>
  )
}
