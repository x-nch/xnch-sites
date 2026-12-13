import type { ReactNode } from 'react'
import Link from 'next/link'
import SiteHeader from '@/components/site/SiteHeader'
import SiteFooter from '@/components/site/SiteFooter'
import { NoteEngagement } from '@/components/note/NoteEngagement'
import { NoteToc } from '@/components/note/NoteToc'

type NoteShellProps = {
  eyebrow: string
  title: string
  date: string
  readTime: string
  abstract: string
  children: ReactNode
}

export function NoteShell({ eyebrow, title, date, readTime, abstract, children }: NoteShellProps) {
  const [crumb, ...rest] = eyebrow.split(' / ')
  const topic = rest.join(' / ')

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <SiteHeader />

      <main id="top">
        <div className="mx-auto flex max-w-7xl flex-col gap-gutter-xl px-page-margin py-section-md">
          {/* Breadcrumb & Metadata Bar */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md font-label text-label-mono-xs uppercase">
            <div className="flex items-center gap-gutter-sm">
              <Link
                href="/perspectives"
                className="inline-flex items-center gap-gutter-xs text-primary hover:underline"
              >
                <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                  arrow_back
                </span>
                <span>{crumb}</span>
              </Link>
              {topic && (
                <>
                  <span className="text-outline">/</span>
                  <span className="text-on-surface-variant">{topic}</span>
                </>
              )}
            </div>
            <div className="flex items-center gap-gutter-md text-on-surface-variant tabular-nums">
              <span>XNCH Research Notes</span>
              <span className="text-outline">·</span>
              <span>{date}</span>
              <span className="text-outline">·</span>
              <span>{readTime}</span>
            </div>
          </div>

          {/* Article Layout: Left Rail TOC + Main Reading Column */}
          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="lg:col-span-3">
              <NoteToc />
            </div>

            <article className="flex max-w-3xl flex-col gap-gutter-xl lg:col-span-9">
              <header className="flex flex-col gap-gutter-lg">
                <h1 className="text-balance font-display text-display-lg-mobile text-on-surface md:text-display-lg">
                  {title}
                </h1>

                <div className="flex flex-col gap-gutter-sm border border-outline-variant bg-surface-container-low p-gutter-lg">
                  <span className="font-label text-label-mono-xs uppercase text-primary">
                    Abstract
                  </span>
                  <p className="text-pretty font-body text-body-md text-on-surface">{abstract}</p>
                </div>
              </header>

              <div className="flex flex-col gap-gutter-xl">{children}</div>

              <footer className="flex flex-wrap items-center justify-between gap-gutter-md border border-outline-variant bg-surface-container-low p-gutter-lg">
                <Link
                  href="/perspectives"
                  className="inline-flex items-center gap-gutter-xs font-label text-label-mono-xs uppercase text-primary hover:underline"
                >
                  <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                    arrow_back
                  </span>
                  <span>All Perspectives notes</span>
                </Link>
                <span className="font-label text-label-mono-xs uppercase text-on-surface-variant">
                  XNCH-PERS // {date}
                </span>
              </footer>

              <NoteEngagement />
            </article>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}

type NoteSectionProps = {
  n: string
  label: string
  title: string
  children: ReactNode
}

export function NoteSection({ n, label, title, children }: NoteSectionProps) {
  return (
    <section
      id={`sec-${n}`}
      data-note-section
      data-note-n={n}
      data-note-label={label}
      className="flex flex-col gap-gutter-md border-t border-outline-variant pt-gutter-md"
    >
      <div className="flex items-center gap-gutter-sm font-label text-label-mono-xs uppercase">
        <span className="text-primary">[{n}]</span>
        <span className="text-on-surface-variant">{label}</span>
      </div>
      <h2 className="font-headline text-headline-md text-on-surface">{title}</h2>
      <div className="space-y-5 font-body text-body-lg text-on-surface-variant">{children}</div>
    </section>
  )
}
