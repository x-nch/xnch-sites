// XNCH Tees — shared palette. One source for every drop.
//
// The set reads as a value progression, light to dark: white, then beige
// carrying an olive-brown cast, then black. The saffron accent is unchanged
// across the whole run — it is the one element that must survive every base,
// and it is the only saturated colour in the system.
//
// Print ink matches the fabric: dark ink on the light bases, paper on black.

export const INK = '#172321'
export const PAPER = '#f3f0e8'
export const BRAND = '#d84e33'

export const MONO = "'JetBrains Mono','Andale Mono','Menlo',monospace"

// Prints that go on a black base swap ink for paper. The accent does not move.
export const ON_BLACK_INK = PAPER

export const COLOURWAYS = [
  {
    id: 'white',
    label: 'White',
    verdict: 'ALLOW',
    base: '#f7f5f0',
    shade: '#e6e3dc',
    print: INK,
    printLabel: 'INK',
  },
  {
    id: 'beige',
    label: 'Beige',
    verdict: 'ABSTAIN',
    base: '#d9d1bd',
    shade: '#c3baa2',
    print: INK,
    printLabel: 'INK',
  },
  {
    id: 'black',
    label: 'Black',
    verdict: 'BLOCK',
    base: '#1b1b1b',
    shade: '#2e2e2e',
    print: PAPER,
    printLabel: 'PAPER',
  },
]

// Build a colourway's artwork variant set. Dark ink on light bases, paper on black.
export const variantFor = (cw, files) => (cw.print === PAPER ? files.onBlack : files.light)