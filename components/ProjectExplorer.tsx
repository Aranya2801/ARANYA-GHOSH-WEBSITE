'use client'
import { useMemo, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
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
      <div className="mb-10 space-y-4">
        <label className="block w-full md:max-w-sm">
          <span className="sr-only">Search projects</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name, topic or language…"
            className="w-full border border-line/20 bg-bg-2 px-3 py-2 font-mono text-xs text-strong outline-none placeholder:text-muted focus:border-line/50"
          />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by area">
          <Chip on={cat === null} onClick={() => setCat(null)}>
            All · {projects.length}
          </Chip>
          {PROJECT_CATEGORIES.filter((c) => counts.has(c)).map((c) => (
            <Chip key={c} on={cat === c} onClick={() => setCat(cat === c ? null : c)}>
              {c} · {counts.get(c)}
            </Chip>
          ))}
        </div>
      </div>

      {groups.length === 0 ? (
        <EmptyState>Nothing matches that search.</EmptyState>
      ) : (
        <div className="space-y-12">
          {groups.map(([c, ps]) => (
            <section key={c} aria-labelledby={`cat-${c}`}>
              <h2 id={`cat-${c}`} className="mb-4 flex items-baseline gap-3 font-serif text-xl font-bold text-strong">
                {c}
                <span className="font-mono text-[11px] font-normal text-muted">{ps.length}</span>
              </h2>
              <ul className="grid grid-cols-1 [overflow-wrap:anywhere] gap-px border border-line/10 bg-line/10 md:grid-cols-2 lg:grid-cols-3">
                {ps.map((p) => (
                  <li key={p.repo} className="bg-bg-2">
                    <a
                      href={repoUrl(p.repo)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex h-full flex-col p-5 transition-colors hover:bg-bg-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif text-base font-bold text-strong group-hover:text-pro-cyan">{p.title}</h3>
                        <ArrowUpRight size={14} className="mt-1 shrink-0 text-muted" aria-hidden />
                      </div>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.summary}</p>
                      <div className="mt-4 flex items-center justify-between gap-3 font-mono text-[11px] text-muted">
                        <span className="truncate" title={p.repo}>{p.repo}</span>
                        <span className="shrink-0">{p.language}</span>
                      </div>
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
        'border px-2.5 py-1 font-mono text-[11px] transition-colors',
        on ? 'border-pro-cyan bg-pro-cyan/10 text-pro-cyan' : 'border-line/20 text-muted hover:text-strong'
      )}
    >
      {children}
    </button>
  )
}
