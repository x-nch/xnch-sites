import Link from 'next/link'
import SiteHeader from '@/components/site/SiteHeader'
import SiteFooter from '@/components/site/SiteFooter'
import { offers } from '@/lib/offers'
import { ServiceCard } from '@/components/ServiceCard'

export default function AuditPage() {
  const auditOffers = offers.filter((o) => o.id === 'audit')

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* ================= HEADER ================= */}
      <SiteHeader />

      <main>
        {/* ================= HERO ================= */}
        <section className="border-b border-ink/10">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <p className="eyebrow mb-8">Infrastructure Audit</p>
            <h1 className="display text-[clamp(2rem,4vw,3rem)]">
              Infrastructure Audit
            </h1>
            <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-ink/70">
              A paid reliability audit of your infrastructure — a foot-in-the-door to larger
              engagements. We review your stack, surface risks, and deliver an actionable report.
            </p>
            {auditOffers.map((o) => (
              <ServiceCard key={o.id} offer={o} />
            ))}
            <div className="mt-12">
              <Link href="/contact" className="btn-brand">
                Book audit
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <SiteFooter />
    </div>
  )
}
