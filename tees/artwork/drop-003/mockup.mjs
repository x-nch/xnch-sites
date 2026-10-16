// Composes the three artwork patterns onto garment renders at true physical scale.
//
// Every dimension below is a real garment measurement in millimetres. The print
// artwork is embedded at its actual size, so what you see here is what a 240 GSM
// blank in these colours produces — not an approximation of it.
//
// Garment reference (men's L, flat):
//   pit-to-pit      520 mm
//   shoulder-to-hem 700 mm
//   neck drop        85 mm

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'

const INK = '#172321'
const PAPER = '#f3f0e8'
const BRAND = '#d84e33'
const MONO = "'JetBrains Mono','Andale Mono','Menlo',monospace"

// Drop 002 colourways. Same bases as Drop 001 — the drops differ by artwork, not
// by garment, so a collector can read the set as one run.
const COLOURWAYS = [
  { id: 'undyed', label: 'Undyed', verdict: 'ABSTAIN', base: '#e9e6dd', shade: '#d9d5c9', print: INK },
  { id: 'black', label: 'Black', verdict: 'BLOCK', base: '#1b1b1b', shade: '#2e2e2e', print: PAPER },
  { id: 'bone', label: 'Bone', verdict: 'ALLOW', base: '#e6e0d2', shade: '#d5cebd', print: INK },
]

