import Link from 'next/link'
import Hero from '@/components/Hero'
import { SectionHeading } from '@/components/ui'
import { EXPERIENCE, STATS } from '@/lib/data'
import { ALL_PROJECTS, repoUrl } from '@/lib/projects'
import { getLatest } from '@/lib/content'
import { formatDate } from '@/lib/utils'
import { SITE } from '@/lib/site'

/** "Research Intern — AI & Robotics" reads as "Research intern, AI & robotics" in a row. */
const lowerWords = (t: string) => t.split(' ').map((w) => (/^[A-Z0-9&/]+$/.test(w) ? w : w.toLowerCase())).join(' ')
const plainRole = (role: string) => {
  const [what, area] = role.split(/\s+[—–-]\s+/)
  return area ? `${what.charAt(0)}${lowerWords(what.slice(1))}, ${lowerWords(area)}` : role
}
const shortOrg = (org: string) => (org.includes('KIIT') ? 'KIIT University' : org)

/** One-line versions for the home page rows; the full summaries stay on /projects. */
const SHORT: Record<string, string> = {
  'NEXUS-AI': 'Multi-agent RAG with a knowledge graph.',
  'Fashion-Intelligence': 'One garment photo, several scored looks.',
  'Deepfake-Classification': 'Tested on held-out methods and datasets.',
}

const rowGrid =
  'grid grid-cols-1 gap-1 py-4 md:grid-cols-[minmax(0,4fr)_minmax(0,6fr)_minmax(0,2fr)] md:items-baseline md:gap-4'

export default function Home() {
  const latest = getLatest(1)[0]
  const featured = ALL_PROJECTS.filter((p) => p.featured)
  const [lead, ...rest] = featured
  const more = rest.slice(0, 3)

  const SITE_ROWS = [
    { href: '/professional', title: 'Professional', desc: 'Education, experience, skills and certifications.', meta: 'The résumé' },
    { href: '/research', title: 'Research', desc: 'Internships and the questions I keep returning to.', meta: 'What I study' },
    latest
      ? { href: `/${latest.kind}/${latest.slug}`, title: 'Blog', desc: `Latest: ${latest.title}.`, meta: formatDate(latest.date), num: true }
      : { href: '/blog', title: 'Blog', desc: 'Technical notes and longer thoughts.', meta: 'Writing' },
    { href: '/diary', title: 'Diary', desc: 'Life chapters, photos, hobbies and journal entries.', meta: 'The person' },
  ]

  return (
    <>
      <Hero
        greeting="Hello, I’m Aranya."
        lead="Machine-learning researcher, heading to Rutgers Business School."
        email={SITE.email}
        results={STATS}
      />

      <section aria-labelledby="about" className="border-t-2 border-line bg-bg-3/60 px-5 md:px-10">
        <div className="mx-auto max-w-6xl py-20 md:py-32">
          <SectionHeading className="mb-8">
            <span id="about">About me</span>
          </SectionHeading>
          <p className="max-w-[40ch] text-[clamp(1.3rem,2.6vw,2rem)] leading-[1.4] text-strong">
            Three research internships so far. Next, an MS in Information Technology &amp; Analytics at Rutgers. The long-term goal is a PhD
            in AI/ML.
          </p>
          <ul aria-label="Research internships" className="mt-10 border-t-2 border-line">
            {EXPERIENCE.map((x) => (
              <li key={x.org} className={`${rowGrid} border-b border-line/30`}>
                <span className="font-serif text-lg font-semibold leading-snug text-strong">{shortOrg(x.org)}</span>
                <span className="text-ink">{plainRole(x.role)}</span>
                <span className="num text-sm text-muted md:text-right">{x.period.replace(/\s*[–—-]\s*/, ' to ')}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="work" className="px-5 md:px-10">
        <div className="mx-auto max-w-6xl py-20 md:py-32">
          <SectionHeading className="mb-0">
            <span id="work">Selected work</span>
          </SectionHeading>
          {lead && (
            <article className="grid gap-6 border-b border-line/30 py-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
              <div>
                <h3 className="font-serif text-[clamp(1.8rem,4vw,3rem)] font-semibold leading-none tracking-[-0.03em]">{lead.title}</h3>
                <p className="mt-2 text-[15px] text-muted">
                  {lead.category}, in {lead.language}
                </p>
              </div>
              <div>
                <p className="max-w-[48ch] text-[clamp(1.1rem,1.6vw,1.25rem)] leading-normal text-strong">{lead.summary}</p>
                <a href={repoUrl(lead.repo)} className="mt-4 inline-block py-2 font-serif text-[15px] font-medium text-strong underline">
                  Code on GitHub
                </a>
              </div>
            </article>
          )}
          <ul aria-label="More projects">
            {more.map((p) => (
              <li key={p.repo} className="border-b border-line/30">
                <a href={repoUrl(p.repo)} className={`row-link -mx-2 px-2 text-ink no-underline ${rowGrid}`}>
                  <span className="row-title font-serif text-lg font-semibold leading-snug text-strong">{p.title}</span>
                  <span>{SHORT[p.repo] ?? p.summary}</span>
                  <span className="text-sm text-muted md:text-right">{p.category}</span>
                </a>
              </li>
            ))}
          </ul>
          <Link href="/projects" className="mt-5 inline-block py-2 font-serif text-[15px] font-medium text-strong underline">
            All {ALL_PROJECTS.length} projects
          </Link>
        </div>
      </section>

      <section aria-labelledby="site" className="border-t-2 border-line bg-bg-3/60 px-5 md:px-10">
        <div className="mx-auto max-w-6xl py-20 md:py-32">
          <SectionHeading className="mb-0">
            <span id="site">The rest of this site</span>
          </SectionHeading>
          <ul>
            {SITE_ROWS.map((r) => (
              <li key={r.title} className="border-b border-line/30">
                <Link href={r.href} className={`row-link -mx-2 px-2 text-ink no-underline ${rowGrid}`}>
                  <span className="row-title font-serif text-lg font-semibold text-strong">{r.title}</span>
                  <span>{r.desc}</span>
                  <span className={`text-sm text-muted md:text-right ${'num' in r && r.num ? 'num' : ''}`}>{r.meta}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
