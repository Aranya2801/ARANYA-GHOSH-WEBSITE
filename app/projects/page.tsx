import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import ProjectExplorer from '@/components/ProjectExplorer'
import { PageHero, SectionLabel } from '@/components/ui'
import { ALL_PROJECTS, repoUrl } from '@/lib/projects'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Projects',
  description: `All ${ALL_PROJECTS.length} public projects by Aranya Ghosh on GitHub: LLMs, NLP, computer vision, forecasting, fraud and risk, recommenders and more.`,
}

export default function ProjectsPage() {
  const featured = ALL_PROJECTS.filter((p) => p.featured)

  return (
    <>
      <PageHero
        accent="cyan"
        eyebrow="github"
        title={<>All <span className="text-gradient-pro italic">projects</span></>}
        subtitle={`My public repos, ${ALL_PROJECTS.length} of them, one line each. Many started as a class or weekend project and grew into a question I wanted answered properly.`}
      >
        <a
          href={SITE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-1 font-mono text-[11px] text-muted hover:text-strong"
        >
          github.com/{SITE.github} <ArrowUpRight size={12} aria-hidden />
        </a>
      </PageHero>

      <div className="mx-auto max-w-6xl space-y-16 px-6 py-16 md:px-12">
        {featured.length > 0 && (
          <section>
            <SectionLabel accent="cyan">start here</SectionLabel>
            <ul className="grid gap-px border border-line/10 bg-line/10 md:grid-cols-2 lg:grid-cols-4">
              {featured.map((p) => (
                <li key={p.repo} className="bg-bg-2">
                  <a
                    href={repoUrl(p.repo)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block h-full border-t-2 border-t-transparent p-5 transition-colors hover:border-t-pro-cyan hover:bg-bg-3"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-widest text-muted">{p.category}</div>
                    <h3 className="mt-1 font-serif text-lg font-bold text-strong group-hover:text-pro-cyan">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{p.summary}</p>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section>
          <SectionLabel accent="cyan">everything</SectionLabel>
          <ProjectExplorer projects={ALL_PROJECTS} />
        </section>
      </div>
    </>
  )
}
