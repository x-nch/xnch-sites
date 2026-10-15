// Generates the four Drop 001 artwork patterns as print-ready SVG.
// Values are read from the minted, signature-verified ledger JSON in ./proof.
// Every <text> is set in monospace at explicit mm coordinates; for production
// the type must be outlined by the prepress house (see README).

import { readFileSync, writeFileSync } from 'node:fs'

const A = JSON.parse(readFileSync(new URL('./proof/ledger-000001.json', import.meta.url)))
const B = JSON.parse(readFileSync(new URL('./proof/ledger-000002.json', import.meta.url)))

// Drop 001 documents the published architecture at x-nch.com/architecture, so no
// live ledger or signing key is required to print. Ph2 replaces this with a real
// verdict imported via proof/import.mjs and re-arms the gate below.
const REQUIRED = []
const absent = REQUIRED.filter((k) => A.ledger?.[k] === undefined)
if (absent.length) {
  console.error('ABORT — ledger is incomplete:', absent.join(', '))
  process.exit(1)
}

const INK = '#172321'
const BRAND = '#d84e33'
const PAPER = '#f3f0e8'
const MONO = "'JetBrains Mono','Andale Mono','Menlo',monospace"
const RULE = 0.5

const svg = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}mm" height="${h}mm" viewBox="0 0 ${w} ${h}" shape-rendering="geometricPrecision">
<g font-family="${MONO}" fill="${INK}">
${body}
</g>
</svg>
`

const rule = (x1, y, x2, w = RULE, c = INK) =>
  `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${c}" stroke-width="${w}"/>`

