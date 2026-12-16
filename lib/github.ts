import 'server-only'
import { SITE } from '@/lib/site'

export interface Repo {
  name: string
  url: string
  description: string | null
  language: string | null
  stars: number
}

export interface GithubSummary {
  publicRepos: number
  followers: number
  totalStars: number
  repos: Repo[]
  /** Own public repositories started each calendar year, oldest first, gaps filled with 0. */
  byYear: { year: number; count: number }[]
}

interface ApiRepo {
  name: string
  html_url: string
  description: string | null
  language: string | null
  stargazers_count: number
  fork: boolean
  archived: boolean
  pushed_at: string
  created_at: string
}

/** Fetched on the server and cached for an hour, so there is no client-side flash or rate-limit risk. */
export async function getGithubSummary(): Promise<GithubSummary | null> {
  const headers: HeadersInit = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
  }
  const opts = { headers, next: { revalidate: 3600 } }

  try {
    const userRes = await fetch(`https://api.github.com/users/${SITE.github}`, opts)
    if (!userRes.ok) return null
    const user = (await userRes.json()) as { public_repos: number; followers: number }

    // 100 per page; read as many pages as the profile says it has (capped at 5).
    const pages = Math.min(5, Math.max(1, Math.ceil(user.public_repos / 100)))
    const repoRes = await Promise.all(
      Array.from({ length: pages }, (_, i) =>
        fetch(`https://api.github.com/users/${SITE.github}/repos?per_page=100&sort=pushed&page=${i + 1}`, opts)
      )
    )
    if (repoRes.some((r) => !r.ok)) return null
    const all = (await Promise.all(repoRes.map((r) => r.json() as Promise<ApiRepo[]>))).flat()
    const own = all.filter((r) => !r.fork && !r.archived)

    const counts = new Map<number, number>()
    for (const r of own) {
      const y = new Date(r.created_at).getUTCFullYear()
      counts.set(y, (counts.get(y) ?? 0) + 1)
    }
    const years = [...counts.keys()]
    const byYear =
      years.length === 0
        ? []
        : Array.from({ length: Math.max(...years) - Math.min(...years) + 1 }, (_, i) => {
            const year = Math.min(...years) + i
            return { year, count: counts.get(year) ?? 0 }
          })

    return {
      publicRepos: user.public_repos,
      followers: user.followers,
      totalStars: own.reduce((n, r) => n + r.stargazers_count, 0),
      byYear,
      repos: own
        .sort((a, b) => b.stargazers_count - a.stargazers_count || b.pushed_at.localeCompare(a.pushed_at))
        .slice(0, 6)
        .map((r) => ({
          name: r.name,
          url: r.html_url,
          description: r.description,
          language: r.language,
          stars: r.stargazers_count,
        })),
    }
  } catch {
    return null
  }
}
