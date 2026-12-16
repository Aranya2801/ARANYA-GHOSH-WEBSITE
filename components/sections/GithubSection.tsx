import { getGithubSummary } from '@/lib/github'
import { SITE } from '@/lib/site'
import { EmptyState } from '@/components/ui'
import YearChart from './YearChart'

/** Server component: data is fetched at build/ISR time, so nothing loads client-side. */
export default async function GithubSection() {
  const gh = await getGithubSummary()

  if (!gh) {
    return (
      <EmptyState>
        GitHub did not answer when this page was built. See{' '}
        <a className="text-strong underline" href={SITE.githubUrl} target="_blank" rel="noopener noreferrer">
          github.com/{SITE.github}
        </a>
        .
      </EmptyState>
    )
  }

  const figures: [string, number][] = [
    ['Public repositories', gh.publicRepos],
    ['Stars earned', gh.totalStars],
    ['Followers', gh.followers],
  ]

  return (
    <div className="space-y-12">
      <dl className="grid grid-cols-1 border-t-2 border-line sm:grid-cols-3">
        {figures.map(([label, value]) => (
          <div key={label} className="flex items-baseline justify-between gap-4 border-b border-line/30 py-4 sm:block sm:border-b-0 sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0">
            <dt className="text-[15px] text-muted sm:order-2 sm:mt-1">{label}</dt>
            <dd className="num text-[clamp(1.75rem,4vw,3rem)] font-medium leading-none tracking-[-0.04em] text-strong">{value}</dd>
          </div>
        ))}
      </dl>

      {gh.byYear.length > 1 && <YearChart data={gh.byYear} caption="Public repositories started each year" />}

      <div>
        <h3 className="border-b-2 border-line pb-2 text-[15px] font-medium text-muted [font-family:inherit]">Most starred, then most recent</h3>
        <ul>
          {gh.repos.map((r) => (
            <li key={r.name} className="border-b border-line/30">
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="row-link -mx-2 grid gap-1 px-2 py-4 text-ink no-underline md:grid-cols-[minmax(0,4fr)_minmax(0,6fr)_minmax(0,2fr)] md:items-baseline md:gap-4"
              >
                <span className="row-title font-serif text-lg font-semibold leading-snug text-strong [overflow-wrap:anywhere]">{r.name}</span>
                <span className="line-clamp-2">{r.description ?? 'No description yet.'}</span>
                <span className="text-sm text-muted md:text-right">
                  {r.language && <>{r.language}, </>}
                  <span className="num">{r.stars}</span> {r.stars === 1 ? 'star' : 'stars'}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
