import type { Metadata } from 'next'
import EntryList from '@/components/EntryList'
import { PageHero } from '@/components/ui'
import { getSummaries } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Technical notes and write-ups by Aranya Ghosh.',
}

export default function BlogPage() {
  const entries = getSummaries('blog')
  return (
    <>
      <PageHero eyebrow="Blog" title="Notes and write-ups" subtitle="Things I am learning, written down." />
      <div className="mx-auto max-w-[77rem] px-5 py-16 md:px-10 md:py-24">
        <EntryList
          entries={entries}
          accent="green"
          emptyMessage={<>Nothing here yet.</>}
        />
      </div>
    </>
  )
}
