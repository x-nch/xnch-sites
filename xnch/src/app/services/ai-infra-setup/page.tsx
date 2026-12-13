import Link from 'next/link'
import SiteHeader from '@/components/site/SiteHeader'
import SiteFooter from '@/components/site/SiteFooter'
import { offers } from '@/lib/offers'
import { ServiceCard } from '@/components/ServiceCard'

export default function AIInfraSetupPage() {
  const aiOffers = offers.filter((o) => o.category === 'AI/ML')

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* ================= HEADER ================= */}
      <SiteHeader />

      <main>
        {/* ================= HERO ================= */}
        <section className="border-b border-ink/10">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <p className="eyebrow mb-8">AI/ML Infrastructure</p>
            <h1 className="display text-[clamp(2rem,4vw,3rem)]">
              AI Infrastructure Setup
            </h1>
            <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-ink/70">
              Production-ready AI/ML infrastructure for agentic systems. RAG pipelines, MCP
              servers, Plugins, and Agentic workflows — built to run on the same governed
              foundation that powers xnchSystems. Starts from ₹25,000.
            </p>
            {aiOffers.map((o) => (
              <ServiceCard key={o.id} offer={o} />
            ))}
            <div className="mt-12">
              <Link href="/contact" className="btn-brand">
                Get in touch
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
