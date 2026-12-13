'use client'

import { useEffect, useState } from 'react'

type TocEntry = { id: string; n: string; label: string }

/**
 * Section index rail. Scans the rendered note body for [data-note-section]
 * elements so every note gets a table of contents without per-page data.
 */
export function NoteToc() {
  const [entries, setEntries] = useState<TocEntry[]>([])

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('[data-note-section]')
    setEntries(
      Array.from(nodes).map((node) => ({
        id: node.id,
        n: node.dataset.noteN ?? '',
        label: node.dataset.noteLabel ?? '',
      })),
    )
  }, [])

  if (entries.length === 0) return null

  return (
    <aside className="sticky top-28 hidden flex-col gap-gutter-md border border-outline-variant bg-surface-container-low/90 p-gutter-lg lg:flex">
      <span className="border-b border-outline-variant pb-gutter-sm font-label text-label-mono-xs uppercase text-on-surface-variant">
        // SECTION INDEX
      </span>
      <nav
        aria-label="Article sections"
        className="flex flex-col gap-gutter-sm font-label text-label-mono-xs uppercase"
      >
        {entries.map((entry) => (
          <a
            key={entry.id}
            href={`#${entry.id}`}
            className="text-on-surface-variant transition-colors hover:text-on-surface"
          >
            [{entry.n}] {entry.label}
          </a>
        ))}
      </nav>
      <a
        href="#top"
        className="border-t border-outline-variant pt-gutter-sm text-on-surface-variant transition-colors hover:text-primary"
      >
        ↑ Back to top
      </a>
    </aside>
  )
}
