// DROP 003 — NEXI / THE ACTOR
//
// Drop 01 was a record. Drop 02 was the rules that constrained it. Drop 03 is the
// thing that runs: the pipeline, in order, every request, before anything is
// dispatched. Sequence rather than structure.
//
// Every stage is published at x-nch.com/nexi. Nothing is invented.

import { writeFileSync } from 'node:fs'

const INK = '#172321'
const BRAND = '#d84e33'
const MONO = "'JetBrains Mono','Andale Mono','Menlo',monospace"

const svg = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}mm" height="${h}mm" viewBox="0 0 ${w} ${h}" shape-rendering="geometricPrecision">
<g font-family="${MONO}" fill="${INK}">
${body}
</g>
</svg>`

const rule = (x1, y, x2, w = 0.5, c = INK) =>
  `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${c}" stroke-width="${w}"/>`

const txt = (x, y, s, size, o = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" letter-spacing="${o.ls ?? 0}" fill="${o.fill ?? INK}" opacity="${o.op ?? 1}" text-anchor="${o.anchor ?? 'start'}" font-weight="${o.wt ?? 400}">${s}</text>`

// The twelve stages, in order. Stage 11 is where nexi stops deciding alone and
// xnch issues the signed token — the one place the pipeline leaves its own hands.
const STAGES = [
  ['01', 'VALIDATE', 'typed session context'],
  ['02', 'INTENT', 'rule filter, llm fallback'],
  ['03', 'CONTEXT', 'episodes, patterns, policy'],
  ['04', 'WEIGHTS', 'from governance'],
  ['05', 'OPTIONS', 'n candidates generated'],
  ['06', 'POLICY FILTER', 'parallel dry-run'],
  ['07', 'SCORE', 'four dimensions weighted'],
  ['08', 'SIMULATE', 'top two projected'],
  ['09', 'SELECT', 'low confidence escalates'],
  ['10', 'COMPILE', 'validated to dag node'],
  ['11', 'VERDICT', 'xnch signs the token'],
  ['12', 'DISPATCH', 'approved payload runs'],
]

/* ==========================================================================
   01 — THE SPINE  (back, 297 x 420mm)
   Vertical. The only drop whose artwork reads top-to-bottom, because the only
   one whose subject is a sequence.
   ========================================================================== */
const W1 = 297, H1 = 420, M = 20
const PIVOT = 10 // index of stage 11

function spine() {
  const railX = M + 10
  const numX = M + 22
  const nameX = M + 46
  let b = ''

  // Header
  b += rule(M, 36, W1 - M)
  b += txt(M, 30, 'NEXI · DECISION PIPELINE', 3.4, { ls: 0.9, op: 0.6 })
  b += txt(W1 - M, 30, 'PORT 8000 · i9', 3.4, { ls: 0.9, op: 0.6, anchor: 'end' })
  b += rule(M, 46, W1 - M, 1)

  // Identity
  b += txt(M, 92, 'STAGES', 4, { ls: 1.4, op: 0.5 })
  b += txt(M, 138, 'NEXI', 42, { ls: -0.5 })
  b += txt(W1 - M, 92, 'NOT A CHAT ENDPOINT', 3.6, { ls: 0.6, op: 0.55, anchor: 'end' })
  b += txt(W1 - M, 138, 'RUNNING', 3.4, { ls: 1.4, fill: BRAND, anchor: 'end' })
  b += rule(M, 152, W1 - M, 1)

  // Twelve stages down the spine.
  let y = 168
  const rowH = 14.17
  b += txt(M, y - 6, '12 SEQUENTIAL STAGES · EVERY REQUEST · BEFORE ANYTHING IS DISPATCHED', 3.2, { ls: 0.4, op: 0.5 })
  y += 6

  STAGES.forEach(([n, name, note], i) => {
    const pivot = i === PIVOT
    // The rail runs the whole length; the pivot station is the only filled one.
    if (i === 0) b += `<line x1="${railX}" y1="${y}" x2="${railX}" y2="${y + rowH * 11}" stroke="${INK}" stroke-width="0.7"/>`
    b += `<rect x="${railX - 2.6}" y="${y - 2.6}" width="5.2" height="5.2" fill="${pivot ? BRAND : 'none'}" stroke="${INK}" stroke-width="0.7"/>`
    b += txt(numX, y + 1, n, 3, { ls: 0.4, op: pivot ? 0.9 : 0.4 })
    b += txt(nameX, y + 1, name, 4, { ls: 0.7, fill: pivot ? BRAND : INK })
    b += txt(W1 - M, y + 1, note, 3, { ls: 0.2, op: pivot ? 0.7 : 0.45, anchor: 'end' })
    b += rule(M, y + 5, W1 - M, 0.25)
    y += rowH
  })

  // The handoff — nexi proposes, xnch disposes.
  b += rule(M, y + 2, W1 - M, 1)
  b += txt(M, y + 14, 'HANDOFF', 3.2, { ls: 0.7, op: 0.5 })
  b += txt(valSafe(M), y + 14, 'nexi proposes · xnch disposes', 3.6, { ls: 0.1, op: 0.6 })
  b += rule(M, H1 - 46, W1 - M, 1)
  b += txt(M, H1 - 34, 'DROP 003 · 25 MADE · NOT RESTOCKED', 3.2, { ls: 0.8, op: 0.55 })
  b += txt(W1 - M, H1 - 34, 'nexi/decide', 3.2, { ls: 0.6, op: 0.5, anchor: 'end' })
  b += txt(M, H1 - 26, 'READ THE PIPELINE AT x-nch.com/nexi', 3.2, { ls: 0.8, op: 0.55 })
  b += txt(M, H1 - 18, 'every step observable · every action auditable', 2.8, { ls: 0.2, op: 0.45 })
  return svg(W1, H1, b)
}
const valSafe = (m) => m + 26

/* ==========================================================================
   02 — THE COUNT  (front, inner chest, 140 x 46mm)
   Not a banner. An inner mark, close to the sternum, read at close distance.
   Twelve stations again — the number as the artwork.
   ========================================================================== */
const W2 = 140, H2 = 46
function count() {
  let b = txt(W2 / 2, 10, 'NEXI IS NOT A CHAT ENDPOINT', 2.9, { ls: 0.8, op: 0.55, anchor: 'middle' })
  const n = 12
  const pad = 10
  const span = W2 - pad * 2
  const step = span / (n - 1)
  const y = 22
  b += rule(pad, y, W2 - pad, 0.7)
  STAGES.forEach(([, , ], i) => {
    const cx = pad + step * i
    const pivot = i === PIVOT
    b += `<rect x="${cx - 2}" y="${y - 2}" width="4" height="4" fill="${pivot ? BRAND : 'none'}" stroke="${INK}" stroke-width="0.6"/>`
  })
  b += txt(pad, y + 12, '12 STAGES', 3, { ls: 1, op: 0.7 })
  b += txt(W2 - pad, y + 12, 'EVERY REQUEST', 3, { ls: 1, op: 0.7, anchor: 'end' })
  b += txt(pad, y + 22, 'EVERY STEP OBSERVABLE', 2.9, { ls: 0.8, op: 0.45 })
  b += txt(W2 - pad, y + 22, 'AUDIT BY DEFAULT', 2.9, { ls: 0.8, op: 0.45, anchor: 'end' })
  return svg(W2, H2, b)
}

/* ==========================================================================
   03 — THE NON-NEGOTIABLES  (wearer's left sleeve, 92 x 40mm)
   Nexi has hard boundaries, not a logo. Three of them, set as a list.
   ========================================================================== */
const W3 = 92, H3 = 40
function nonNegotiables() {
  const lines = ['PRIVACY FIRST', 'LOCAL FIRST', 'NEVER FORGETS CONTEXT']
  let b = txt(W3 / 2, 8, 'NON-NEGOTIABLES', 2.9, { ls: 1, fill: BRAND, anchor: 'middle' })
  b += rule(6, 11, W3 - 6, 0.25)
  lines.forEach((t, i) => {
    b += `<rect x="7" y="${18 + i * 7 - 2}" width="3" height="3" fill="${INK}"/>`
    b += txt(14, 18 + i * 7, t, 3.2, { ls: 0.5, op: 0.65 })
  })
  return svg(W3, H3, b)
}

/* -------------------------------------------------------------------------- */
const files = {
  '01-the-spine.svg': spine(),
  '02-the-count.svg': count(),
  '03-non-negotiables.svg': nonNegotiables(),
}
for (const [name, content] of Object.entries(files)) {
  writeFileSync(`svg/${name}`, content)
  console.log('wrote svg/' + name)
}
const INK_PRINTABLE = ['01-the-spine.svg', '02-the-count.svg', '03-non-negotiables.svg']
const onBlack = Object.entries(files)
  .filter(([name]) => INK_PRINTABLE.includes(name))
  .map(([name, c]) => [name.replace('.svg', '-on-black.svg'), c.replaceAll(INK, ' INKBASE ').replaceAll(' INKBASE ', '#f3f0e8')])
for (const [name, content] of onBlack) {
  writeFileSync(`svg/${name}`, content)
  console.log('wrote svg/' + name)
}
console.log('\nink #172321 · brand #d84e33 · stage 11 is the only accent')
console.log('source: x-nch.com/nexi')