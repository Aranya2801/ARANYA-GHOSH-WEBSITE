import Link from 'next/link'
import Markdown from '@/components/Markdown'
import { Tag, type Accent } from '@/components/ui'
import type { Entry } from '@/lib/content'
import { formatDate } from '@/lib/utils'
import { SITE } from '@/lib/site'

export default function EntryPage({ entry, accent, backHref, backLabel }: { entry: Entry; accent: Accent; backHref: string; backLabel: string }) {
  const url = `${SITE.url}/${entry.kind}/${entry.slug}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': entry.kind === 'blog' ? 'BlogPosting' : 'Article',
    headline: entry.title,
    datePublished: entry.date,
    description: entry.excerpt,
    keywords: entry.tags.join(', '),
    author: { '@type': 'Person', name: SITE.name, url: SITE.url },
    mainEntityOfPage: url,
  }
  return (
    <article className="mx-auto max-w-3xl px-5 py-14 md:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href={backHref} className="mb-8 inline-block py-2 font-serif text-[15px] font-medium text-strong underline">
        {backLabel}
      </Link>
      <header className="mb-10 border-b-2 border-line pb-8">
        <p className="mb-4 text-[15px] text-muted">
          <time dateTime={entry.date} className="num text-strong">
            {formatDate(entry.date, { month: 'long' })}
          </time>
          , {entry.readTime} min read{entry.mood ? `, ${entry.mood}` : ''}
        </p>
        <h1 className="font-serif text-[clamp(2.25rem,6vw,4rem)] font-semibold leading-[1.02] tracking-[-0.03em]">{entry.title}</h1>
        {entry.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {entry.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        )}
      </header>

      {entry.youtube && (
        <div className="mb-10 aspect-video w-full outline outline-1 -outline-offset-1 outline-line">
          <iframe
            className="h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${entry.youtube}`}
            title={`Video: ${entry.title}`}
            loading="lazy"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}

      <Markdown>{entry.body}</Markdown>
    </article>
  )
}
