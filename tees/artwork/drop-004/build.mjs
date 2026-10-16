// DROP 004 — NOISY SYSTEM, STRONG SILENCE
//
// The three drops before this print machinery: a record, a ruleset, a pipeline.
// This one prints the point of all that machinery — which is that most of the
// time, nothing happens.
//
// ABSTAIN is the loudest thing on the garment, because it is the absence of an
// action. Everything decays into it.
//
// Published at x-nch.com: the proactivity triggers (including Learning Loop
// Silence), the five-messages-a-day ceiling, and the abstain verdict itself.

import { writeFileSync } from 'node:fs'
import { BRAND, INK, MONO } from '../palette.mjs'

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
   01 — THE DECAY  (back, 297 x 420mm)
   A signal losing amplitude until it is flat. The flat part is not empty — it
   is the working state.
   ========================================================================== */
const W1 = 297, H1 = 420, M = 20

// Deterministic pseudo-noise so the waveform is identical on every rebuild.
// A fixed seed matters: this is artwork, not a random texture.
function noise(i) {
  const x = Math.sin(i * 12.9898) * 43758.5453
  return x - Math.floor(x) // 0..1
}

function decay() {
  let b = rule(M, 36, W1 - M)
  b += txt(M, 30, 'XNCH · PROACTIVITY', 3.4, { ls: 0.9, op: 0.6 })
  b += txt(W1 - M, 30, 'MAX 5 / DAY', 3.4, { ls: 0.9, op: 0.6, anchor: 'end' })
  b += rule(M, 46, W1 - M, 1)

  b += txt(M, 88, 'STATE', 4, { ls: 1.4, op: 0.5 })
  b += txt(M, 132, 'SILENT', 36, { ls: -0.5 })
  b += txt(W1 - M, 88, 'NEVER DURING DEEP WORK', 3.4, { ls: 0.5, op: 0.5, anchor: 'end' })
  b += txt(W1 - M, 132, 'BY DESIGN', 3.4, { ls: 1.4, fill: BRAND, anchor: 'end' })
  b += rule(M, 146, W1 - M, 1)

  // The four triggers, as the noise they generate.
  const TRIGGERS = [
    ['STALE PATTERNS', 'failure rate > 60% in a cluster'],
    ['CONSOLIDATION STALE', '> 25h since last learning loop'],
    ['INFERENCE DOWN', 'vllm health check fails'],
    ['LOOP SILENCE', 'pattern extractor silent > 7h'],
  ]
  let y = 166
  TRIGGERS.forEach(([name, cond], i) => {
    b += `<rect x="${M + 4}" y="${y - 3}" width="3" height="3" fill="${INK}" opacity="${0.7 - i * 0.12}"/>`
    b += txt(M + 14, y, name, 3.6, { ls: 0.6, op: 0.75 - i * 0.08 })
    b += txt(W1 - M, y, cond, 3.1, { ls: 0.2, op: 0.5 - i * 0.06, anchor: 'end' })
    y += 11
  })

  // The waveform gets its own band. Amplitude decays; the centreline does not move.
  const waveTop = y + 40
  const waveH = 78
  const cy = waveTop + waveH / 2
  const cx = M + 4
  const span = W1 - M - cx - 6
  const n = 96
  const step = span / (n - 1)

  b += txt(M, waveTop - 14, 'SIGNAL', 3.2, { ls: 0.7, op: 0.5 })
  b += txt(W1 - M, waveTop - 14, 'AMPLITUDE, NOT ACTIVITY', 3.2, { ls: 0.5, op: 0.45, anchor: 'end' })
  b += rule(M, waveTop - 8, W1 - M, 0.25, INK)

  for (let i = 0; i < n; i++) {
    const t = i / (n - 1)
    // Exponential decay, flattened hard across the last third.
    const decayAmt = Math.exp(-4.2 * t) * (1 - Math.pow(t, 6))
    const amp = (noise(i) * 0.75 + noise(i * 3.7) * 0.25) * (waveH / 2) * decayAmt
    const x = cx + step * i
    b += `<line x1="${x.toFixed(2)}" y1="${(cy - amp).toFixed(2)}" x2="${x.toFixed(2)}" y2="${(cy + amp).toFixed(2)}" stroke="${INK}" stroke-width="0.35" opacity="${(0.22 + decayAmt * 0.55).toFixed(2)}"/>`
  }
  // Silence: the flat centreline, and nothing after it.
  b += `<line x1="${(cx + step * 74).toFixed(2)}" y1="${cy}" x2="${W1 - M}" y2="${cy}" stroke="${BRAND}" stroke-width="0.7"/>`
  b += txt(W1 - M, cy - 4, 'SILENCE', 2.8, { ls: 1.2, fill: BRAND, anchor: 'end' })

  // The destination.
  const sy = waveTop + waveH + 26
  b += rule(M, sy - 14, W1 - M, 1)
  b += txt(M, sy, 'SETTLES TO', 3.2, { ls: 0.7, op: 0.5 })
  b += txt(M + 46, sy + 4, 'ABSTAIN', 13, { ls: 1, fill: BRAND })
  b += txt(M, sy + 16, 'no verdict · no action · no trace of a decision that was not needed', 3.1, { ls: 0.2, op: 0.45 })

  b += rule(M, H1 - 46, W1 - M, 1)
  b += txt(M, H1 - 34, 'DROP 004 · 25 MADE · NOT RESTOCKED', 3.2, { ls: 0.8, op: 0.55 })
  b += txt(W1 - M, H1 - 34, 'nexi/proactive', 3.2, { ls: 0.6, op: 0.5, anchor: 'end' })
  b += txt(M, H1 - 26, 'READ THE ENGINEERING AT x-nch.com/nexi', 3.2, { ls: 0.8, op: 0.55 })
  b += txt(M, H1 - 18, 'never nags the same thing twice', 2.8, { ls: 0.2, op: 0.45 })
  return svg(W1, H1, b)
}

