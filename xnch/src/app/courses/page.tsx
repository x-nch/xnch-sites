import Link from 'next/link'
import SiteHeader from '@/components/site/SiteHeader'
import SiteFooter from '@/components/site/SiteFooter'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Crash Courses',
  description:
    'One-day hands-on crash courses in AI infrastructure, platform infrastructure, and websites plus digital marketing.',
}
import { offers } from '@/lib/offers'
import { ServiceCard } from '@/components/ServiceCard'

export default function CoursesPage() {
  const courseOffers = offers.filter((o) => o.category === 'Course')

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* ================= HEADER ================= */}
      <SiteHeader />

      <main>
        {/* ================= HERO ================= */}
        <section className="border-b border-ink/10">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <p className="eyebrow mb-8">Crash Courses</p>
            <h1 className="display text-[clamp(2rem,4vw,3rem)]">
              Crash Courses
            </h1>
            <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-ink/70">
              One-day crash courses in AI infrastructure, platform infrastructure, and websites +
              digital marketing. Hands-on, no-fluff sessions for teams that need to ship.
            </p>
            {courseOffers.map((o) => (
              <ServiceCard key={o.id} offer={o} />
            ))}
            <div className="mt-12">
              <Link href="/contact" className="btn-brand">
                Enquire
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
