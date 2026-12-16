'use client'
import { Printer } from 'lucide-react'

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex min-h-11 items-center gap-2 rounded-sm border border-accent bg-accent px-5 font-serif text-[15px] font-medium text-accent-ink transition-colors hover:border-accent-2 hover:bg-accent-2 active:bg-accent-2"
    >
      <Printer size={15} aria-hidden /> Print or save as PDF
    </button>
  )
}
