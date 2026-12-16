import Link from 'next/link'
import { NAV, SITE } from '@/lib/site'
import { withBase } from '@/lib/utils'

/** The statement footer: one ink band, the ask, the address, the links. */
export default function SiteFooter() {
  return (
    <footer className="no-print bg-strong px-5 text-bg md:px-10">
      <div className="mx-auto max-w-6xl pb-8 pt-16 md:pt-24">
        <p className="max-w-[28ch] font-serif text-[clamp(1.6rem,4.4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-bg">
          Looking for RA and TA positions in AI/ML. Write to me.
        </p>
        <a
          href={`mailto:${SITE.email}`}
          className="mt-5 inline-block font-serif text-[clamp(1.05rem,2.4vw,1.6rem)] font-medium text-bg underline decoration-accent [overflow-wrap:anywhere]"
        >
          {SITE.email}
        </a>
        <nav aria-label="Footer" className="mt-10 flex flex-wrap gap-x-6 border-t border-bg/30 pt-3 font-serif text-[15px] font-medium">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="inline-block py-2.5 text-bg no-underline hover:underline hover:decoration-accent">
              {n.label}
            </Link>
          ))}
          <a href={withBase('/feed.xml')} className="inline-block py-2.5 text-bg no-underline hover:underline hover:decoration-accent">
            RSS
          </a>
          <a href={SITE.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-block py-2.5 text-bg no-underline hover:underline hover:decoration-accent">
            GitHub
          </a>
          <a href={SITE.linkedinUrl} target="_blank" rel="noopener noreferrer" className="inline-block py-2.5 text-bg no-underline hover:underline hover:decoration-accent">
            LinkedIn
          </a>
        </nav>
        <p className="mt-6 text-sm text-bg/75">
          © {new Date().getFullYear()} {SITE.name}. Press <kbd className="num rounded-sm border border-bg/40 px-1 text-[13px]">Ctrl</kbd> or{' '}
          <kbd className="num rounded-sm border border-bg/40 px-1 text-[13px]">⌘</kbd> and K to search.
        </p>
      </div>
    </footer>
  )
}
