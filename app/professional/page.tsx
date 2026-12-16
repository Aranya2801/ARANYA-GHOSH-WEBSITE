import type { Metadata } from 'next'
import Link from 'next/link'
import GithubSection from '@/components/sections/GithubSection'
import ContactForm from '@/components/sections/ContactForm'
import PrintButton from '@/components/PrintButton'
import { Badge, PageHero, SectionHeading, Tag } from '@/components/ui'
import { CERTIFICATIONS, EDUCATION, EXAMS, EXPERIENCE, LEADERSHIP, PROJECTS, SKILLS } from '@/lib/data'
import { ALL_PROJECTS } from '@/lib/projects'
import { SITE } from '@/lib/site'
import { formatDate } from '@/lib/utils'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Professional',
  description: 'Résumé of Aranya Ghosh: education, research experience, projects, skills and certifications.',
}

/** Periods read "May to Aug 2023" in rows: no dashes in copy. */
const period = (p: string) => p.replace(/\s*[–—]\s*/g, ' to ')
/** Data uses dashes and middle dots as separators; rows read them as commas. */
const plain = (t: string) => t.replace(/\s+[—–·]\s+/g, ', ')

const meta = 'text-[15px] text-muted'
const row = 'grid gap-2 border-b border-line/30 py-6 md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] md:gap-10'

