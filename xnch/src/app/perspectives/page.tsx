import Link from 'next/link'
import SiteHeader from '@/components/site/SiteHeader'
import SiteFooter from '@/components/site/SiteFooter'
import { NotesIndex } from '@/components/note/NotesIndex'
import { NOTES } from '@/lib/notes'

export default function PerspectivesPage() {
  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <SiteHeader />

      <main>
        <div className="mx-auto flex max-w-7xl flex-col gap-gutter-xl px-page-margin py-section-md">
          {/* Classification Bar */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md font-label text-label-mono-xs uppercase">
            <div className="flex items-center gap-gutter-sm">
              <span className="text-primary">DOC-ID: XNCH-PERS-00</span>
              <span className="text-outline">/</span>
              <span className="text-on-surface-variant">
                CLASSIFICATION: PUBLIC TECHNICAL NOTES
              </span>
            </div>
            <span className="text-on-surface-variant tabular-nums">
              ARCHIVE COUNT: {String(NOTES.length).padStart(2, '0')} NOTES + 01 MONOGRAPH
            </span>
          </div>

          {/* Index Header */}
          <section className="flex max-w-2xl flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span
                role="status"
                aria-label="Perspectives section"
                className="inline-block h-2 w-2 bg-primary"
              />
              <span className="font-label text-label-mono-xs uppercase text-on-surface-variant">
                03 PERSPECTIVES // RESEARCH NOTES
              </span>
            </div>

            <h1 className="text-balance font-display text-display-lg-mobile text-on-surface md:text-display-lg">
              Notes from the systems we build
            </h1>

            <p className="text-pretty font-body text-body-lg text-on-surface-variant">
              Short technical notes on agents, infrastructure, and the operating discipline behind
              them. Each note is written from work actually done, and says where the evidence
              stops.
            </p>
          </section>

          <NotesIndex notes={NOTES} />

          {/* Long Form Monograph Callout */}
          <article className="flex flex-col justify-between gap-gutter-lg border border-outline-variant bg-surface-container-low p-gutter-xl md:flex-row md:items-center">
            <div className="flex max-w-3xl flex-col gap-gutter-xs">
              <span className="font-label text-label-mono-xs uppercase text-on-surface-variant">
                // LONG FORM
              </span>
              <h2 className="font-headline text-title-lg text-on-surface">
                AI Without Illusions: Why Autonomous Agents Demand Deterministic Control Planes
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                The full research monograph on deterministic pre-execution validation and
                transactional rollback for autonomous agents.
              </p>
            </div>
            <footer className="shrink-0">
              <Link
                href="/perspectives/monograph"
                className="inline-flex items-center justify-center bg-primary px-gutter-lg py-3 font-label text-label-mono-sm uppercase tracking-widest text-on-primary transition-colors duration-state-change ease-state-change hover:bg-on-surface"
              >
                Read monograph
              </Link>
            </footer>
          </article>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
