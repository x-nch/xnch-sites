'use client'

import Link from 'next/link'
import SiteHeader from '@/components/site/SiteHeader'
import SiteFooter from '@/components/site/SiteFooter'

import { useState } from 'react'
import { getSupabaseBrowser } from '@/lib/supabase-browser'

const CALENDLY_URL = 'https://calendly.com/xnch-systems'

function formatError(err: unknown): string {
  if (err instanceof Error) return err.message || String(err)
  if (err === null || err === undefined) return String(err)
  try {
    return JSON.stringify(err)
  } catch {
    return String(err)
  }
}

function CustomerForm() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [company, setCompany] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('')
  const [saving, setSaving] = useState(false)
  const thankYou = status === 'Message sent successfully.'

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setStatus('')
    try {
      const sb = getSupabaseBrowser()
      if (!sb) throw new Error('Supabase client unavailable')
      const { error } = await sb.from('customers').insert({
        email,
        name: name || null,
        phone: phone || null,
        company: company || null,
        message: message || null,
      })
      if (error) throw error
      setStatus('Message sent successfully.')
      setEmail('')
      setName('')
      setPhone('')
      setMessage('')
      setCompany('')
    } catch (err: unknown) {
      setStatus(`Error: ${formatError(err)}`)
    } finally {
      setSaving(false)
    }
  }

  function resetForm() {
    setStatus('')
    setEmail('')
    setName('')
    setPhone('')
    setCompany('')
    setMessage('')
  }

  const isError = status.startsWith('Error')

  return (
    <section className="border-b border-ink/10 bg-paper-alt">
      <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow mb-6">{thankYou ? 'Thank you' : 'Start a project'}</p>
            <h2 className="display text-[clamp(2rem,4vw,3rem)]">
              {thankYou ? 'Message received' : 'Tell us what you need'}
            </h2>
            {thankYou ? (
              <>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink/70">{status}</p>
                <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink/70">
                  Book a discovery call to talk infrastructure, platform reliability, or AI systems.
                </p>
                <Link href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn-brand mt-8 inline-block">
                  Book a discovery call
                </Link>
                <p className="mt-6">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/60 underline underline-offset-4 hover:text-brand transition-colors"
                    style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
                  >
                    Submit another
                  </button>
                </p>
              </>
            ) : (
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink/70">
                Share a few details about your stack and what you need. Inquiries are reviewed
                manually and kept private.
              </p>
            )}
          </div>
          <div>
            {!thankYou && (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 420 }}>
              <div>
                <label style={{ display: 'block', marginBottom: 4 }}>Email</label>
                <input type="email" required placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: '100%', padding: 8 }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 4 }}>Name</label>
                <input type="text" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} style={{ width: '100%', padding: 8 }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 4 }}>Phone number</label>
                <input type="tel" placeholder="+1 555-000-0000" value={phone} onChange={(e) => setPhone(e.target.value)} style={{ width: '100%', padding: 8 }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 4 }}>Company</label>
                <input type="text" placeholder="Company name" value={company} onChange={(e) => setCompany(e.target.value)} style={{ width: '100%', padding: 8 }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 4 }}>Message</label>
                <textarea required placeholder="Write something..." value={message} onChange={(e) => setMessage(e.target.value)} style={{ width: '100%', minHeight: 120, padding: 8 }} />
              </div>
              <button type="submit" disabled={saving} style={{ padding: 10, cursor: saving ? 'not-allowed' : 'pointer' }}>
                {saving ? 'Sending…' : 'Send inquiry'}
              </button>
              {status && (
                <p style={{ marginTop: 12, color: isError ? '#d84e33' : 'inherit', fontWeight: isError ? 600 : 400 }}>{status}</p>
              )}
            </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />

      <main>
        <section className="border-b border-ink/10">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow mb-8">Contact</p>
                <h1 className="display text-[clamp(2.75rem,7vw,5.5rem)]">
                  Contact
                </h1>
                <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-ink/70">
                  Tell us about the system you are building. We take on a small number of
                  engagements at a time - audits, platform builds, and reliability retainers.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn-brand">
                    Book a discovery call
                  </Link>
                  <a href="mailto:hello@x-nch.com" className="btn-ghost">
                    hello@x-nch.com
                  </a>
                </div>
              </div>
              <div className="self-start">
                <p className="max-w-md text-[15px] leading-relaxed text-ink/70">
                  Use the form below or email directly. Inquiries are reviewed manually and
                  answered within two business days.
                </p>
              </div>
            </div>
          </div>
        </section>

        <CustomerForm />

        <section className="border-b border-ink/10 bg-paper-alt">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow mb-6">Reach me</p>
                <h2 className="display text-[clamp(2rem,4vw,3rem)]">
                  Email
                </h2>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink/70">
                  Direct line for infrastructure and platform reliability conversations.
                </p>
                <a href="mailto:hello@x-nch.com" className="mt-8 inline-flex items-center bg-ink text-paper px-8 py-4 text-sm font-mono uppercase tracking-[0.14em] hover:bg-ink/90 transition-colors">
                  hello@x-nch.com <span aria-hidden>→</span>
                </a>
              </div>
              <div>
                <p className="eyebrow mb-6">Professional</p>
                <h2 className="display text-[clamp(2rem,4vw,3rem)]">
                  LinkedIn
                </h2>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink/70">
                  Professional profile and work history.
                </p>
                <a href="https://linkedin.com/in/pavankumarkalle" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center bg-ink text-paper px-8 py-4 text-sm font-mono uppercase tracking-[0.14em] hover:bg-ink/90 transition-colors">
                  linkedin.com/in/pavankumarkalle <span aria-hidden>→</span>
                </a>
              </div>
            </div>
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow mb-6">Code</p>
                <h2 className="display text-[clamp(2rem,4vw,3rem)]">
                  GitHub
                </h2>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink/70">
                  Public repositories under xnchSystems.
                </p>
                <a href="https://github.com/x-nch" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center bg-ink text-paper px-8 py-4 text-sm font-mono uppercase tracking-[0.14em] hover:bg-ink/90 transition-colors">
                  github.com/x-nch <span aria-hidden>→</span>
                </a>
              </div>
              <div>
                <p className="eyebrow mb-6">Explore</p>
                <h2 className="display text-[clamp(2rem,4vw,3rem)]">
                  Projects
                </h2>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink/70">
                  Six public projects spanning AI infrastructure, terminal tooling, and developer experience.
                </p>
                <Link href="/projects" className="mt-8 inline-flex items-center bg-ink text-paper px-8 py-4 text-sm font-mono uppercase tracking-[0.14em] hover:bg-ink/90 transition-colors">
                  View projects <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
