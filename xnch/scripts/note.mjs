#!/usr/bin/env node
// XNCH note CLI: scaffold, register, build, and deploy research notes.
//
//   node scripts/note.mjs new --slug my-note --title "My Note" [--summary "..."] [--topic "Model Architecture"] [--readTime "~8 min read"] [--date "December 9, 2026"]
//   node scripts/note.mjs list
//   node scripts/note.mjs build
//   node scripts/note.mjs deploy
//
// `new` creates src/app/perspectives/<slug>/page.tsx from a template and
// registers the note in src/lib/notes.ts (which feeds both the Notes index
// and the sitemap). `deploy` builds and pushes to production on Vercel.

import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const SITE = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const NOTES_FILE = join(SITE, 'src/lib/notes.ts')
const START_MARKER = '// <notes:start>'
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

function parseArgs(argv) {
  const out = { _: [] }
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg.startsWith('--')) {
      const key = arg.slice(2)
      const next = argv[i + 1]
      if (next === undefined || next.startsWith('--')) out[key] = true
      else {
        out[key] = next
        i++
      }
    } else out._.push(arg)
  }
  return out
}

function fail(message) {
  console.error(`error: ${message}`)
  process.exit(1)
}

function tsString(value) {
  return `'${String(value).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`
}

function today() {
  return new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

function readNotes() {
  if (!existsSync(NOTES_FILE)) fail(`missing ${NOTES_FILE}`)
  return readFileSync(NOTES_FILE, 'utf8')
}

function pageTemplate({ title, eyebrow, date, readTime, summary }) {
  const str = (value) => JSON.stringify(value)
  return `import { NoteShell, NoteSection } from '@/components/note/NotePage'

export default function Page() {
  return (
    <NoteShell
      eyebrow={${str(eyebrow)}}
      title={${str(title)}}
      date={${str(date)}}
      readTime={${str(readTime)}}
      abstract={${str(summary)}}
    >
      <NoteSection n="01" label="Context" title="TODO: Section title">
        <p>TODO: Opening section. State the problem and why it matters.</p>
      </NoteSection>

      <NoteSection n="02" label="Evidence" title="TODO: Section title">
        <p>TODO: Main section. Attribute every number to its source.</p>
      </NoteSection>

      <NoteSection n="03" label="Limits" title="What remains unproven">
        <p>TODO: State what is not yet known or independently verified.</p>
      </NoteSection>

      <div className="border border-ink/12 p-6">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50">
          Sources &amp; further reading
        </p>
        <ul className="space-y-2 font-mono text-[12px] text-ink/70">
          <li>TODO: primary source 1</li>
          <li>TODO: primary source 2</li>
        </ul>
      </div>
    </NoteShell>
  )
}
`
}

function cmdNew(args) {
  const slug = args.slug
  const title = args.title
  if (!slug || slug === true) fail('new requires --slug')
  if (!SLUG_RE.test(slug)) fail('slug must be kebab-case: lowercase letters, digits, single hyphens')
  if (!title || title === true) fail('new requires --title')

  const summary = typeof args.summary === 'string' ? args.summary : 'TODO: one-line summary.'
  const topic = typeof args.topic === 'string' ? args.topic : 'General'
  const eyebrow = typeof args.eyebrow === 'string' ? args.eyebrow : `Notes / ${topic}`
  const readTime = typeof args.readTime === 'string' ? args.readTime : '~8 min read'
  const date = typeof args.date === 'string' ? args.date : today()

  const pageDir = join(SITE, 'src/app/perspectives', slug)
  const pageFile = join(pageDir, 'page.tsx')
  if (existsSync(pageFile)) fail(`page already exists: ${pageFile}`)

  const notes = readNotes()
  if (notes.includes(`slug: ${tsString(slug)}`)) fail(`note already registered: ${slug}`)
  if (!notes.includes(START_MARKER)) fail(`missing ${START_MARKER} marker in ${NOTES_FILE}`)

  const entry = [
    '  {',
    `    slug: ${tsString(slug)},`,
    `    title: ${tsString(title)},`,
    '    summary:',
    `      ${tsString(summary)},`,
    `    date: ${tsString(date)},`,
    `    topic: ${tsString(topic)},`,
    '  },',
  ].join('\n')

  const updated = notes
    .split('\n')
    .flatMap((line) => (line.trim() === START_MARKER ? [line, entry] : [line]))
    .join('\n')

  mkdirSync(pageDir, { recursive: true })
  writeFileSync(pageFile, pageTemplate({ title, eyebrow, date, readTime, summary }))
  writeFileSync(NOTES_FILE, updated)

  console.log(`Created ${pageFile}`)
  console.log(`Registered "${title}" in ${NOTES_FILE}`)
  console.log('')
  console.log('Next: fill in the page content, then:')
  console.log('  node scripts/note.mjs build')
  console.log('  node scripts/note.mjs deploy   # after user approval')
}

function cmdList() {
  const notes = readNotes()
  const entries = [...notes.matchAll(/slug: '([^']+)',\n\s+title: '([^']+)',[\s\S]*?date: '([^']+)'/g)]
  if (entries.length === 0) {
    console.log('No notes registered.')
    return
  }
  for (const [, slug, title, date] of entries) {
    console.log(`${slug.padEnd(32)} ${date.padEnd(18)} ${title}`)
  }
}

function run(command, argv) {
  const result = spawnSync(command, argv, { cwd: SITE, stdio: 'inherit' })
  if (result.error) fail(`${command} failed to start: ${result.error.message}`)
  if (result.status !== 0) fail(`${command} ${argv.join(' ')} exited with code ${result.status}`)
}

function cmdBuild() {
  run('npm', ['run', 'build'])
}

function cmdDeploy() {
  cmdBuild()
  run('vercel', ['--prod', '--yes'])
}

const args = parseArgs(process.argv.slice(2))
const command = args._[0]

switch (command) {
  case 'new':
    cmdNew(args)
    break
  case 'list':
    cmdList()
    break
  case 'build':
    cmdBuild()
    break
  case 'deploy':
    cmdDeploy()
    break
  default:
    fail(`unknown command "${command ?? ''}". Use: new | list | build | deploy`)
}
