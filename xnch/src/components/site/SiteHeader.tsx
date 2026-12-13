import Link from 'next/link'

const NAV = [
  { label: 'Architecture', href: '/architecture' },
  { label: 'Services', href: '/services' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Notes', href: '/perspectives' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
]

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-outline-variant bg-surface/95">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-gutter-lg px-page-margin">
        <Link href="/" className="group flex items-center gap-gutter-md">
          <span className="flex h-7 w-7 items-center justify-center border border-primary bg-surface">
            <span className="h-2 w-2 bg-primary" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-label text-label-mono-md uppercase tracking-widest text-on-surface">
              XNCH
            </span>
            <span className="mt-1 font-label text-label-mono-xs uppercase text-on-surface-variant">
              Governed Autonomy
            </span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-gutter-xl md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-label text-label-mono-sm uppercase text-on-surface-variant transition-colors duration-state-change ease-state-change hover:text-on-surface"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-md">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-primary px-gutter-md py-2.5 font-label text-label-mono-sm uppercase tracking-widest text-on-primary transition-colors duration-state-change ease-state-change hover:bg-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            Book a review
          </Link>
          <details className="relative md:hidden">
            <summary className="cursor-pointer list-none font-label text-label-mono-sm uppercase text-on-surface-variant [&::-webkit-details-marker]:hidden">
              Menu
            </summary>
            <div className="absolute right-0 z-50 mt-3 flex w-56 flex-col gap-gutter-sm border border-outline-variant bg-surface p-gutter-md">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="font-label text-label-mono-sm uppercase text-on-surface-variant transition-colors hover:text-on-surface"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  )
}
