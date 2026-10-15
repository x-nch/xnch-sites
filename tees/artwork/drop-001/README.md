# DROP 001 — ARTWORK SPEC

**Theme:** `LEDGER / 001` — the garment as an audit surface.
**Method:** DTF (Direct to Film), 2 spot colours.
**Run:** 25 per colourway. Never restocked.

---

## Print readiness

| # | Pattern | Placement | Artboard | Colours |
|---|---|---|---|---|
| 01 | Ledger card | Back, centre | 297 × 420 mm | ink + brand |
| 02 | Pipeline spine | Front, chest banner | 280 × 34 mm | ink + brand |
| 03 | The seam | Left sleeve, near cuff | 92 × 40 mm | ink + brand |

**Two colourway sets.** Light bases (undyed, bone) use `ink`. The black base uses
`-on-black` variants — `#172321` is invisible on black. **The brand accent
`#d84e33` is identical in both**; it is the one element that has to survive on
every colourway.


### Colour values

| Token | Hex | Role |
|---|---|---|
| ink | `#172321` | Type, rules, ticks. `#f3f0e8` on the black base |
| brand | `#d84e33` | Verdict, hinge node, seam crossing. **Never changes** |
| — | `#ffffff` | Transparent substrate. Printed on garment, not a background |

### Minimum stroke and type sizes

DTF holds fine rules, but these are the floor:

- Rules: 0.25 mm. Anything thinner will drop out on fabric.
- Smallest type: 2.2 mm cap height (pattern 03 seam labels).
- Body type: 3.2 mm. Values: 4.6 mm.

### Prepress — do this before sending to print

1. **Outline all type.** These SVGs reference `JetBrains Mono` by name. Convert
   to paths or supply the font file, or the printer will substitute something
   else and your spacing will shift.
2. **Confirm minimum line weight** with your DTF vendor — some refuse under 0.3 mm.
3. **Transparent background.** There is no white box in these files. Confirm the
   vendor doesn't add one.
4. **One accent only.** Do not let prepress auto-separate into extra plates.

---

## What is on the artwork

Every value on pattern 01 is published at **x-nch.com/architecture** — the card
documents the real system, not a sample ledger.

| Claim | Source |
|---|---|
| `xnch-control · port 8001`, `nexi · port 8000` | Architecture page |
| `machine-b / SM710` | Home page, "two machines" |
| 4-layer memory · sensory / working / episodic / graph | Architecture page |
| `litellm>vllm.sec>llama.cpp>rule-based` | Nexi page, model architecture |
| `langfuse · jsonl audit` | Architecture page, observability |
| Every state change increments · stale rejected | Architecture page, state versioning |
| `ALLOW / BLOCK / ABSTAIN` | Home page, "allow · block · abstain" |
| Two services · one deliberate seam | Home page, the seam section |

**Nothing on the garment is unverifiable.** A reader can check every line against
the public architecture.

### Ph2 — live ledger

Deferred. Ph2 imports a real signed verdict so the card carries an actual entry:

```bash
node proof/import.mjs <verdict-file>   # needs your public key at proof/public-jwk.json
node build.mjs
```

`proof/mint.mjs` mints a locally-signed ES256 token for testing. `import.mjs`,
`verify.mjs` and `build.mjs` are ready and tested. The build's signature gate is
currently disarmed because Ph1 does not require it — re-arm it in Ph2 if the
provenance claim returns to the front of the shirt.

## Files

```
svg/      01-ledger-card · 02-pipeline-spine · 03-the-seam
          + -on-black variants of each
png/      review renders + @300dpi print rasters
renders/  garment mockups, 9 SVGs (3 colourways × front/back/detail)
web/      web-ready PNGs
proof/    import.mjs · verify.mjs · mint.mjs · ledger-000001.json · ledger-000002.json
build.mjs · mockup.mjs
```

Rebuild: `node build.mjs`
Preview: `rsvg-convert -w 1400 svg/NAME.svg -o png/NAME.png`
---

## Mockups — `mockup.mjs` → `renders/` → `web/`

Garment renders composite each pattern onto a tee at **true physical scale**, so
placement is real rather than eyeballed. Garment reference is a men's L flat:
pit-to-pit 520 mm, HPS-to-hem 700 mm.

```bash
node mockup.mjs                      # 9 SVGs in renders/
rsvg-convert -w 1400 renders/front-bone.svg -o web/card-front-bone.png
```

### Placement

| Pattern | Position | Anchor |
|---|---|---|
| 02 spine | Front chest banner, 280 mm wide | centred, 168 mm below HPS |
| 03 seam | Wearer's **left** sleeve (viewer's right) | rotated along the sleeve axis |
| 01 card | Back, centred in the printable panel | 168 mm below HPS |

Patterns 02 and 03 do not share a placement. At 280 mm the spine spans the full
chest; the seam at 92 mm is a sleeve-scale mark. Putting both on the chest would
have collided.

### `web/` exports

| File | Size | Use |
|---|---|---|
| `card-front-{undyed,black,bone}.png` | 1400 × 1123, alpha | Product grid |
| `card-back-*` | 1400 × 1123, alpha | Product hover / second image |
| `hero-front.png` / `hero-back.png` | 2400 × 1925, alpha | Hero and campaign |
| `detail-*` | 1600 × 1144, opaque | Pattern close-ups |

The black base uses the `-on-black` artwork variants; `ALLOW` stays `#d84e33`
because it has to survive every colourway.

### These are renders, not photographs

Vector garment illustrations — accurate in scale, placement and colour, but they
are not fabric. A 240 GSM tee drapes. Swap these for a physical sample shot before
launch photography; the flat-lay geometry here is the reference for where each
print lands.
