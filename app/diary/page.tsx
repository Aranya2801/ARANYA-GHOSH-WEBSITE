import type { Metadata } from 'next'
import EntryList from '@/components/EntryList'
import Gallery from '@/components/Gallery'
import { PageHero, SectionHeading, EmptyState } from '@/components/ui'
import { CHAPTERS, HOBBIES, FAV_MOVIES, FAV_SONGS } from '@/lib/data'
import { getSummaries } from '@/lib/content'
import { getPhotos } from '@/lib/photos'

export const metadata: Metadata = {
  title: 'Diary',
  description: 'Life chapters, photos, hobbies and journal entries from Aranya Ghosh.',
}

export default function DiaryPage() {
  const entries = getSummaries('diary')
  const { photos, categories } = getPhotos()

  return (
    <>
      <PageHero eyebrow="Diary" title="The diary" subtitle="School, college, photos and whatever else." />

      <div className="mx-auto max-w-[77rem] space-y-24 px-5 py-16 md:space-y-32 md:px-10 md:py-24">
        <section aria-labelledby="journal">
          <SectionHeading>
            <span id="journal">Journal</span>
          </SectionHeading>
          
          <EntryList
            entries={entries}
            accent="gold"
            emptyMessage={<>Nothing here yet.</>}
          />
        </section>

        <section aria-labelledby="chapters">
          <SectionHeading>
            <span id="chapters">Life chapters</span>
          </SectionHeading>
          <ol>
            {CHAPTERS.map((c) => (
              <li key={c.year} className="grid gap-2 border-b border-line/30 py-6 md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] md:gap-10">
                <p className="text-[15px] text-muted">
                  <span className="num block text-strong">{c.year}</span>
                  {c.era}
                </p>
                <div>
                  <h3 className="font-serif text-[clamp(1.25rem,2.2vw,1.6rem)] font-semibold leading-tight">{c.title}</h3>
                  <p className="mt-2 max-w-[62ch] leading-relaxed text-ink">{c.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="photos">
          <SectionHeading>
            <span id="photos">Photos</span>
          </SectionHeading>
          {photos.length > 0 ? (
            <Gallery photos={photos} categories={categories} />
          ) : (
            <EmptyState>
              Photos coming soon.
            </EmptyState>
          )}
        </section>

        <section aria-labelledby="hobbies">
          <SectionHeading>
            <span id="hobbies">Hobbies</span>
          </SectionHeading>
          <dl className="grid md:grid-cols-3 md:gap-x-10">
            {HOBBIES.map((h) => (
              <div key={h.title} className="border-b border-line/30 py-5">
                <dt className="font-serif text-lg font-semibold text-strong">{h.title}</dt>
                <dd className="mt-2 leading-relaxed text-ink">{h.body}</dd>
              </div>
            ))}
          </dl>
        </section>

        {(FAV_SONGS.length > 0 || FAV_MOVIES.length > 0) && (
          <section aria-labelledby="favourites">
            <SectionHeading>
            <span id="favourites">Favourites</span>
          </SectionHeading>
            <div className="grid gap-8 md:grid-cols-2">
              {FAV_SONGS.length > 0 && (
                <div>
                  <h3 className="mb-0 border-b-2 border-line pb-2 font-serif text-lg font-semibold">Songs</h3>
                  <ul>
                    {FAV_SONGS.map((s) => (
                      <li key={s.title} className="border-b border-line/30 py-3">
                        <span className="text-strong">{s.title}</span> <span className="text-muted">by {s.artist}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {FAV_MOVIES.length > 0 && (
                <div>
                  <h3 className="mb-0 border-b-2 border-line pb-2 font-serif text-lg font-semibold">Movies</h3>
                  <ul>
                    {FAV_MOVIES.map((m) => (
                      <li key={m.title} className="border-b border-line/30 py-3">
                        <span className="text-strong">{m.title}</span>
                        {m.note && <span className="text-muted">. {m.note}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
