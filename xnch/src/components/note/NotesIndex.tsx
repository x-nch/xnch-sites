'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import type { Note } from '@/lib/notes'

export function NotesIndex({ notes }: { notes: Note[] }) {
  const topics = useMemo(() => {
    const counts = new Map<string, number>()
    for (const note of notes) counts.set(note.topic, (counts.get(note.topic) ?? 0) + 1)
    return Array.from(counts.entries())
  }, [notes])

  const [filter, setFilter] = useState<string>('all')

  const visible = filter === 'all' ? notes : notes.filter((n) => n.topic === filter)

  return (
    <>
      {/* Category Filter Bar */}
      <div
        className="flex flex-wrap items-center gap-gutter-sm border-y border-outline-variant py-gutter-md"
        role="tablist"
        aria-label="Filter notes by discipline"
      >
        <button
          type="button"
          role="tab"
          aria-selected={filter === 'all'}
          onClick={() => setFilter('all')}
          className={`px-gutter-md py-1.5 font-label text-label-mono-xs uppercase transition-colors duration-state-change ease-state-change ${
            filter === 'all'
              ? 'bg-on-surface text-surface'
              : 'border border-outline-variant bg-surface-container-low text-on-surface-variant hover:border-on-surface hover:text-on-surface'
          }`}
        >
          All ({notes.length})
        </button>
        {topics.map(([topic, count]) => (
          <button
            key={topic}
            type="button"
            role="tab"
            aria-selected={filter === topic}
            onClick={() => setFilter(topic)}
            className={`px-gutter-md py-1.5 font-label text-label-mono-xs uppercase transition-colors duration-state-change ease-state-change ${
              filter === topic
                ? 'bg-on-surface text-surface'
                : 'border border-outline-variant bg-surface-container-low text-on-surface-variant hover:border-on-surface hover:text-on-surface'
            }`}
          >
            {topic} ({count})
          </button>
        ))}
      </div>

      {/* Notes Grid */}
      <section
        aria-label="Technical notes"
        className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2 lg:grid-cols-3"
      >
        {visible.map((note) => (
          <Link
            key={note.slug}
            href={`/perspectives/${note.slug}`}
            className="group flex h-full flex-col justify-between gap-gutter-lg border border-outline-variant bg-surface p-gutter-lg transition-colors duration-state-change ease-state-change hover:border-on-surface"
          >
            <div className="flex flex-col gap-gutter-sm">
              <header className="flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-mono-xs uppercase text-primary">
                  {note.topic}
                </span>
                <span className="font-label text-label-mono-xs uppercase text-on-surface-variant tabular-nums">
                  {note.date}
                </span>
              </header>
              <h2 className="text-balance font-headline text-title-lg text-on-surface">
                {note.title}
              </h2>
              <p className="text-pretty font-body text-body-sm text-on-surface-variant">
                {note.summary}
              </p>
            </div>
            <div className="border-t border-outline-variant/60 pt-gutter-sm">
              <span className="font-label text-label-mono-xs uppercase text-primary group-hover:underline">
                Read note →
              </span>
            </div>
          </Link>
        ))}
      </section>
    </>
  )
}
