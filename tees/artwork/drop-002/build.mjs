// DROP 002 — XNCH / GOVERNANCE AS STRUCTURE
//
// Drop 01 is a record: one entry, timestamped. Drop 02 is the ruleset — what
// constrains every record. Static and structural, where Drop 01 was an instance.
//
// Every value is published at x-nch.com/architecture. Nothing here is invented.

import { writeFileSync, mkdirSync } from 'node:fs'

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

/* ==========================================================================
   01 — POLICY SHEET  (back, 297 x 420mm)
   The ruleset, as a spec sheet. Drop 01 printed a record; this prints the
   rules that made the record. Weighted evaluation, not a timeline.
   ========================================================================== */
const W1 = 297, H1 = 420, M = 20

// Four scored dimensions, each weighted from governance. Published: the
// evaluator scores policy alignment, expected outcome, risk, and context fit.
const DIMS = [
  ['01', 'POLICY ALIGNMENT', 'weight from governance'],
  ['02', 'EXPECTED OUTCOME', 'from pattern history'],
  ['03', 'RISK', 'reversibility · sensitivity · side effects'],
  ['04', 'CONTEXT FIT', 'current state version'],
]

// Parallel dry-run verdicts. Published: BLOCK drops the option, MODIFY replaces
// the action spec, and the site states allow · block · abstain.
const VERDICTS = [
  ['ALLOW', 'option proceeds to plan', true],
  ['MODIFY', 'action spec is replaced', false],
  ['BLOCK', 'dropped before execution', false],
  ['ABSTAIN', 'no verdict · human may veto', false],
]

function policySheet() {
  const keyX = M + 4
  const valX = M + 46
  let b = ''

  // Header
  b += rule(M, 36, W1 - M)
  b += txt(M, 30, 'XNCH · POLICY ENGINE', 3.4, { ls: 0.9, op: 0.6 })
  b += txt(W1 - M, 30, 'YAML RULES · VERSIONED', 3.4, { ls: 0.9, op: 0.6, anchor: 'end' })
  b += rule(M, 46, W1 - M, 1)

  // Identity
  b += txt(M, 92, 'SCOPE', 4, { ls: 1.4, op: 0.5 })
  b += txt(M, 138, 'POLICY', 42, { ls: -0.5 })
  b += txt(W1 - M, 92, 'ACTORS · WEIGHTS · AUDIT', 3.6, { ls: 0.6, op: 0.55, anchor: 'end' })
  b += txt(W1 - M, 138, 'EVALUATING', 3.4, { ls: 1.4, fill: BRAND, anchor: 'end' })
  b += rule(M, 152, W1 - M, 1)

  // Evaluated-before statement — the governance claim in one line
  let y = 172
  b += txt(M, y, 'EVALUATED', 3.2, { ls: 0.7, op: 0.5 })
  b += txt(valX, y, 'every planned action, before any shell', 4.6, { ls: 0.1 })
  b += rule(M, y + 3.6, W1 - M, 0.25)
  y += 15

  // Four dimensions
  b += txt(M, y, 'SCORED · 4 DIMENSIONS · WEIGHTED', 3.2, { ls: 0.7, op: 0.5 })
  b += rule(M, y + 3.6, W1 - M, 1)
  y += 16
  for (const [n, label, note] of DIMS) {
    b += txt(keyX, y, n, 3.2, { ls: 0.5, op: 0.4 })
    b += txt(valX, y, label, 4.4, { ls: 0.6 })
    b += txt(W1 - M, y, note, 3.2, { ls: 0.2, op: 0.5, anchor: 'end' })
    b += rule(M, y + 3.6, W1 - M, 0.25)
    y += 16
  }

  // Verdicts — ALLOW is the only orange. A governance shirt that highlights
  // permission rather than refusal is the whole argument.
  y += 10
  b += rule(M, y - 12, W1 - M, 1)
  b += txt(M, y - 2, 'VERDICT', 4, { ls: 1.4, op: 0.5 })
  b += txt(W1 - M, y - 2, 'PARALLEL DRY-RUN, PER OPTION', 3.2, { ls: 0.6, op: 0.5, anchor: 'end' })
  y += 12
  for (const [name, note, hot] of VERDICTS) {
    b += txt(valX, y, name, 4.6, { ls: 0.9, fill: hot ? BRAND : INK, op: hot ? 1 : 0.5 })
    b += txt(valX + 40, y, note, 3.4, { ls: 0.2, op: 0.5 })
    b += rule(M, y + 3.4, W1 - M, 0.25)
    y += 13
  }

  // Footer — the human veto, which is the part that makes governance real
  b += txt(M, y + 8, 'HUMAN MAY ABSTAIN', 3.2, { ls: 0.7, fill: BRAND })
  b += txt(valX, y + 8, 'the veto is the part that makes the rest binding', 3.4, { ls: 0.1, op: 0.5 })
  b += rule(M, H1 - 46, W1 - M, 1)
  b += txt(M, H1 - 34, 'DROP 002 · 25 MADE · NOT RESTOCKED', 3.2, { ls: 0.8, op: 0.55 })
  b += txt(W1 - M, H1 - 34, 'xnch/verdict', 3.2, { ls: 0.6, op: 0.5, anchor: 'end' })
  b += txt(M, H1 - 26, 'READ THE ARCHITECTURE AT x-nch.com/architecture', 3.2, { ls: 0.8, op: 0.55 })
  b += txt(M, H1 - 18, 'any planned action waits on a human before anything external happens', 2.8, { ls: 0.2, op: 0.45 })
  return svg(W1, H1, b)
}

