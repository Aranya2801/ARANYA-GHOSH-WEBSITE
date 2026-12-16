'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, Moon, Search, Sun, X } from 'lucide-react'
import { NAV, SITE } from '@/lib/site'
import { cn } from '@/lib/utils'

type Theme = 'dark' | 'light'

export function setTheme(next: Theme) {
  document.documentElement.dataset.theme = next
  try {
    localStorage.setItem('theme', next)
  } catch {
    /* private mode — theme just won't persist */
  }
}

export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

const iconBtn =
  'flex h-11 w-11 items-center justify-center rounded-sm text-ink transition-colors hover:bg-bg-2 active:bg-bg-3'

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [theme, setThemeState] = useState<Theme | null>(null)
  const [mac, setMac] = useState(false)

  useEffect(() => {
    setThemeState(currentTheme())
    setMac(/Mac|iPhone|iPad/.test(navigator.platform))
  }, [])

  useEffect(() => setOpen(false), [pathname])

  function toggleTheme() {
    const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark'
    setTheme(next)
    setThemeState(next)
  }

  return (
    <header className="no-print sticky top-0 z-50 border-b-2 border-line bg-bg px-5 md:px-10">
      <nav aria-label="Primary" className="mx-auto flex min-h-16 max-w-6xl items-center gap-4">
        <Link href="/" className="mr-auto font-serif text-lg font-semibold tracking-tight text-strong no-underline">
          {SITE.name}
        </Link>

        <ul className="hidden items-center gap-5 font-serif text-[15px] font-medium md:flex">
          {NAV.map((item) => {
            const active = pathname.startsWith(item.href)
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'inline-block py-3 text-strong underline-offset-[0.3em]',
                    active ? 'underline decoration-accent decoration-2' : 'no-underline hover:underline hover:decoration-accent'
                  )}
                >
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('open-palette'))}
            className="hidden h-11 items-center gap-2 rounded-sm px-3 font-serif text-[15px] font-medium text-ink transition-colors hover:bg-bg-2 active:bg-bg-3 sm:flex"
            aria-label="Search the site"
          >
            <Search size={15} aria-hidden />
            <span className="num text-[13px] text-muted">{mac ? '⌘K' : 'Ctrl K'}</span>
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className={iconBtn}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <Sun size={16} aria-hidden /> : <Moon size={16} aria-hidden />}
          </button>
          <a
            href={`mailto:${SITE.email}`}
            className="ml-2 hidden py-3 font-serif text-[15px] font-medium text-strong underline decoration-accent lg:inline-block"
          >
            Write to me
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={cn(iconBtn, 'md:hidden')}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="-mx-5 border-t border-line/30 bg-bg px-5 md:hidden">
          <ul className="mx-auto max-w-6xl font-serif text-lg font-medium">
            {NAV.map((item) => (
              <li key={item.href} className="border-b border-line/30">
                <Link
                  href={item.href}
                  aria-current={pathname.startsWith(item.href) ? 'page' : undefined}
                  className={cn(
                    'block py-3.5 text-strong no-underline',
                    pathname.startsWith(item.href) && 'underline decoration-accent decoration-2'
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="border-b border-line/30">
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  window.dispatchEvent(new Event('open-palette'))
                }}
                className="block w-full py-3.5 text-left text-strong"
              >
                Search the site
              </button>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="block py-3.5 text-strong underline decoration-accent">
                Write to me
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
