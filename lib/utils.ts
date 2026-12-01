import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Format an ISO date in UTC so the output never shifts with the reader's timezone. */
export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = {}) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
    ...opts,
  }).format(new Date(iso))
}

/** Prefix a root-relative asset path with the deploy sub-path (only set on GitHub Pages). */
export function withBase(src: string) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
  return base && src.startsWith('/') && !src.startsWith('//') ? base + src : src
}
