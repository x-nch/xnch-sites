# DROP 002 — XNCH / GOVERNANCE AS STRUCTURE

**Theme:** governance as *structure*. Drop 01 printed a record; this prints the
rules that made the record. Static and weighted, where Drop 01 was an instance
and a timeline.

Every value is published at **x-nch.com/architecture**. Nothing is invented.

## Print readiness

| # | Pattern | Placement | Artboard | Colours |
|---|---|---|---|---|
| 01 | Policy sheet | Back, centre | 297 × 420 mm | ink + brand |
| 02 | Rule line | Front, chest banner | 280 × 34 mm | ink + brand |
| 03 | The veto | Wearer's left sleeve | 92 × 40 mm | ink + brand |

Each has an `-on-black` variant. Accent `#d84e33` is unchanged across both.

## What is on the artwork

| Claim | Source |
|---|---|
| `POLICY ENGINE · YAML RULES · VERSIONED` | Architecture page, XNCH control plane |
| `ACTORS · WEIGHTS · AUDIT` | GOVERNANCE component |
| `every planned action, before any shell` | Home page, "policy before power" |
| 4 scored dimensions | EVALUATOR, "4-dimension weighted scoring" |
| `reversibility · sensitivity · side effects` | RISK dimension |
| `current state version` | Design principles, state versioning |
| `ALLOW / MODIFY / BLOCK / ABSTAIN` | Data flow step 3; home page verdict vocabulary |
| `no verdict · human may veto` | Home page, human veto |
| `any planned action waits...` | Home page, "a human can say no" |

## Why ALLOW is the only accent

A governance shirt that highlights permission rather than refusal is the whole
argument. `MODIFY`, `BLOCK` and `ABSTAIN` sit at reduced opacity. This matches
Drop 01, where `ALLOW` was also the only orange.

## Colourways

Same three bases as Drop 001 — Undyed, Black, Bone. The drops differ by
artwork, not by garment, so a collector reads the set as one run.

## Files

```
svg/      01-policy-sheet · 02-rule-line · 03-the-veto  + -on-black variants
png/      review renders + @300dpi print rasters
renders/  garment mockups, 9 SVGs
web/      web-ready PNGs
build.mjs · mockup.mjs
```

Rebuild: `node build.mjs && node mockup.mjs`

## Prepress

Same as Drop 001 — outline the type, confirm 0.3 mm minimum rule weight with the
vendor, transparent substrate, two spot colours only.

**Drop 002 uses no live ledger data**, so it prints without the Ph2 import.