/* ==========================================================================
   02 — RULE LINE  (front chest banner, 280 x 34mm)
   Not a timeline. Drop 01's chest showed the loop moving; this one shows the
   boundary that holds. A single rule with four gates in it.
   ========================================================================== */
const W2 = 280, H2 = 34
function ruleLine() {
  const x0 = 30, x1 = W2 - 30, y = 17
  let b = rule(x0, y, x1, 0.9)
  b += txt(x0, 8, 'THE BOUNDARY · EVALUATED BEFORE EXECUTION', 2.9, { ls: 0.9, op: 0.5 })
  b += txt(x1, 8, 'XNCH', 2.9, { ls: 1.2, fill: BRAND, anchor: 'end' })
  // Each gate sits directly above its own label, centred on the same x.
  VERDICTS.forEach(([name, , hot], i) => {
    const cx = x0 + ((x1 - x0) / (VERDICTS.length - 1)) * i
    // ALLOW is an open gate; the rest are closed stops on the same rule.
    b += `<rect x="${cx - 3}" y="${y - 3}" width="6" height="6" fill="${hot ? BRAND : 'none'}" stroke="${INK}" stroke-width="0.7"/>`
    b += txt(cx, y + 11, String(i + 1).padStart(2, '0'), 2.4, { ls: 0.4, op: 0.45, anchor: 'middle' })
    b += txt(cx, H2 - 2, name, 3, { ls: 0.9, op: hot ? 1 : 0.6, anchor: 'middle', fill: hot ? BRAND : INK })
  })
  return svg(W2, H2, b)
}

/* ==========================================================================
   03 — THE VETO  (left sleeve, 92 x 40mm)
   A rule that a human can stop. The sleeve mark for a governance drop is not
   a seam — it is an interrupt.
   ========================================================================== */
const W3 = 92, H3 = 40
function veto() {
  let b = txt(W3 / 2, 8, 'A HUMAN MAY SAY NO', 2.9, { ls: 0.9, op: 0.55, anchor: 'middle' })
  // The rule, broken once.
  b += rule(8, 18, 42, 0.9)
  b += `<rect x="43" y="14" width="6" height="8" fill="${BRAND}"/>`
  b += rule(50, 18, W3 - 8, 0.9)
  // The stop.
  b += txt(W3 / 2, 30, 'VETO', 8, { ls: 2.2, fill: BRAND, anchor: 'middle' })
  b += txt(W3 / 2, 36, 'waits before anything external happens', 2.4, { ls: 0.2, op: 0.5, anchor: 'middle' })
  return svg(W3, H3, b)
}

/* -------------------------------------------------------------------------- */
const files = {
  '01-policy-sheet.svg': policySheet(),
  '02-rule-line.svg': ruleLine(),
  '03-the-veto.svg': veto(),
}
for (const [name, content] of Object.entries(files)) {
  writeFileSync(`svg/${name}`, content)
  console.log('wrote svg/' + name)
}

// Black-base variants: ink flips to paper, accent unchanged.
const INK_PRINTABLE = ['01-policy-sheet.svg', '02-rule-line.svg', '03-the-veto.svg']
const onBlack = Object.entries(files)
  .filter(([name]) => INK_PRINTABLE.includes(name))
  .map(([name, c]) => [name.replace('.svg', '-on-black.svg'), c.replaceAll(INK, ' INKBASE ').replaceAll(' INKBASE ', '#f3f0e8')])
for (const [name, content] of onBlack) {
  writeFileSync(`svg/${name}`, content)
  console.log('wrote svg/' + name)
}
console.log('\nink #172321 · brand #d84e33 · accent unchanged on black')
console.log('source: x-nch.com/architecture')