import Link from 'next/link'
import { offers } from '@/lib/offers'
import { ServiceCard } from '@/components/ServiceCard'

const NAV = [
  { label: 'Models', href: '/nexi' },
  { label: 'Architecture', href: '/architecture' },
  { label: 'Artifacts', href: '/xnch' },
  { label: 'Notes', href: '/perspectives' },
]

export default function InfraPlatformPage() {
  const infraOffers = offers.filter(
    (o) => o.category === 'Infra' && o.id !== 'audit' && o.id !== 'retainer'
  )

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* ================= HEADER ================= */}
      <header className="border-b border-ink/10">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 md:px-10">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid h-7 w-7 place-items-center border border-brand text-brand">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            </span>
            <span className="leading-none">
              <span className="block font-mono text-[12px] uppercase tracking-[0.2em]">
                xnchsystems
              </span>
              <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-ink/45">
                governed autonomy
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/60 transition-colors hover:text-brand"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link href="/early-circle" className="btn-brand">
            Request access
          </Link>
        </div>
      </header>

      <main>
        {/* ================= HERO ================= */}
        <section className="border-b border-ink/10">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <p className="eyebrow mb-8">Platform / Infrastructure</p>
            <h1 className="display text-[clamp(2rem,4vw,3rem)]">
              Platform & Reliability Setup
            </h1>
            <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-ink/70">
              Kubernetes, Cloud (AWS/GCP/Azure), IaC, Ansible, and platform hardening — operated
              infrastructure that stays boring enough to debug, and reliable enough to trust.
            </p>
            {infraOffers.map((o) => (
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
      <footer className="bg-ink text-paper">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-10">
          <div className="flex items-center gap-3">
            <span className="grid h-6 w-6 place-items-center border border-brand">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/70">
              xnchsystems · governed autonomy
            </span>
          </div>
          <div className="flex flex-wrap gap-6 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/45">
            <Link href="/perspectives" className="transition-colors hover:text-brand">
              Notes
            </Link>
            <Link href="/architecture" className="transition-colors hover:text-brand">
              Architecture
            </Link>
            <Link href="/terms" className="transition-colors hover:text-brand">
              Terms
            </Link>
            <Link href="/privacy" className="transition-colors hover:text-brand">
              Privacy
            </Link>
            <span>© 2026 XNCH</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
