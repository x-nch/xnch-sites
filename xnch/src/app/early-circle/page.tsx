import Link from 'next/link'
import SiteHeader from '@/components/site/SiteHeader'
import SiteFooter from '@/components/site/SiteFooter'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Early Circle',
  description:
    'Early Circle is a small, curated group with early access to Nexi, direct insight into XNCH research, and influence over how the system develops.',
}

export default function EarlyCirclePage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />

      <main>
        <section className="border-b border-ink/10">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow mb-8">Early Circle</p>
                <h1 className="display text-[clamp(2.75rem,7vw,5.5rem)]">
                  Join a Small Group
                </h1>
                <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-ink/70">
                  A small group of thoughtful individuals building the future of responsible
                  intelligence. Early Circle members receive early access, direct insight,
                  community, and influence.
                </p>
              </div>
              <div className="self-start">
                <p className="max-w-md text-[15px] leading-relaxed text-ink/70">
                  Limited to ensure meaningful engagement. We're building a carefully curated
                  community of people who understand that the shape of intelligence matters
                  as much as its capabilities.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-ink/10 bg-paper-alt">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow mb-6">What Members Receive</p>
                <h2 className="display text-[clamp(2rem,4vw,3rem)]">
                  Early Circle Benefits
                </h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ['Early Access', 'Be among the first to experience Nexi and provide feedback that shapes its development.'],
                  ['Direct Insight', 'Regular updates on our research, architecture decisions, and philosophical approach.'],
                  ['Community', 'Connect with others who are deeply thinking about the future of intelligent systems.'],
                  ['Influence', 'Your perspectives and feedback directly influence how we build and deploy our technology.'],
                ].map(([title, desc]) => (
                  <div key={title} className="border border-ink/12 p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 mb-2">{title}</p>
                    <p className="mt-1 text-[13px] text-ink/70">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-ink/10">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow mb-6">Who We&#39;re Seeking</p>
                <h2 className="display text-[clamp(2rem,4vw,3rem)]">
                  Curated Community
                </h2>
                <p className="max-w-md text-[15px] leading-relaxed text-ink/70">
                  Early Circle is limited to ensure meaningful engagement. We&#39;re building a
                  carefully curated community of people who understand that the shape of
                  intelligence matters as much as its capabilities.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ['Researchers & Philosophers', 'Those thinking deeply about alignment, ethics, and the nature of intelligence beyond technical metrics.'],
                  ['Engineers & Builders', 'Technical founders who prioritize responsibility over growth, and want to build differently.'],
                  ['Policy & Governance Experts', 'People working on the regulatory and societal frameworks that will shape AI&rsquo;s role.'],
                  ['Investors & Founders', 'Long-term thinkers who understand that the biggest opportunities lie in responsible approaches.'],
                ].map(([title, desc]) => (
                  <div key={title} className="border border-ink/12 p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 mb-2">{title}</p>
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink/40">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-ink/10 bg-paper-alt2">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="text-center">
              <p className="eyebrow mb-8">Apply</p>
              <h2 className="display text-[clamp(2rem,4vw,3rem)]">
                Request Access
              </h2>
              <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-ink/70">
                Spaces are limited to ensure quality of discussion. We carefully select participants
                to create a diverse, high-caliber group.
              </p>
              <div className="mt-10 flex flex-wrap gap-3 justify-center">
                <Link href="/contact" className="btn-brand">
                  Contact us <span aria-hidden>→</span>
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