import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-center px-5 py-16 md:px-10">
      <p className="num text-[15px] text-muted">Error 404</p>
      <h1 className="mt-2 font-serif text-[clamp(2.75rem,8vw,6rem)] font-semibold leading-[0.95] tracking-[-0.035em]">Page not found</h1>
      <p className="mt-5 max-w-[48ch] text-[1.15rem] text-ink">
        That page doesn&apos;t exist or has moved. Search the site with Ctrl or ⌘ and K, or go back to the home page.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-11 w-fit items-center rounded-sm border border-strong px-5 font-serif text-[15px] font-medium text-strong no-underline transition-colors hover:bg-bg-2 active:bg-bg-3"
      >
        Back to home
      </Link>
    </div>
  )
}
