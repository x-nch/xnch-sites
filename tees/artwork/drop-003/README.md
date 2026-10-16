# DROP 003 — NEXI / THE ACTOR

**Theme:** sequence rather than structure. Drop 01 printed a record, Drop 02
printed the rules that constrained it. Drop 03 prints the thing that runs: the
pipeline, in order, every request, before anything is dispatched.

Every stage is published at **x-nch.com/nexi**. Nothing is invented.

## Print readiness

| # | Pattern | Placement | Artboard | Colours |
|---|---|---|---|---|
| 01 | The spine | Back, centre | 297 × 420 mm | ink + brand |
| 02 | The count | Front, inner chest | 140 × 46 mm | ink + brand |
| 03 | Non-negotiables | Wearer's left sleeve | 92 × 40 mm | ink + brand |

Each has an `-on-black` variant. Accent `#d84e33` is unchanged across both.

## The twelve stages

Printed verbatim from the decision pipeline, in order:

`01 VALIDATE · 02 INTENT · 03 CONTEXT · 04 WEIGHTS · 05 OPTIONS · 06 POLICY
FILTER · 07 SCORE · 08 SIMULATE · 09 SELECT · 10 COMPILE · 11 VERDICT ·
12 DISPATCH`

## Stage 11 is the only accent

Stage 11 — Authoritative Verdict — is where nexi stops deciding alone and xnch
issues the signed token. One filled station on the rail, everything else open.

This keeps the drop consistent: **orange marks where control passes**, exactly
as `ALLOW` did in Drops 001 and 002.

## What is on the artwork

| Claim | Source |
|---|---|
| `NEXI · DECISION PIPELINE · PORT 8000 · i9` | Architecture page, NEXI product layer |
| `NOT A CHAT ENDPOINT` | "Nexi is not a generic language model wrapper" framing |
| `12 sequential stages · every request` | "12 sequential stages before an action is dispatched" |
| `low confidence escalates` | Selection, stage 09 |
| `validated to dag node` | Plan Compilation, stage 10 |
| `xnch signs the token` | Authoritative Verdict, stage 11 |
| `nexi proposes · xnch disposes` | The deliberate seam |
| `privacy first · local first · never forgets context` | Character system, non-negotiables |
| `audit by default` | Design principles, observability by default |

## Placement differs from Drops 001 and 002

Those two use a full-width 280 mm chest banner. Drop 003's front mark is a
140 mm inner-chest panel — smaller, closer to the sternum, read at close
distance. Sequence deserves an intimate mark, not another banner.

## Colourways

Same three bases — Undyed, Black, Bone. Artwork carries the difference.

## Files

```
svg/      01-the-spine · 02-the-count · 03-non-negotiables  + -on-black variants
png/      review renders + @300dpi print rasters
renders/  garment mockups, 9 SVGs
web/      web-ready PNGs
build.mjs · mockup.mjs
```

Rebuild: `node build.mjs && node mockup.mjs`

## Prepress

Outline the type, confirm 0.3 mm minimum rule weight, transparent substrate, two
spot colours. No live ledger dependency — prints without the Ph2 import.
