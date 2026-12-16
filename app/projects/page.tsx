import type { Metadata } from 'next'
import ProjectExplorer from '@/components/ProjectExplorer'
import { PageHero, SectionHeading } from '@/components/ui'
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
        eyebrow="GitHub"
        title="All projects"
        subtitle={`My public repos, ${ALL_PROJECTS.length} of them, one line each. Many started as a class or weekend project and grew into a question I wanted answered properly.`}
      >
        <a
          href={SITE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block py-2 font-serif text-[15px] font-medium text-strong underline"
        >
          github.com/{SITE.github}
        </a>
      </PageHero>

      <div className="mx-auto max-w-[77rem] space-y-24 px-5 py-16 md:space-y-32 md:px-10 md:py-24">
        {featured.length > 0 && (
          <section aria-labelledby="start">
            <SectionHeading className="mb-0">
              <span id="start">Start here</span>
            </SectionHeading>
            <ul className="[overflow-wrap:anywhere]">
              {featured.map((p) => (
                <li key={p.repo} className="border-b border-line/30">
                  <a
                    href={repoUrl(p.repo)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="row-link -mx-2 grid gap-2 px-2 py-6 text-ink no-underline md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-10"
                  >
                    <span>
                      <span className="row-title block font-serif text-[clamp(1.3rem,2.4vw,1.75rem)] font-semibold leading-tight text-strong">{p.title}</span>
                      <span className="mt-1 block text-[15px] text-muted">
                        {p.category}, in {p.language}
                      </span>
                    </span>
                    <span className="max-w-[60ch] text-[1.0625rem] leading-relaxed">{p.summary}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="everything">
          <SectionHeading>
            <span id="everything">Everything</span>
          </SectionHeading>
          <ProjectExplorer projects={ALL_PROJECTS} />
        </section>
      </div>
    </>
  )
}