/* ==========================================================================
   02 — THE QUIET  (front, centre, 200 x 60mm)
   The quietest print in the set. A flat rule and one word. Deliberately almost
   nothing — after three dense drops, emptiness is the statement.
   ========================================================================== */
const W2 = 200, H2 = 60
function quiet() {
  const cx = W2 / 2
  const y = 26
  let b = txt(cx, 12, 'MOST OF THE TIME', 3, { ls: 1, op: 0.45, anchor: 'middle' })
  b += txt(cx, y + 6, 'NOTHING HAPPENS', 7.5, { ls: 1.4, op: 0.85, anchor: 'middle' })
  // One flat line, unbroken. No nodes, no gates, no count.
  b += `<line x1="24" y1="${y + 16}" x2="${W2 - 24}" y2="${y + 16}" stroke="${BRAND}" stroke-width="0.7"/>`
  b += txt(cx, y + 30, 'AND THAT IS THE SYSTEM WORKING', 3, { ls: 1, op: 0.45, anchor: 'middle' })
  return svg(W2, H2, b)
}

/* ==========================================================================
   03 — THE TRIGGER  (wearer's left sleeve, 92 x 40mm)
   The one condition that makes silence itself a fault worth reporting.
   ========================================================================== */
const W3 = 92, H3 = 40
function trigger() {
  let b = txt(W3 / 2, 9, 'LEARNING LOOP SILENCE', 2.9, { ls: 0.7, fill: BRAND, anchor: 'middle' })
  b += rule(8, 13, W3 - 8, 0.25)
  b += txt(W3 / 2, 22, '> 7 H', 8, { ls: 1.6, op: 0.9, anchor: 'middle' })
  b += txt(W3 / 2, 30, 'pattern extractor silent', 2.7, { ls: 0.2, op: 0.55, anchor: 'middle' })
  b += txt(W3 / 2, 36, 'raises an observation', 2.7, { ls: 0.2, op: 0.55, anchor: 'middle' })
  return svg(W3, H3, b)
}

/* -------------------------------------------------------------------------- */
const files = {
  '01-the-decay.svg': decay(),
  '02-the-quiet.svg': quiet(),
  '03-the-trigger.svg': trigger(),
}
for (const [name, content] of Object.entries(files)) {
  writeFileSync(`svg/${name}`, content)
  console.log('wrote svg/' + name)
}
const INK_PRINTABLE = ['01-the-decay.svg', '02-the-quiet.svg', '03-the-trigger.svg']
const onBlack = Object.entries(files)
  .filter(([name]) => INK_PRINTABLE.includes(name))
  .map(([name, c]) => [name.replace('.svg', '-on-black.svg'), c.replaceAll(INK, ' INKBASE ').replaceAll(' INKBASE ', '#f3f0e8')])
for (const [name, content] of onBlack) {
  writeFileSync(`svg/${name}`, content)
  console.log('wrote svg/' + name)
}
console.log('\nink #172321 · saffron #d84e33 unchanged · print ink matches the fabric')
console.log('source: x-nch.com/nexi')