import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import EntryPage from '@/components/EntryPage'
import { getEntries, getEntry } from '@/lib/content'

export const dynamicParams = false

export function generateStaticParams() {
  return getEntries('blog').map((e) => ({ slug: e.slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const e = getEntry('blog', slug)
  if (!e) return {}
  return {
    title: e.title,
    description: e.excerpt,
    alternates: { canonical: `/blog/${e.slug}` },
    openGraph: { type: 'article', title: e.title, description: e.excerpt, publishedTime: e.date, tags: e.tags },
  }
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const entry = getEntry('blog', slug)
  if (!entry) notFound()
  return <EntryPage entry={entry} accent="green" backHref="/blog" backLabel="All posts" />
}
