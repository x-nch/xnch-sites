'use client'

import { useState } from 'react'

// Kit (ConvertKit) form endpoint, configured via env so nothing is hardcoded.
// Set NEXT_PUBLIC_KIT_FORM_URL to the form action URL from your Kit form.
const KIT_FORM_URL = process.env.NEXT_PUBLIC_KIT_FORM_URL ?? ''

type Status = 'idle' | 'sending' | 'done' | 'error'

export function NewsletterSignup() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    if (!KIT_FORM_URL) {
      // No list wired yet: fall back to the contact inbox so the lead is not lost.
      window.location.href = `mailto:hello@x-nch.com?subject=Subscribe&body=${encodeURIComponent(email)}`
      return
    }
    setStatus('sending')
    try {
      const body = new FormData()
      body.append('email_address', email)
      const res = await fetch(KIT_FORM_URL, { method: 'POST', body, mode: 'no-cors' })
      void res
      setStatus('done')
      setEmail('')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex w-full max-w-sm items-stretch">
      <label htmlFor="newsletter-email" className="sr-only">Email address</label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@company.com"
        className="min-w-0 flex-1 border-0 bg-surface px-gutter-md py-2.5 font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      />
      <button type="submit" disabled={status === 'sending'} className="bg-primary px-gutter-md py-2.5 font-label text-label-mono-xs uppercase tracking-widest text-on-primary transition-colors duration-state-change ease-state-change hover:bg-on-surface disabled:opacity-60">
        {status === 'done' ? 'Subscribed' : status === 'sending' ? 'Sending…' : 'Subscribe'}
      </button>
      {status === 'error' && (
        <p className="w-full font-label text-label-mono-xs uppercase text-primary">Something went wrong - try again or email hello@x-nch.com</p>
      )}
    </form>
  )
}
