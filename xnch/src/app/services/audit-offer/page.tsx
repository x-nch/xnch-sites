import Link from 'next/link'
import type { Metadata } from 'next'
import SiteHeader from '@/components/site/SiteHeader'
import SiteFooter from '@/components/site/SiteFooter'
import { CHECKOUT_LINKS, checkoutHref } from '@/lib/checkout'

export const metadata: Metadata = {
  title: 'AI Infrastructure Audit - XNCH',
  description:
    'A fixed-scope, fixed-price audit of your AI stack: reliability, security, cost, and an action plan you can execute.',
}

const CALENDLY = 'https://calendly.com/xnch-systems'

const DELIVERABLES = [
  ['Stack inventory', 'Every service, model endpoint, agent, MCP server, data store and credential path you actually run.'],
  ['Reliability review', 'Failure domains, single points of failure, restart behavior, and what breaks first under load.'],
  ['Security review', 'Secret handling, tool permissions, approval gates, network exposure, and prompt-injection surface.'],
  ['Cost review', 'Where you pay for idle capacity, duplicate tools, or model calls that a cheaper path would serve.'],
  ['Prioritized action plan', 'A ranked list with effort, risk and expected impact - written so a single engineer can execute it.'],
  ['Debrief call', '60 minutes walking through findings, with time for questions.'],
]

const STATS: Array<[string, string]> = [
  ['Format', '5 business days from kickoff'],
  ['Input', 'Read-only access or a walkthrough session'],
  ['Output', 'Written report + 60-min debrief'],
  ['Scope', 'One system or one team stack'],
]

const FAQ = [
  ['What does it cost?', 'A fixed one-time fee, shown above. You pay a deposit to hold the slot; the balance is due at delivery.'],
  ['What access do you need?', 'As little as possible. A read-only repo clone, architecture docs, and one call is usually enough. Credentials are never stored.'],
  ['What if we are pre-production?', 'That is often the best time - the audit becomes a launch-readiness review.'],
  ['What happens after?', 'You keep the full report. Most clients then ask for a retainer to execute the top items; that is optional.'],
]

export default function AuditOfferPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />
      <main>
        <section className="border-b border-ink/10">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="grid gap-12 md:grid-cols-[1.2fr_0.8fr] md:items-start">
              <div>
                <p className="eyebrow mb-8">AI Infrastructure Audit</p>
                <h1 className="display max-w-3xl text-[clamp(2.5rem,6vw,5rem)]">
                  Know exactly where your AI stack will fail before it does.
                </h1>
                <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-ink/70">
                  A fixed-scope, fixed-price review of the systems you run agents, models and data on -
                  delivered as a written report and a debrief, not a slide deck.
                </p>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Link href={checkoutHref(CHECKOUT_LINKS.auditDeposit)} className="btn-brand">
                    Reserve a slot
                  </Link>
                  <Link href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                    Book a 15-min call
                  </Link>
                </div>
                {!CHECKOUT_LINKS.auditDeposit && (
                  <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-ink/40">
                    Deposit checkout link pending - reserve via /contact until checkout is live.
                  </p>
                )}
              </div>
              <aside className="border border-ink/12 bg-paper-alt p-8">
                <p className="eyebrow mb-6">At a glance</p>
                <dl className="space-y-5">
                  {STATS.map(([k, v]) => (
                    <div key={k}>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/45">{k}</dt>
                      <dd className="mt-1 text-[15px] text-ink/80">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-8 border-t border-ink/10 pt-6">
                  <p className="text-[14px] leading-relaxed text-ink/60">
                    Built by the team that runs governed agents, MCP bridges and headless ops in production.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section className="border-b border-ink/10 bg-paper-alt">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <p className="eyebrow mb-6">What you get</p>
            <h2 className="display max-w-2xl text-[clamp(2rem,4vw,3rem)]">Six deliverables, one document.</h2>
            <div className="mt-14 grid gap-px border border-ink/10 bg-ink/10 md:grid-cols-2 lg:grid-cols-3">
              {DELIVERABLES.map(([title, body], i) => (
                <div key={title} className="bg-paper p-8">
                  <p className="font-mono text-[11px] tracking-[0.16em] text-brand">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-4 text-lg font-medium tracking-tight">{title}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-ink/60">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-ink/10">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <p className="eyebrow mb-6">How it runs</p>
            <h2 className="display max-w-2xl text-[clamp(2rem,4vw,3rem)]">Kickoff Monday, report Friday.</h2>
            <ol className="mt-14 grid gap-10 md:grid-cols-4">
              {[
                ['Reserve', 'Pay the deposit (or contact us). You get a kickoff link the same day.'],
                ['Kickoff', '45 minutes: what you run, what hurts, what you need decided.'],
                ['Audit', 'Five days of review against the six deliverables. Questions by email.'],
                ['Debrief', 'Report delivered, then a 60-minute walkthrough and a prioritized plan.'],
              ].map(([t, b], i) => (
                <li key={t}>
                  <p className="font-mono text-[11px] tracking-[0.16em] text-ink/40">STEP {String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-3 text-lg font-medium tracking-tight">{t}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-ink/60">{b}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-b border-ink/10 bg-paper-alt">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <p className="eyebrow mb-6">Questions</p>
            <div className="mt-10 max-w-3xl space-y-8">
              {FAQ.map(([q, a]) => (
                <div key={q} className="border-b border-ink/10 pb-8 last:border-b-0">
                  <h3 className="text-lg font-medium tracking-tight">{q}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink/60">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="flex flex-col gap-8 border border-ink/12 p-10 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="display text-[clamp(1.75rem,3.5vw,2.5rem)]">Ready to see the whole picture?</h2>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink/60">
                  Reserve a slot, or book a short call first if you want to scope it.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href={checkoutHref(CHECKOUT_LINKS.auditDeposit)} className="btn-brand">Reserve a slot</Link>
                <Link href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn-ghost">Book a call</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