const svg = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}mm" height="${h}mm" viewBox="0 0 ${w} ${h}" shape-rendering="geometricPrecision">
<g font-family="${MONO}">${body}</g>
</svg>`

/* ---------------------------------------------------------------------------
   Garment geometry. A flat-laid tee, drawn as filled paths so the silhouette is
   the dominant shape and the artwork reads as an inset panel.
   --------------------------------------------------------------------------- */
const G = { pit: 520, len: 700, neckW: 190, neckDrop: 85, shoulder: 60, sleeve: 210, cuff: 78 }

// Body outline, flat lay, centred on x=0. HPS at y=0, hem at y=G.len.
function bodyPath() {
  const half = G.pit / 2
  const n = G.neckW / 2
  return [
    `M ${-n + 14} 30`,
    `C ${-n} 8, ${-half + 26} 14, ${-half + 6} ${G.shoulder}`,
    // left shoulder out to the sleeve
    `L ${-half - G.sleeve} ${G.shoulder + 196}`,
    // sleeve hem
    `L ${-half - G.sleeve + 84} ${G.shoulder + 268}`,
    // back up into the armpit
    `L ${-half + 30} ${G.shoulder + 96}`,
    // side seam down to hem
    `L ${-half + 6} ${G.len}`,
    `L ${half - 6} ${G.len}`,
    `L ${half - 30} ${G.shoulder + 96}`,
    `L ${half + G.sleeve - 84} ${G.shoulder + 268}`,
    `L ${half + G.sleeve} ${G.shoulder + 196}`,
    `L ${half - 6} ${G.shoulder}`,
    `C ${half - 26} 14, ${n} 8, ${n - 14} 30`,
    'Z',
  ].join(' ')
}

// Sleeve hem band, drawn as a stitch line across each cuff.
function cuffPath(side) {
  const half = G.pit / 2
  const s = side
  return `M ${s * (half + G.sleeve - 4)} ${G.shoulder + 188} L ${s * (half - 30)} ${G.shoulder + 96}`
}

// Collar rib.
function collarPath() {
  const n = G.neckW / 2
  return `M ${-n + 12} 26 C ${-n} ${G.neckDrop}, ${n} ${G.neckDrop}, ${n - 12} 26 C ${n - 30} 40, ${-n + 30} 40, ${-n + 12} 26 Z`
}

function garment(cw, { seam } = {}) {
  const ink = cw.print
  return [
    `<path d="${bodyPath()}" fill="${cw.base}"/>`,
    `<path d="${collarPath()}" fill="${cw.shade}"/>`,
    // Construction lines: side seams and sleeve hems, so the garment reads as made.
    `<g stroke="${ink}" stroke-width="1.1" fill="none" opacity="0.22">`,
    `<path d="${cuffPath(-1)}"/><path d="${cuffPath(1)}"/>`,
    `<path d="M ${-G.pit / 2 + 30} ${G.shoulder + 96} L ${-G.pit / 2 + 6} ${G.len}"/>`,
    `<path d="M ${G.pit / 2 - 30} ${G.shoulder + 96} L ${G.pit / 2 - 6} ${G.len}"/>`,
    `</g>`,
    seam ? `<path d="${bodyPath()}" fill="none" stroke="${ink}" stroke-width="1.4" opacity="0.18"/>` : '',
  ].join('\n')
}

/* ---------------------------------------------------------------------------
   Pattern placement, in garment millimetres relative to HPS (0,0) and centreline.
   --------------------------------------------------------------------------- */
const PLACE = {
  // Back: centred across the back panel, upper-middle, below the neck.
  back: { x: -148.5, y: 168, rot: 0 },
  // Chest banner: full width across the chest, 280 x 34.
  chest: { x: -70, y: 196, rot: 0 },
  // Wearer's left sleeve (viewer's right): anchored on the shoulder-to-cuff axis.
  sleeve: { x: G.pit / 2 + 66, y: G.shoulder + 112, rot: -37, flip: true },
}

function placeArt(patternPath, at) {
  // The artwork SVG is in its own mm coordinate space; re-emit it inline so it
  // composites into the garment render at 1:1 with no scaling.
  const raw = readFileSync(patternPath, 'utf8')
  const inner = raw.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')
  const g = inner.replace(/<g[^>]*>/, '').replace(/<\/g>\s*$/, '')
  const tf = at.flip
    ? `translate(${at.x} ${at.y}) rotate(${at.rot}) scale(-1 1)`
    : `translate(${at.x} ${at.y}) rotate(${at.rot})`
  return `<g transform="${tf}">${g}</g>`
}

/* ---------------------------------------------------------------------------
   Frames
   --------------------------------------------------------------------------- */
// Full flat-lay front, artwork placed per colourway.
function frontView(cw, variants) {
  const w = G.pit + G.sleeve * 2 + 120
  const h = G.len + 150
  const cx = w / 2
  return svg(
    w,
    h,
    `<g transform="translate(${cx} 70)">
      ${garment(cw, { seam: true })}
      ${placeArt(variants[0], PLACE.chest)}
      ${placeArt(variants[1], PLACE.sleeve)}
    </g>`,
  )
}

// Back panel with the ledger card.
function backView(cw, variant) {
  const w = G.pit + G.sleeve * 2 + 120
  const h = G.len + 150
  const cx = w / 2
  return svg(
    w,
    h,
    `<g transform="translate(${cx} 75)">
      ${garment(cw)}
      ${placeArt(variant, PLACE.back)}
    </g>`,
  )
}

// Detail crop — the chest banner and sleeve mark at reading distance.
function detailView(cw, variantChest, variantSleeve) {
  const w = 400
  const h = 286
  return svg(
    w,
    h,
    `<rect width="${w}" height="${h}" fill="${cw.base}"/>
     <g transform="translate(58 26)">
       ${placeArt(variantChest, { x: 0, y: 34, rot: 0 })}
       <g transform="translate(0 128)">${placeArt(variantSleeve, { x: 0, y: 0, rot: 0 })}</g>
       <g stroke="${cw.print}" stroke-width="0.5" opacity="0.25">
         <path d="M 0 214 L ${w - 116} 214"/>
       </g>
       <text x="0" y="232" font-size="6" fill="${cw.print}" opacity="0.5" letter-spacing="1.1">INNER CHEST 140 MM</text>
       <text x="0" y="248" font-size="6" fill="${cw.print}" opacity="0.5" letter-spacing="1.1">NON-NEGOTIABLES 92 MM</text>
     </g>`,
  )
}

/* -------------------------------------------------------------------------- */
const v = (id) => `svg/${id}.svg`
const light = { card: v('01-the-spine'), spine: v('02-the-count'), seam: v('03-non-negotiables') }
const onBlack = { card: v('01-the-spine-on-black'), spine: v('02-the-count-on-black'), seam: v('03-non-negotiables-on-black') }

mkdirSync('renders', { recursive: true })
const written = []
for (const cw of COLOURWAYS) {
  const files = cw.print === PAPER ? onBlack : light
  const out = [
    [`renders/front-${cw.id}.svg`, frontView(cw, [files.spine, files.seam])],
    [`renders/back-${cw.id}.svg`, backView(cw, files.card)],
    [`renders/detail-${cw.id}.svg`, detailView(cw, files.spine, files.seam)],
  ]
  for (const [name, content] of out) {
    writeFileSync(name, content)
    written.push(name)
  }
}
console.log('wrote', written.length, 'renders')
COLOURWAYS.forEach((c) => console.log(`  ${c.id.padEnd(8)} ${c.label.padEnd(8)} ${c.verdict}`))