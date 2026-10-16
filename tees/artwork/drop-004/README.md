# DROP 004 — NOISY SYSTEM, STRONG SILENCE

**Theme:** governance as *effect*. Drop 01 printed a record, Drop 02 the rules,
Drop 003 the pipeline. This one prints the point of all that machinery — most of
the time, nothing happens.

`ABSTAIN` is the loudest thing on the garment, because it is the absence of an
action. Everything decays into it.

Every claim is published at **x-nch.com/nexi**. Nothing is invented.

## Print readiness

| # | Pattern | Placement | Artboard | Colours |
|---|---|---|---|---|
| 01 | The decay | Back, centre | 297 × 420 mm | ink + saffron |
| 02 | The quiet | Front, centre chest | 200 × 60 mm | ink + saffron |
| 03 | The trigger | Wearer's left sleeve | 92 × 40 mm | ink + saffron |

Each has an `-on-black` variant. Accent `#d84e33` is unchanged across both.

## The waveform is deterministic

The decay curve uses a fixed pseudo-noise seed, not `Math.random()`. It must be
identical on every rebuild — this is artwork, not a texture. Changing the seed
changes the shirt.

## What is on the artwork

| Claim | Source |
|---|---|
| `MAX 5 / DAY` | Proactivity engine, "maximum 5 proactive messages per day" |
| `NEVER DURING DEEP WORK` | Proactivity engine |
| `never nags the same thing twice` | Proactivity engine |
| 4 triggers + conditions | Stale Patterns, Consolidation Stale, Inference Down, Loop Silence |
| `> 25h since last learning loop` | Consolidation Stale condition |
| `pattern extractor silent > 7h` | Learning Loop Silence condition |
| `AMPLITUDE, NOT ACTIVITY` | the distinction this drop is about |
| `ABSTAIN` | verdict vocabulary; "if it is not, we do not have to guess" |

## The quietest front mark in the set

`02-the-quiet.svg` is almost empty on purpose: a flat rule and three words.
Drops 001–003 are dense spec sheets. After three dense drops, emptiness is the
statement — and it is the honest one, because the subject *is* silence.

## Colourways

Same three bases as the rest of the run — White, Beige, Black. Artwork carries
the difference.

## Files

```
svg/      01-the-decay · 02-the-quiet · 03-the-trigger  + -on-black variants
png/      review renders + @300dpi print rasters
renders/  garment mockups, 9 SVGs
web/      web-ready PNGs
build.mjs · mockup.mjs
```

Rebuild: `node build.mjs && node mockup.mjs`

## Prepress

Outline the type, confirm 0.3 mm minimum rule weight, transparent substrate, two
spot colours. No live ledger dependency.
