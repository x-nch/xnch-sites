import type { Metadata } from 'next'
import Link from 'next/link'
import { offers } from '@/lib/offers'
import { ServiceCard } from '@/components/ServiceCard'
import SiteHeader from '@/components/site/SiteHeader'
import SiteFooter from '@/components/site/SiteFooter'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Infrastructure audits, AI platform setup, reliability retainers, crash courses, and website builds from XNCH Systems. Fixed scope, clear deliverables.',
}

const DETAIL_HREF: Record<string, string> = {
  audit: '/services/audit',
  'ai-infra-setup': '/services/ai-infra-setup',
  'infra-platform': '/services/infra-platform',
  retainer: '/services/retainer',
  'websites-dm': '/services/websites-digital-marketing',
  'course-ai': '/courses',
  'course-infra': '/courses',
  'course-web': '/courses',
}

const GROUPS = [
  {
    title: 'AI & platform infrastructure',
    ids: ['audit', 'ai-infra-setup', 'infra-platform', 'retainer'],
  },
  {
    title: 'Courses & digital presence',
    ids: ['course-ai', 'course-infra', 'course-web', 'websites-dm'],
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />

      <main>
        <section className="border-b border-ink/10">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow mb-8">Services</p>
                <h1 className="display text-[clamp(2.75rem,7vw,5.5rem)]">
                  Engineering engagements, clearly scoped
                </h1>
                <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-ink/70">
                  Every engagement starts with a fixed scope and a written deliverable. Most
                  clients begin with a paid audit; the audit fee is credited toward any setup
                  engagement within 30 days.
                </p>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Link href="/pricing" className="btn-brand">
                    See pricing <span aria-hidden>→</span>
                  </Link>
                  <Link href="/contact" className="btn-ghost">
                    Talk to us
                  </Link>
                </div>
              </div>
              <div className="self-start">
                <p className="max-w-md text-[15px] leading-relaxed text-ink/70">
                  For teams running AI in production: audit your stack, harden the platform,
                  and keep it reliable with a monthly retainer. Courses and website work are
                  available for smaller teams.
                </p>
              </div>
            </div>
          </div>
        </section>

        {GROUPS.map((group) => (
          <section key={group.title} className="border-b border-ink/10">
            <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
              <h2 className="display text-[clamp(2rem,4vw,3rem)]">{group.title}</h2>
              <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {group.ids.map((id) => {
                  const offer = offers.find((o) => o.id === id)
                  if (!offer) return null
                  return (
                    <div key={id} className="flex flex-col">
                      <ServiceCard offer={offer} />
                      {DETAIL_HREF[id] && (
                        <Link
                          href={DETAIL_HREF[id]}
                          className="mt-3 inline-flex items-center font-mono text-[10px] uppercase tracking-[0.14em] text-ink/50 transition-colors hover:text-brand"
                        >
                          Full details →
                        </Link>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </section>
        ))}
      </main>

      <SiteFooter />
    </div>
  )
}
