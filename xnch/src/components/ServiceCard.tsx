import Link from 'next/link'
import { offers } from '@/lib/offers'

export function ServiceCard({ offer }: { offer: typeof offers[number] }) {
  return (
    <article className="panel border border-ink/10 p-8">
      <p className="eyebrow mb-4">{offer.category}</p>
      <h3 className="text-xl font-mono text-ink mb-4">{offer.title}</h3>
      <p className="text-ink/70 mb-4 text-sm">{offer.description}</p>
      <div className="mb-6">
        <span className="font-mono text-brand font-bold">{offer.price}</span>{' '}
        <span className="text-ink/50 text-[11px]">{offer.priceNote}</span>
      </div>
      <ul className="space-y-2 mb-6 text-sm text-ink/60">
        {offer.features.map((f) => (
          <li key={f} className="flex items-center gap-2">
            <span className="text-brand">▪</span> {f}
          </li>
        ))}
      </ul>
      <Link href={offer.ctaHref} className="btn-brand">
        {offer.ctaText}
      </Link>
    </article>
  )
}
