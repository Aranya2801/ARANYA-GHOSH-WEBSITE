'use client'
import { useState } from 'react'
import { Send } from 'lucide-react'

type State = { kind: 'idle' } | { kind: 'sending' } | { kind: 'ok' } | { kind: 'error'; message: string }

const field =
  'w-full border border-line/20 bg-bg-2 px-3 py-2.5 text-sm text-strong placeholder:text-muted/70 focus:border-pro-cyan'

const label = 'grid gap-1.5 text-[13px] text-muted'

// The GitHub Pages copy has no server, so the form hands the message to the
// visitor's mail app instead of posting to /api/contact.
const STATIC = process.env.NEXT_PUBLIC_STATIC === '1'

export default function ContactForm({ email }: { email: string }) {
  const [state, setState] = useState<State>({ kind: 'idle' })

  function openMailApp(form: HTMLFormElement) {
    const d = new FormData(form)
    const subject = String(d.get('subject') || 'Hello from your website')
    const body = `${d.get('message') ?? ''}\n\n${d.get('name') ?? ''} <${d.get('email') ?? ''}>`
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    if (STATIC) {
      // noValidate turns off the browser's checks, so run them before handing off to the mail app.
      if (!form.reportValidity()) return
      return openMailApp(form)
    }
    const data = Object.fromEntries(new FormData(form).entries())
    setState({ kind: 'sending' })
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = (await res.json().catch(() => ({}))) as { error?: string }
      if (!res.ok) {
        setState({ kind: 'error', message: json.error ?? `The server refused the message (error ${res.status}). Try again, or email me directly.` })
        return
      }
      form.reset()
      setState({ kind: 'ok' })
    } catch {
      setState({ kind: 'error', message: 'The message could not reach the server. Try again, or email me directly.' })
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      <div className="grid gap-4 md:grid-cols-2">
        <label className={label}>
          Name
          <input name="name" required maxLength={100} autoComplete="name" className={field} />
        </label>
        <label className={label}>
          Email
          <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
        </label>
      </div>
      <label className={label}>
        Subject (optional)
        <input name="subject" maxLength={150} className={field} />
      </label>
      <label className={label}>
        Message
        <textarea name="message" required rows={6} minLength={10} maxLength={4000} className={field} />
      </label>

      {/* Honeypot — real people never see or fill this */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={state.kind === 'sending'}
          className="inline-flex items-center gap-2 border border-pro-cyan bg-pro-cyan/10 px-5 py-2.5 font-mono text-[13px] text-pro-cyan transition-colors hover:bg-pro-cyan/20 disabled:opacity-60"
        >
          <Send size={13} aria-hidden /> {state.kind === 'sending' ? 'Sending…' : STATIC ? 'Open in mail app' : 'Send message'}
        </button>
        <p role="status" aria-live="polite" className="font-mono text-xs">
          {state.kind === 'ok' && <span className="text-research-green">Sent. Thank you, I&apos;ll reply by email.</span>}
          {state.kind === 'error' && (
            <span className="text-diary-rose">
              {state.message} (<a className="underline" href={`mailto:${email}`}>{email}</a>)
            </span>
          )}
        </p>
      </div>
    </form>
  )
}
