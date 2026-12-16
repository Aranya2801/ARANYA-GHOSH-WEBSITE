import type { Metadata } from 'next'
import { Badge, PageHero, SectionHeading, Tag } from '@/components/ui'
import { EXPERIENCE, INTERESTS } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Research',
  description: 'Research experience and interests of Aranya Ghosh.',
}

const period = (p: string) => p.replace(/\s*[–—]\s*/g, ' to ')

export default function ResearchPage() {
  return (
    <>
      <PageHero eyebrow="Research" title="Research life" subtitle="Three research internships so far. The long-term goal is a PhD in AI/ML." />

      <div className="mx-auto max-w-[77rem] space-y-24 px-5 py-16 md:space-y-32 md:px-10 md:py-24">
        <section aria-labelledby="timeline">
          <SectionHeading className="mb-0">
            <span id="timeline">Timeline</span>
          </SectionHeading>
          <ol>
            {EXPERIENCE.map((x) => (
              <li key={`${x.org}-${x.period}`} className="grid gap-3 border-b border-line/30 py-8 md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] md:gap-10">
                <div>
                  <p className="num text-[15px] text-muted">{period(x.period)}</p>
                  <p className="mt-1 text-[15px] text-strong">{x.org}</p>
                  <div className="mt-2">
                    <Badge>{x.badge}</Badge>
                  </div>
                </div>
                <div>
                  <h3 className="font-serif text-[clamp(1.3rem,2.4vw,1.75rem)] font-semibold leading-tight">{x.title}</h3>
                  <p className="mt-1 text-ink">{x.role.replace(/\s+—\s+/, ', ')}</p>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed text-ink">
                    {x.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap items-center gap-1.5">
                    {x.tools.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                  {x.repo && (
                    <a href={x.repo} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block py-1.5 font-serif text-[15px] font-medium text-strong underline">
                      Code on GitHub
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="interests">
          <SectionHeading className="mb-0">
            <span id="interests">Research interests</span>
          </SectionHeading>
          <dl className="grid md:grid-cols-2 md:gap-x-10">
            {INTERESTS.map((i) => (
              <div key={i.title} className="border-b border-line/30 py-5">
                <dt className="font-serif text-lg font-semibold text-strong">{i.title}</dt>
                <dd className="mt-1 text-ink">{i.sub}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  )
}
