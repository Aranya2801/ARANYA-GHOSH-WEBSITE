import Link from 'next/link'

export interface Result {
  label: string
  value: string
  detail?: string
  rank?: boolean
}

/**
 * The home page's first screen: the greeting, one sentence, two actions, and
 * the results sheet beside them. The sheet is the page's signature: AIR 3 is
 * the one row printed in magenta.
 */
export default function Hero({
  greeting,
  lead,
  email,
  results,
}: {
  greeting: string
  lead: string
  email: string
  results: Result[]
}) {
  return (
    <section aria-labelledby="hello" className="px-5 md:px-10">
      <div className="mx-auto grid min-h-[calc(88svh-4rem)] max-w-6xl items-center gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div>
          <h1 id="hello" className="font-serif text-[clamp(3rem,9.5vw,8rem)] font-semibold leading-[0.92] tracking-[-0.035em]">
            {greeting}
          </h1>
          <p className="mt-6 max-w-[36ch] text-[clamp(1.2rem,2vw,1.45rem)] leading-snug text-ink">{lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${email}`}
              className="inline-flex min-h-11 items-center rounded-sm border border-accent bg-accent px-5 font-serif text-[15px] font-medium text-accent-ink no-underline transition-colors hover:border-accent-2 hover:bg-accent-2 active:bg-accent-2"
            >
              Email me
            </a>
            <Link
              href="/professional"
              className="inline-flex min-h-11 items-center rounded-sm border border-strong px-5 font-serif text-[15px] font-medium text-strong no-underline transition-colors hover:bg-bg-2 active:bg-bg-3"
            >
              CV
            </Link>
          </div>
        </div>

        <div className="border-t-2 border-strong bg-bg-2 px-5 pb-6 pt-5 md:px-7">
          <table className="w-full border-collapse text-left">
            <caption className="pb-4 text-left">
              <span className="block font-serif text-lg font-semibold leading-tight tracking-tight text-strong">Results</span>
              <span className="mt-0.5 block text-[15px] font-medium text-muted">GATE 2026 and BTech, as published</span>
            </caption>
            <thead>
              <tr className="border-b-2 border-line">
                <th scope="col" className="pb-2 text-sm font-medium text-muted">Exam or record</th>
                <th scope="col" className="pb-2 text-right text-sm font-medium text-muted">Result</th>
              </tr>
            </thead>
            <tbody>
              {results.map((r) => (
                <tr key={r.label} className="border-t border-line/30 first:border-t-0">
                  <th scope="row" className={`py-3 pr-4 align-baseline text-base font-normal ${r.rank && r.value === 'AIR 3' ? 'text-accent' : 'text-strong'}`}>
                    {r.label}
                    {r.detail && <span className="mt-0.5 block text-sm text-muted">{r.detail}</span>}
                  </th>
                  <td
                    className={`num whitespace-nowrap py-3 text-right align-baseline text-[clamp(1.3rem,2.4vw,1.75rem)] font-medium ${
                      r.rank && r.value === 'AIR 3' ? 'text-accent' : 'text-strong'
                    }`}
                  >
                    {r.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