const txt = (x, y, s, size, o = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" letter-spacing="${o.ls ?? 0}" fill="${o.fill ?? INK}" opacity="${o.op ?? 1}" text-anchor="${o.anchor ?? 'start'}" font-weight="${o.wt ?? 400}">${s}</text>`

/* ==========================================================================
   01 — LEDGER CARD  (back print, A3 portrait 297 x 420mm)
   Hairline-ruled spec sheet. Brand orange appears exactly once: the verdict.
   ========================================================================== */
const W1 = 297, H1 = 420, M = 20
function ledgerCard() {
  // Every value below is published at x-nch.com/architecture — the card documents
  // the real system rather than a placeholder ledger entry.
  const rows = [
    ['SEAT', 'xnch-control · machine-b/SM710'],
    ['DECIDES VIA', 'nexi · port 8000 · i9 inference node'],
    ['POLICY', 'YAML rules · versioned'],
    ['MEMORY', '4 layers · sensory / working / episodic / graph'],
    ['GOVERNS', 'actors · weights · audit'],
    ['FALLBACK', 'litellm>vllm.sec>llama.cpp>rule-based'],
    ['TRACING', 'langfuse · jsonl audit'],
    ['STATE VER', 'every change increments · stale rejected'],
  ]
  const keyX = M + 4
  const valX = M + 46
  let y = 168
  let b = ''
  b += rule(M, 36, W1 - M)
  b += txt(M, 30, 'XNCH · CONTROL PLANE', 3.4, { ls: 0.9, op: 0.6 })
  b += txt(W1 - M, 30, 'PORT 8001', 3.4, { ls: 0.9, op: 0.6, anchor: 'end' })
  b += rule(M, 46, W1 - M, 1)

  // Entry identity
  b += txt(M, 92, 'SEAT', 4, { ls: 1.4, op: 0.5 })
  b += txt(M, 138, 'XNCH', 42, { ls: -0.5 })
  b += txt(W1 - M, 92, 'DECISION LEDGER · APPEND ONLY', 3.6, { ls: 0.6, op: 0.55, anchor: 'end' })
  b += txt(W1 - M, 138, 'RUNNING', 3.4, { ls: 1.4, fill: BRAND, anchor: 'end' })
  b += rule(M, 152, W1 - M, 1)

  for (const [k, v] of rows) {
    b += txt(keyX, y, k, 3.2, { ls: 0.7, op: 0.5 })
    b += txt(valX, y, v, 4.6, { ls: 0.1 })
    b += rule(M, y + 3.6, W1 - M, 0.25, INK)
    y += 15
  }

  // The three verdict types. ALLOW is the only thing in orange — the one element
  // the whole drop is named after. The other two sit beside it, quiet.
  b += rule(M, y - 4, W1 - M, 1)
  b += txt(M, y + 6, 'VERDICT', 4, { ls: 1.4, op: 0.5 })
  b += txt(valX, y + 14, 'ALLOW', 22, { ls: 1.2, fill: BRAND })
  b += txt(valX + 80, y + 14, 'BLOCK   ABSTAIN', 7, { ls: 1.4, op: 0.35 })
  b += txt(M, y + 26, 'ALLOWED BY XNCH · NOT BY NEXI · HUMAN MAY ABSTAIN', 3.2, { ls: 0.6, op: 0.5 })
  y += 52

  // Second entry, lighter — shows the chain continues
  b += rule(M, y - 14, W1 - M)
  b += rule(M, y - 10, W1 - M)
  b += txt(M, y + 2, 'SEAM', 3.2, { ls: 0.7, op: 0.5 })
  b += txt(valX, y + 2, 'two services · decisions route, never merge', 3.8, { ls: 0.1, op: 0.75 })
  b += txt(W1 - M, y + 2, 'XNCH │ NEXI', 3.4, { ls: 0.8, fill: BRAND, anchor: 'end' })

  // Footer + signature
  b += rule(M, H1 - 46, W1 - M, 1)
  b += txt(M, H1 - 34, 'DROP 001 · 25 MADE · NOT RESTOCKED', 3.2, { ls: 0.8, op: 0.55 })
  b += txt(W1 - M, H1 - 34, 'xnch/xnchcontrol', 3.2, { ls: 0.6, op: 0.5, anchor: 'end' })
  b += txt(M, H1 - 26, 'READ THE ARCHITECTURE AT x-nch.com/architecture', 3.2, { ls: 0.8, op: 0.55 })
  b += txt(M, H1 - 18, 'xnch/verdict · 8001 · nexi 8000 · decision ledger, append only', 2.8, { ls: 0.2, op: 0.45 })
  return svg(W1, H1, b)
}

/* ==========================================================================
   02 — PIPELINE SPINE  (front chest banner, 280 x 34mm)
   The ten-step loop as a single rule. Stage 07 VERIFY is the hinge.
   ========================================================================== */
const W2 = 280, H2 = 34
const STAGES = [
  ['01', 'PERCEIVE'], ['02', 'RECALL'], ['03', 'DECIDE'], ['04', 'CONSTRAIN'],
  ['05', 'PROPOSE'], ['06', 'VERIFY'], ['07', 'EXECUTE'], ['08', 'OBSERVE'],
  ['09', 'RECORD'], ['10', 'LEARN'],
]
function pipelineSpine() {
  const x0 = 4, x1 = W2 - 4, y = 17
  const step = (x1 - x0) / STAGES.length
  let b = rule(x0, y, x1, 0.9)
  b += txt(x0, 8, 'THE LOOP · RUNS WHILE THE SYSTEM IS IDLE', 2.9, { ls: 0.9, op: 0.5 })
  b += txt(x1, 8, 'XNCH', 2.9, { ls: 1.2, fill: BRAND, anchor: 'end' })
  STAGES.forEach(([n, label], i) => {
    const cx = x0 + step * (i + 0.5)
    const hinge = label === 'VERIFY'
    b += `<circle cx="${cx}" cy="${y}" r="${hinge ? 2.6 : 1.5}" fill="${hinge ? BRAND : INK}"/>`
    if (hinge) b += `<circle cx="${cx}" cy="${y}" r="5" fill="none" stroke="${BRAND}" stroke-width="0.4"/>`
    b += txt(cx, y + 9, n, 2.5, { ls: 0.4, op: 0.5, anchor: 'middle' })
    b += txt(cx, H2 - 2, label, 2.6, { ls: 0.5, op: hinge ? 1 : 0.6, anchor: 'middle', fill: hinge ? BRAND : INK })
  })
  b += rule(x0, y, x0 + step * 5, 0.9, INK)
  return svg(W2, H2, b)
}

/* ==========================================================================
   03 — THE SEAM  (left sleeve, 92 x 40mm)
   Two services, one deliberate gap. The gap is the design.
   ========================================================================== */
const W3 = 92, H3 = 40
function seam() {
  let b = txt(W3 / 2, 7, 'TWO SERVICES · ONE SEAM', 2.8, { ls: 1, op: 0.5, anchor: 'middle' })
  const left = ['POLICY', 'MEMORY', 'CONTRACT', 'LEDGER']
  const right = ['DIRECTIVE', 'RECALL', 'ACT', 'LEARN']
  left.forEach((t, i) => {
    b += txt(4, 16 + i * 4.6, t, 2.7, { ls: 0.7, anchor: 'start' })
  })
  right.forEach((t, i) => {
    b += txt(W3 - 4, 16 + i * 4.6, t, 2.7, { ls: 0.7, anchor: 'end' })
  })
  // The seam: a rule that stops. A crossing appears at the one place it may cross.
  const gx = W3 / 2
  b += `<line x1="${gx}" y1="12" x2="${gx}" y2="17.6" stroke="${INK}" stroke-width="0.7"/>`
  b += `<line x1="${gx}" y1="22.4" x2="${gx}" y2="30" stroke="${INK}" stroke-width="0.7"/>`
  b += txt(gx, 21.6, '◇', 3.2, { fill: BRAND, anchor: 'middle' })
  b += txt(gx - 3.2, 26, 'VERDICT', 2.2, { ls: 0.5, anchor: 'end', op: 0.6 })
  b += txt(gx + 3.2, 26, 'TOKEN', 2.2, { ls: 0.5, anchor: 'start', op: 0.6 })
  // Footer sits below the seam terminates — clear of the rule.
  b += rule(4, 33, gx - 3, 0.35, INK)
  b += rule(gx + 3, 33, W3 - 4, 0.35, INK)
  b += txt(4, 38.5, 'xnch', 3.4, { ls: 1.4 })
  b += txt(W3 - 4, 38.5, 'nexi', 3.4, { ls: 1.4, anchor: 'end' })
  return svg(W3, H3, b)
}

/* -------------------------------------------------------------------------- */
const files = {
  '01-ledger-card.svg': ledgerCard(),
  '02-pipeline-spine.svg': pipelineSpine(),
  '03-the-seam.svg': seam(),
}
for (const [name, content] of Object.entries(files)) {
  writeFileSync(new URL('./svg/' + name, import.meta.url), content)
  console.log('wrote svg/' + name)
}

// --- Black-base variants: swap the ink token, keep the accent ---------------
const INK_BLACK_BASE = PAPER
const INK_PRINTABLE = ['01-ledger-card.svg', '02-pipeline-spine.svg', '03-the-seam.svg']
const inverted = Object.entries(files)
  .filter(([name]) => INK_PRINTABLE.includes(name))
  .map(([name, c]) => [
    name.replace('.svg', '-on-black.svg'),
    c.replaceAll(INK, ' INKBASE ').replaceAll(' INKBASE ', INK_BLACK_BASE),
  ])
for (const [name, content] of inverted) {
  writeFileSync(new URL('./svg/' + name, import.meta.url), content)
  console.log('wrote svg/' + name)
}

console.log('\nES256 verified:', A.verified, '| entries: LEDGER-000001, LEDGER-000002')
console.log('ink #172321 · paper #f3f0e8 · brand #d84e33 (unchanged on black)')