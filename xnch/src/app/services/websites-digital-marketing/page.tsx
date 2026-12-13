import Link from 'next/link'
import SiteHeader from '@/components/site/SiteHeader'
import SiteFooter from '@/components/site/SiteFooter'
import { offers } from '@/lib/offers'
import { ServiceCard } from '@/components/ServiceCard'

export default function WebsitesDmPage() {
  const websitesDmOffers = offers.filter((o) => o.id === 'websites-dm')

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* ================= HEADER ================= */}
      <SiteHeader />

      <main>
        {/* ================= HERO ================= */}
        <section className="border-b border-ink/10">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <p className="eyebrow mb-8">Website + Digital Marketing</p>
            <h1 className="display text-[clamp(2rem,4vw,3rem)]">
              Website Build + Digital Marketing
            </h1>
            <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-ink/70">
              Website creation, content management, and blog writing — a digital presence built
              to be maintained, not rebuilt every quarter.
            </p>
            {websitesDmOffers.map((o) => (
              <ServiceCard key={o.id} offer={o} />
            ))}
            <div className="mt-12">
              <Link href="/contact" className="btn-brand">
                Get a quote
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
