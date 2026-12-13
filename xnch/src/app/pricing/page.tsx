import type { Metadata } from 'next'
import Link from 'next/link'
import SiteHeader from '@/components/site/SiteHeader'
import SiteFooter from '@/components/site/SiteFooter'

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'Fixed-scope infrastructure audits from ₹25,000, turnkey AI platform setup from ₹1,50,000, and monthly reliability retainers. Audit fees are credited toward setup.',
}

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <SiteHeader />

      <main>
        <section className="w-full py-space-xl bg-surface">
          <div className="mx-auto max-w-[1400px] px-gutter py-20 md:px-gutter md:py-28">
            <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_0.4fr] gap-12">
              <div>
                <p className="eyebrow mb-8">Pricing</p>
                <h1 className="font-headline-xl text-headline-xl text-on-surface tracking-tight">
                  Calibrated Engagements for Production AI Infrastructure
                </h1>
                <p className="font-body-lg text-body-lg text-secondary max-w-3xl">
                  No speculative hourly billing. Fixed-scope architectural audits, turnkey platform setups, and dedicated retainer partnerships built on operational SLA guarantees.
                </p>
                <div className="mt-12 flex flex-col sm:flex-row gap-4">
                  <Link href="/contact" className="btn-brand">
                    Book Audit — ₹25,000
                  </Link>
                  <Link href="/contact" className="btn-ghost flex-1 sm:flex-none text-center">
                    Request Setup Quote
                  </Link>
                  <Link href="/services" className="inline-flex items-center justify-center font-mono text-[11px] uppercase tracking-[0.14em] text-brand hover:underline">
                    All services →
                  </Link>
                </div>
              </div>
              <div className="self-start">
                <div className="panel border border-ink/10 p-8">
                  <p className="eyebrow mb-6">Quick Start</p>
                  <ul className="space-y-4 text-sm text-ink/60 font-mono">
                    <li className="flex items-start gap-3">
                      <span className="text-brand">▪</span>
                      <span>₹25,000 audit → credited toward setup</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-brand">▪</span>
                      <span>50% upfront, 50% on delivery</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-brand">▪</span>
                      <span>Setup in 2–4 weeks per pipeline</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-brand">▪</span>
                      <span>Retainer paid monthly in advance</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-space-xl bg-surface-container-low">
          <div className="mx-auto max-w-[1400px] px-gutter py-20 md:px-gutter md:py-28">
            <div className="text-center mb-16">
              <p className="eyebrow mb-4">Three engagement types</p>
              <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
                Choose your entry point
              </h2>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              <article className="panel border border-ink/10 p-8 hover:border-brand/50 transition-colors">
                <div className="flex flex-col gap-4">
                  <p className="eyebrow mb-2">Infrastructure Audit</p>
                  <h3 className="text-xl font-mono text-ink mb-4">₹25,000</h3>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-ink/45 font-mono">One-time</span>
                </div>
                <p className="mt-6 text-sm text-ink/70 leading-relaxed">
                  Paid reliability audit — foot-in-the-door to larger engagements. We review your AI/ML or platform stack and deliver a 30-day remediation roadmap.
                </p>
                <ul className="mt-8 space-y-3 text-sm text-ink/60 font-mono">
                  <li className="flex items-start gap-3">
                    <span className="text-brand">▪</span>
                    <span>Security &amp; permission review</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-brand">▪</span>
                    <span>RAG accuracy &amp; MCP governance check</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-brand">▪</span>
                    <span>K8s/cloud hardening audit</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-brand">▪</span>
                    <span>Audit fee credited toward setup</span>
                  </li>
                </ul>
                <Link href="/contact" className="mt-8 inline-flex items-center gap-2 btn-brand">
                  Audit
                  <span aria-hidden>→</span>
                </Link>
              </article>

              <article className="panel border border-ink/10 p-8 hover:border-brand/50 transition-colors bg-ink text-paper">
                <div className="flex flex-col gap-4">
                  <p className="eyebrow mb-2">AI Infrastructure Setup</p>
                  <h3 className="text-xl font-mono text-paper mb-4">₹1,50,000</h3>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-paper/60 font-mono">Starts from</span>
                </div>
                <p className="mt-6 text-sm text-paper/70 leading-relaxed">
                  Production-ready client infrastructure setup. Hardened Kubernetes deployment, vLLM / TensorRT-LLM serving pipelines, distributed Redis/Postgres vector state, and custom agent control planes with failover policies.
                </p>
                <ul className="mt-8 space-y-3 text-sm text-paper/60 font-mono">
                  <li className="flex items-start gap-3">
                    <span className="text-brand">▪</span>
                    <span>Single pipeline: RAG or MCP bridge</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-brand">▪</span>
                    <span>K8s + cloud (AWS/GCP/Azure) hardening</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-brand">▪</span>
                    <span>Policy &amp; eval pipelines</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-brand">▪</span>
                    <span>50% upfront, 50% on delivery</span>
                  </li>
                </ul>
                <Link href="/contact" className="mt-8 inline-flex items-center gap-2 btn-ghost border-paper/25 text-paper hover:border-brand hover:text-paper">
                  Setup
                  <span aria-hidden>→</span>
                </Link>
              </article>

              <article className="panel border border-ink/10 p-8 hover:border-brand/50 transition-colors">
                <div className="flex flex-col gap-4">
                  <p className="eyebrow mb-2">Monthly Reliability Retainer</p>
                  <h3 className="text-xl font-mono text-ink mb-4">₹1,50,000</h3>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-ink/60 font-mono">Per month</span>
                </div>
                <p className="mt-6 text-sm text-ink/70 leading-relaxed">
                  Ongoing platform reliability. On-call support, monthly review, incident response, and cost optimization for your live AI infrastructure.
                </p>
                <ul className="mt-8 space-y-3 text-sm text-ink/60 font-mono">
                  <li className="flex items-start gap-3">
                    <span className="text-brand">▪</span>
                    <span>On-call support</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-brand">▪</span>
                    <span>Monthly reliability review</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-brand">▪</span>
                    <span>Incident response &amp; postmortems</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-brand">▪</span>
                    <span>Paid monthly in advance</span>
                  </li>
                </ul>
                <Link href="/contact" className="mt-8 inline-flex items-center gap-2 btn-brand">
                  Retainer
                  <span aria-hidden>→</span>
                </Link>
              </article>
            </div>

            <div className="mt-16 panel border border-ink/10 p-8 text-center">
              <p className="eyebrow mb-4">Custom Needs?</p>
              <h3 className="text-xl font-mono text-ink mb-4">Crash Courses &amp; Websites</h3>
              <p className="mt-4 text-sm text-ink/70 leading-relaxed max-w-md mx-auto">
                One-day crash courses: AI Infra, Infrastructure, or Websites + Digital Marketing. Plus website build, content management, and blog writing.
              </p>
              <Link href="/contact" className="mt-8 inline-flex items-center gap-2 btn-ghost">
                Enquire
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="border-b border-ink/10">
            <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="text-center mb-16">
              <p className="eyebrow mb-4">Frequently Asked</p>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Questions
              </h2>
            </div>
            <div className="max-w-2xl mx-auto space-y-4">
              <div className="panel border border-ink/10 p-6">
                <p className="font-mono text-[13px] text-ink font-bold">Does the ₹25,000 audit fee get credited toward setup?</p>
                <p className="mt-3 text-sm text-ink/70 font-mono leading-relaxed">
                  Yes. The full audit fee is credited toward any setup engagement within 30 days of the audit.
                </p>
              </div>
              <div className="panel border border-ink/10 p-6">
                <p className="font-mono text-[13px] text-ink font-bold">What's included in the monthly retainer?</p>
                <p className="mt-3 text-sm text-ink/70 font-mono leading-relaxed">
                  On-call support, monthly reliability review, incident response, and cost optimization for your live AI infrastructure. Paid in advance each month.
                </p>
              </div>
              <div className="panel border border-ink/10 p-6">
                <p className="font-mono text-[13px] text-ink font-bold">How long does setup take?</p>
                <p className="mt-3 text-sm text-ink/70 font-mono leading-relaxed">
                  2–4 weeks per pipeline (RAG or MCP bridge), including governance, permission boundaries, and audit trails. Larger engagements scope as fixed-price milestones.
                </p>
              </div>
              <div className="panel border border-ink/10 p-6">
                <p className="font-mono text-[13px] text-ink font-bold">How do I pay?</p>
                <p className="mt-3 text-sm text-ink/70 font-mono leading-relaxed">
                  UPI, bank transfer (NEFT/RTGS), or payment link. 50% upfront, 50% on delivery for setup; retainer paid monthly in advance.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-brand text-paper-card">
          <div className="mx-auto flex max-w-[1400px] flex-col gap-8 px-6 py-20 md:flex-row md:items-center md:justify-between md:px-10 md:py-24">
            <div>
              <h2 className="display text-[clamp(1.75rem,3.6vw,2.75rem)] text-paper-card">
                Ready to harden your AI infra?
              </h2>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-paper-card/70">
                Start with a ₹25,000 infrastructure audit. Credit applies toward setup.
              </p>
            </div>
            <Link href="/contact" className="inline-flex shrink-0 items-center gap-2 border border-paper-card/60 px-8 py-4 font-mono text-[11px] uppercase tracking-[0.14em] text-paper-card transition-colors hover:bg-paper-card hover:text-brand">
              Buy Audit
              <span aria-hidden>→</span>
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
