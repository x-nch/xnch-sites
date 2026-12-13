'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { usePathname } from 'next/navigation'
import { getSupabaseBrowser } from '@/lib/supabase-browser'

type CommentRow = {
  id: string
  name: string
  body: string
  created_at: string
}

const VISITOR_KEY = 'xnch-visitor-id'

function visitorId(): string {
  let v = localStorage.getItem(VISITOR_KEY)
  if (!v) {
    v = crypto.randomUUID()
    localStorage.setItem(VISITOR_KEY, v)
  }
  return v
}

function Icon({ path, filled }: { path: string; filled?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-4 w-4"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  )
}

const HEART = 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z'
const LINK = 'M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7'
const CHECK = 'M20 6 9 17l-5-5'

export function NoteEngagement() {
  const pathname = usePathname()
  const slug = useMemo(
    () => pathname.split('/').filter(Boolean).pop() ?? '',
    [pathname],
  )

  const [likes, setLikes] = useState<number | null>(null)
  const [liked, setLiked] = useState(false)
  const [copied, setCopied] = useState(false)
  const [comments, setComments] = useState<CommentRow[]>([])
  const [name, setName] = useState('')
  const [body, setBody] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')

  const refreshLikes = useCallback(async () => {
    const sb = getSupabaseBrowser()
    if (!sb || !slug) return
    const { count } = await sb
      .from('note_likes')
      .select('*', { count: 'exact', head: true })
      .eq('slug', slug)
    setLikes(count ?? 0)
  }, [slug])

  const refreshComments = useCallback(async () => {
    const sb = getSupabaseBrowser()
    if (!sb || !slug) return
    const { data } = await sb
      .from('note_comments')
      .select('id, name, body, created_at')
      .eq('slug', slug)
      .eq('approved', true)
      .order('created_at', { ascending: false })
      .limit(50)
    setComments((data as CommentRow[]) ?? [])
  }, [slug])

  useEffect(() => {
    setLiked(localStorage.getItem(`xnch-liked-${slug}`) === '1')
    void refreshLikes()
    void refreshComments()
  }, [slug, refreshLikes, refreshComments])

  async function like() {
    if (liked) return
    const sb = getSupabaseBrowser()
    if (!sb) return
    const { error: err } = await sb
      .from('note_likes')
      .insert({ slug, visitor_id: visitorId() })
    // 23505 = already liked from this browser; either way the UI settles.
    if (!err || err.code === '23505') {
      localStorage.setItem(`xnch-liked-${slug}`, '1')
      setLiked(true)
      void refreshLikes()
    }
  }

  async function share(kind: 'copy' | 'x' | 'linkedin') {
    const url = window.location.href
    if (kind === 'copy') {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
      return
    }
    const target =
      kind === 'x'
        ? `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(document.title)}`
        : `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
    window.open(target, '_blank', 'noopener,noreferrer')
  }

  async function submitComment(e: React.FormEvent) {
    e.preventDefault()
    const sb = getSupabaseBrowser()
    if (!sb || !name.trim() || !body.trim()) return
    setStatus('sending')
    setError('')
    const { error: err } = await sb.from('note_comments').insert({
      slug,
      name: name.trim(),
      body: body.trim(),
    })
    if (err) {
      setStatus('error')
      setError(err.message)
      return
    }
    setStatus('done')
    setName('')
    setBody('')
    void refreshComments()
  }

  return (
    <section className="border-t border-outline-variant pt-8">
      <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em]">
        <button
          type="button"
          onClick={like}
          disabled={liked}
          aria-pressed={liked}
          className={`flex items-center gap-2 border border-outline-variant px-3 py-2 transition-colors hover:border-primary hover:text-primary ${liked ? 'text-primary' : 'text-on-surface-variant'}`}
        >
          <Icon path={HEART} filled={liked} />
          <span>{liked ? 'Liked' : 'Like'}{likes !== null ? ` · ${likes}` : ''}</span>
        </button>
        <button
          type="button"
          onClick={() => share('copy')}
          className="flex items-center gap-2 border border-outline-variant px-3 py-2 text-on-surface-variant transition-colors hover:border-primary hover:text-primary"
        >
          <Icon path={copied ? CHECK : LINK} />
          <span>{copied ? 'Copied' : 'Copy link'}</span>
        </button>
        <button
          type="button"
          onClick={() => share('x')}
          className="border border-outline-variant px-3 py-2 text-on-surface-variant transition-colors hover:border-primary hover:text-primary"
        >
          X
        </button>
        <button
          type="button"
          onClick={() => share('linkedin')}
          className="border border-outline-variant px-3 py-2 text-on-surface-variant transition-colors hover:border-primary hover:text-primary"
        >
          LinkedIn
        </button>
      </div>

      <div className="mt-10">
        <p className="eyebrow mb-4">Comments{comments.length ? ` · ${comments.length}` : ''}</p>

        <ul className="mb-6 space-y-4">
          {comments.map((c) => (
            <li key={c.id} className="border border-outline-variant p-4">
              <div className="mb-2 flex items-center gap-4 font-label text-label-mono-xs uppercase text-on-surface-variant">
                <span>{c.name}</span>
                <span>{new Date(c.created_at).toLocaleDateString()}</span>
              </div>
              <p className="whitespace-pre-wrap font-body text-body-md leading-relaxed text-on-surface">{c.body}</p>
            </li>
          ))}
          {comments.length === 0 && (
            <li className="font-label text-label-mono-xs uppercase text-on-surface-variant/70">
              No comments yet - start the thread.
            </li>
          )}
        </ul>

        <form onSubmit={submitComment} className="flex flex-col gap-3">
          <label htmlFor="comment-name" className="sr-only">Name</label>
          <input
            id="comment-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            maxLength={80}
            placeholder="Name"
            className="border border-outline bg-surface px-gutter-md py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none"
          />
          <label htmlFor="comment-body" className="sr-only">Comment</label>
          <textarea
            id="comment-body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
            maxLength={2000}
            rows={3}
            placeholder="Your comment"
            className="resize-y border border-outline bg-surface px-gutter-md py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none"
          />
          <div className="flex items-center gap-4">
            <button type="submit" disabled={status === 'sending'} className="btn-brand disabled:opacity-60">
              {status === 'sending' ? 'Posting…' : 'Post comment'}
            </button>
            {status === 'error' && (
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-brand">
                Something went wrong - try again or email hello@x-nch.com ({error})
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}
