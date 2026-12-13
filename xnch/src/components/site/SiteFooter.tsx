import Link from 'next/link'
import { NewsletterSignup } from '@/components/NewsletterSignup'

const COLUMNS = [
  {
    title: 'Platform',
    span: 'md:col-span-2',
    links: [
      { label: 'Architecture', href: '/architecture' },
      { label: 'Nexi', href: '/nexi' },
      { label: 'Artifacts', href: '/xnch' },
      { label: 'Notes', href: '/perspectives' },
    ],
  },
  {
    title: 'Services',
    span: 'md:col-span-2',
    links: [
      { label: 'All services', href: '/services' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Early Circle', href: '/early-circle' },
      { label: 'Courses', href: '/courses' },
    ],
  },
  {
    title: 'Company',
    span: 'md:col-span-3',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Projects', href: '/projects' },
      { label: 'Contact', href: '/contact' },
    ],
  },
]

export default function SiteFooter() {
  return (
    <footer className="border-t border-outline-variant bg-surface-dark text-on-surface-dark">
      <div className="mx-auto flex max-w-7xl flex-col gap-gutter-xl px-page-margin py-section-lg">
        <div className="grid grid-cols-1 gap-gutter-xl md:grid-cols-12">
          <div className="flex flex-col gap-gutter-md md:col-span-5">
            <div className="flex items-center gap-gutter-sm">
              <span className="flex h-4 w-4 items-center justify-center border border-primary">
                <span className="h-1.5 w-1.5 bg-primary" />
              </span>
              <span className="font-label text-label-mono-sm uppercase tracking-widest text-on-surface-dark">
                XNCH Systems
              </span>
            </div>
            <p className="max-w-sm font-body text-body-sm text-on-surface-dark-muted">
              Governed agent runtimes and GPU inference infrastructure. Designed, deployed, and
              operated from Bengaluru, India.
            </p>
            <div className="flex flex-col gap-gutter-xs pt-gutter-sm">
              <span className="font-label text-label-mono-xs uppercase text-on-surface-dark-muted">
                Notes &amp; research, occasionally
              </span>
              <NewsletterSignup />
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title} className={`flex flex-col gap-gutter-sm ${col.span}`}>
              <span className="font-label text-label-mono-xs uppercase text-on-surface-dark-muted">
                {col.title}
              </span>
              <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-on-surface-dark">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="transition-colors hover:text-on-surface-dark-muted">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-start justify-between gap-gutter-md border-t border-on-surface-dark-muted/20 pt-gutter-lg font-label text-label-mono-xs uppercase text-on-surface-dark-muted sm:flex-row sm:items-center">
          <span>© 2026 XNCH Systems</span>
          <div className="flex flex-wrap items-center gap-gutter-lg">
            <a href="mailto:hello@x-nch.com" className="transition-colors hover:text-on-surface-dark">
              hello@x-nch.com
            </a>
            <Link href="/privacy" className="transition-colors hover:text-on-surface-dark">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-on-surface-dark">
              Terms
            </Link>
            <a
              href="https://x.com/xnch"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-on-surface-dark"
            >
              X
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