export default function ProfessionalPage() {
  return (
    <>
      <PageHero eyebrow="Résumé" title="Professional" subtitle="Education, research, projects, skills.">
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-serif text-[15px] font-medium">
          <PrintButton />
          <a className="py-2 text-strong underline [overflow-wrap:anywhere]" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
          <a className="py-2 text-strong underline" href={SITE.linkedinUrl} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className="py-2 text-strong underline" href={SITE.githubUrl} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </PageHero>

      <div className="mx-auto max-w-[77rem] space-y-24 px-5 py-16 md:space-y-32 md:px-10 md:py-24">
        <section aria-labelledby="education">
          <SectionHeading className="mb-0">
            <span id="education">Education</span>
          </SectionHeading>
          {EDUCATION.map((e) => (
            <div key={e.degree} className={`${row} break-inside-avoid`}>
              <div>
                <p className={`num ${meta}`}>{period(e.period)}</p>
                <div className="mt-2">
                  <Badge>{e.badge}</Badge>
                </div>
              </div>
              <div>
                <h3 className="font-serif text-[clamp(1.25rem,2.2vw,1.6rem)] font-semibold leading-tight">{e.degree.replace(/\s+—\s+/, ', ')}</h3>
                <p className="mt-1 text-strong">
                  {e.school}, <span className="text-muted">{e.place}</span>
                </p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-ink">
                  {e.notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </section>

        <section aria-labelledby="exams" className="break-inside-avoid">
          <SectionHeading className="mb-0">
            <span id="exams">Entrance exams and ranks</span>
          </SectionHeading>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[34rem] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-line">
                  <th scope="col" className="py-3 pr-4 text-sm font-medium text-muted">Exam</th>
                  <th scope="col" className="py-3 pr-4 text-sm font-medium text-muted">Year</th>
                  <th scope="col" className="py-3 pr-4 text-right text-sm font-medium text-muted">Result</th>
                  <th scope="col" className="hidden py-3 text-sm font-medium text-muted md:table-cell">Note</th>
                </tr>
              </thead>
              <tbody>
                {EXAMS.map((x) => (
                  <tr key={x.exam} className="border-b border-line/30 align-baseline">
                    <th scope="row" className={`py-4 pr-4 font-normal ${x.highlight ? 'text-accent' : 'text-strong'}`}>
                      {plain(x.exam)}
                      <span className="mt-0.5 block text-sm text-muted md:hidden">{plain(x.note)}</span>
                    </th>
                    <td className="num py-4 pr-4 text-muted">{x.year}</td>
                    <td className={`num whitespace-nowrap py-4 pr-4 text-right text-xl font-medium ${x.highlight ? 'text-accent' : 'text-strong'}`}>{plain(x.result)}</td>
                    <td className="hidden py-4 text-[15px] text-ink md:table-cell">{plain(x.note)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="experience">
          <SectionHeading className="mb-0">
            <span id="experience">Experience</span>
          </SectionHeading>
          {EXPERIENCE.map((x) => (
            <article key={`${x.org}-${x.period}`} className={`${row} break-inside-avoid`}>
              <div>
                <p className={`num ${meta}`}>{period(x.period)}</p>
                <div className="mt-2">
                  <Badge>{x.badge}</Badge>
                </div>
              </div>
              <div>
                <h3 className="font-serif text-[clamp(1.25rem,2.2vw,1.6rem)] font-semibold leading-tight">{x.role.replace(/\s+—\s+/, ', ')}</h3>
                <p className="mt-1 text-strong">
                  {x.org}, <span className="text-muted">{x.place}</span>
                </p>
                <p className="mt-3 italic text-ink">{x.title}</p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed text-ink">
                  {x.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {x.tools.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </section>

        <section aria-labelledby="projects">
          <SectionHeading className="mb-0">
            <span id="projects">Projects</span>
          </SectionHeading>
          {PROJECTS.map((p) => (
            <article key={p.title} className={`${row} break-inside-avoid`}>
              <div>
                <p className={meta}>{p.category}</p>
                <p className={`num mt-1 ${meta}`}>{p.year}</p>
              </div>
              <div>
                <h3 className="font-serif text-[clamp(1.2rem,2vw,1.45rem)] font-semibold leading-tight">{p.title}</h3>
                <p className="mt-2 max-w-[65ch] leading-relaxed text-ink">{p.summary}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
                {p.github && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block py-1.5 font-serif text-[15px] font-medium text-strong underline">
                    Source on GitHub
                  </a>
                )}
              </div>
            </article>
          ))}
          <Link href="/projects" className="no-print mt-5 inline-block py-2 font-serif text-[15px] font-medium text-strong underline">
            All {ALL_PROJECTS.length} projects on GitHub
          </Link>
        </section>

        <section aria-labelledby="skills" className="break-inside-avoid">
          <SectionHeading className="mb-0">
            <span id="skills">Skills</span>
          </SectionHeading>
          <dl>
            {SKILLS.map((s) => (
              <div key={s.group} className={row}>
                <dt className="font-serif text-lg font-semibold text-strong">{s.group}</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {s.items.map((i) => (
                    <Tag key={i}>{i}</Tag>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="leadership" className="break-inside-avoid">
          <SectionHeading className="mb-0">
            <span id="leadership">Leadership and community</span>
          </SectionHeading>
          {LEADERSHIP.map((l) => (
            <div key={l.role} className={row}>
              <p className={`num ${meta}`}>{period(l.period)}</p>
              <div>
                <h3 className="font-serif text-lg font-semibold leading-tight">{l.role}</h3>
                <p className="text-strong">{l.org}</p>
                <p className="mt-2 max-w-[65ch] leading-relaxed text-ink">{l.body}</p>
              </div>
            </div>
          ))}
        </section>

        <section aria-labelledby="certifications" className="break-inside-avoid">
          <SectionHeading className="mb-0">
            <span id="certifications">Certifications</span>
          </SectionHeading>
          <ul>
            {CERTIFICATIONS.map((c) => (
              <li key={c.name} className="grid gap-1 border-b border-line/30 py-4 md:grid-cols-[minmax(0,6fr)_minmax(0,4fr)_minmax(0,2fr)] md:gap-6">
                <span className="text-strong">{c.name}</span>
                <span className="text-ink">{c.org}</span>
                <span className={`num ${meta} md:text-right`}>{c.date}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="github" className="no-print">
          <SectionHeading className="mb-2">
            <span id="github">GitHub</span>
          </SectionHeading>
          {/* The GitHub Pages copy is built once per push, so its numbers are only as fresh as the build. */}
          <p className={`mb-8 ${meta}`}>
            {process.env.NEXT_PUBLIC_STATIC === '1' ? `As of ${formatDate(new Date().toISOString())}.` : 'Updated hourly.'}
          </p>
          <GithubSection />
        </section>

        <section aria-labelledby="contact-head" className="no-print" id="contact">
          <SectionHeading>
            <span id="contact-head">Get in touch</span>
          </SectionHeading>
          <div className="max-w-2xl">
            <ContactForm email={SITE.email} />
          </div>
        </section>
      </div>
    </>
  )
}
