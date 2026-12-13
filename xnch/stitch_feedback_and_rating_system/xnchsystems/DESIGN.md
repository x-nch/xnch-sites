---
name: xnchSystems
colors:
  surface: '#fcf9f3'
  surface-dim: '#dcdad4'
  surface-bright: '#fcf9f3'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3ed'
  surface-container: '#f0eee8'
  surface-container-high: '#ebe8e2'
  surface-container-highest: '#e5e2dc'
  on-surface: '#1c1c18'
  on-surface-variant: '#59413c'
  inverse-surface: '#31312d'
  inverse-on-surface: '#f3f0ea'
  outline: '#8d716b'
  outline-variant: '#e1bfb8'
  surface-tint: '#ae3018'
  primary: '#ab2e16'
  on-primary: '#ffffff'
  primary-container: '#cd462c'
  on-primary-container: '#fffbff'
  inverse-primary: '#ffb4a5'
  secondary: '#5f5e5e'
  on-secondary: '#ffffff'
  secondary-container: '#e2dfde'
  on-secondary-container: '#636262'
  tertiary: '#5f5c55'
  on-tertiary: '#ffffff'
  tertiary-container: '#78746d'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad3'
  primary-fixed-dim: '#ffb4a5'
  on-primary-fixed: '#3e0500'
  on-primary-fixed-variant: '#8c1702'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#e7e2da'
  tertiary-fixed-dim: '#cbc6be'
  on-tertiary-fixed: '#1d1b17'
  on-tertiary-fixed-variant: '#494641'
  background: '#fcf9f3'
  on-background: '#1c1c18'
  surface-variant: '#e5e2dc'
typography:
  headline-xl:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 54px
    letterSpacing: -0.03em
  headline-xl-mobile:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 38px
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: Geist
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 42px
    letterSpacing: -0.025em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 26px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 30px
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Geist
    fontSize: 19px
    fontWeight: '500'
    lineHeight: 26px
    letterSpacing: -0.015em
  body-lg:
    fontFamily: Geist
    fontSize: 17px
    fontWeight: '400'
    lineHeight: 27px
    letterSpacing: -0.005em
  body-md:
    fontFamily: Geist
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0em
  body-sm:
    fontFamily: Geist
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0em
  label-mono-lg:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: -0.01em
  label-mono-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  eyebrow-mono:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.08em
  code-inline:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
    letterSpacing: 0em
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 3rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system embodies the rigor of an elite systems research lab and the functional clarity of a brutalist engineering runbook. Designed for distributed systems architects, ML infrastructure leads, and technical founders, the aesthetic rejects hyperbolic marketing tropes, decorative gradients, and synthetic glass effects in favor of quiet, authoritative precision.

The visual direction converges Swiss International Typographic Style with computational density:
- **Intellectually Calm:** A deliberate, warm newsprint canvas eliminates harsh screen glare and evokes archival research papers, academic journals, and technical specs.
- **Architectural Brutalism:** Functional structure is exposed rather than hidden. 1px hairline rules, clear coordinate markers, monospaced metadata, and data tables delineate spatial zones.
- **Consultative Restraint:** Every interaction, button state, and layout division serves utility and information architecture. Visual priority is dictated by stark typographic hierarchy and an intentional, singular vermillion accent used strictly to signal execution, operational states, and system boundaries.

## Colors

The color architecture is built directly around the tactile concept of ink printed on warm archival paper. It operates on disciplined contrast tiers rather than saturated spectrums.

### Primary Palette
- **Canvas Base (`#f4f1eb` / `bg-paper`):** The master substrate. Evokes uncoated technical paper, academic prints, and archival computer documentation.
- **Primary Accent (`#d84e33` / Vermillion):** Reserved for primary interactive execution points, real-time alert boundaries, live cluster statuses, and focal markers. Never applied decoratively or as multi-stop gradients.
- **Ink Primary (`#121212` - `#1a1a1a` / `text-ink`):** Carbon-black typography ensuring maximum legibility and uncompromising contrast against the paper substrate.
- **Ink Secondary (`#55524c`):** Muted graphite for subheaders, parameter descriptors, runbook notes, and contextual hints.

### Structural Grays & Hairlines
- **Border Subtle (`#e2ddd3`):** Default hairline dividers for panels, data grids, and component matrices.
- **Border Emphasized (`#d3ccc0`):** Secondary border boundary used when delineating nesting levels or active container focus.
- **Surface Layer (`#ece7de`):** Used sparingly for callout blocks, table headers, and terminal shell backgrounds to preserve the unified paper plane.

## Typography

The typography pairs a clean Neo-Grotesque (`Geist`) with a high-performance monospaced typeface (`JetBrains Mono`).

### Functional Typographic Roles
- **Long-form Reading & Body:** Set in `Geist` to provide optimal optical tracking across deep technical whitepapers, architectural proposals, and documentation. Tighter tracking at display scales produces a modern Swiss editorial voice.
- **System Telemetry & Structural Eyebrows:** Set in `JetBrains Mono` uppercase for section indexes (e.g., `// 01. CLUSTER_TOPOLOGY`), system metrics, git revisions, parameter flags, and data matrices.
- **Code & ASCII Schematics:** Strictly locked to `JetBrains Mono` with tab sizes enforced to 2 spaces to maintain structural alignment in ASCII/SVG architectural diagrams.

## Layout & Spacing

The layout is anchored to a structured 12-column grid that evokes broadsheet engineering documentation.

### Grid & Composition Rules
- **Desktop (>= 1200px):** 12-column fluid grid, max container width of 1440px, `margin` of `3rem`, and `gutter` of `1.5rem`.
- **Tablet (768px - 1199px):** 8-column layout, `margin` of `2rem`, `gutter` of `1rem`. Side-by-side spec sheets collapse into vertically linked 4-column blocks.
- **Mobile (< 768px):** 4-column single-flow layout, `margin` of `1.25rem`, `gutter` of `1rem`. All data panels reflow into full-width stacked panels with horizontal scrolling enabled exclusively for tabular arrays and code blocks.
- **Hairline Containment:** Structural grid columns and header bars are frequently bounded by continuous 1px `#e2ddd3` lines, reinforcing the print-register layout of a technical docket.

## Elevation & Depth

This design system deliberately excludes drop shadows, diffused colored glows, and blurred 3D z-axis shifts. Depth is generated through **two-dimensional framing, tonal steps, and border containment**:

- **Zero-Shadow Philosophy:** Elements sit flat against the canvas. Standard elevation shadows (`box-shadow`) are disabled across all panels, cards, and dropdown containers.
- **Tonal Stepping:** Surfaces achieve hierarchy through paper density:
  - Base level: `#f4f1eb`
  - Recessed/Input layer: `#ece7de`
  - High-priority interactive active state: `#e4ded4`
- **Ghost Borders & Inset Hairlines:** Spatial separation is established using a strict 1px solid border (`#e2ddd3` standard, `#d3ccc0` on hovered or active regions).
- **Coordinate Anchors:** Key diagnostic panels employ typographic corner brackets (`+` or `[]` glyphs in monospaced font) positioned along perimeter edges to communicate technical enclosure without requiring shadow depth.

## Shapes

The shape system adopts a **strictly unrounded (0px radius)** geometry:
- Every container, button, tag badge, input, and modal is constructed with crisp 90-degree square corners.
- Pill containers, rounded buttons, and soft radius wrappers are strictly prohibited.
- Corners serve as structural junctions; interactive components emphasize their mechanical nature through clean rectangular footprints and precision border alignments.

## Components

### Buttons
- **`btn-brand` (Primary):** Solid Vermillion (`#d84e33`) background, `#ffffff` text, square corners, 0px border. Hover transitions instantly (or via a snappy 100ms ease) to `#c43f26`. Padding: `0.625rem 1.25rem`. Typography: `label-mono-sm` or `body-sm` bold.
- **`btn-ghost` (Secondary / Structural):** Transparent background with a 1px solid `#1a1a1a` or 1px `#1a1a1a`/20 border. Ink-black text (`#1a1a1a`). Hover state fills background with `#e4ded4` while retaining the sharp border.
- **`btn-terminal`:** Monospaced command-trigger style with trailing caret (`_`), framed by a 1px `#d3ccc0` border.

### Panels & Containers
- **Technical Panel (`panel`):** Base canvas background (`#f4f1eb`), 1px solid `#e2ddd3` perimeter. Padding: `space-lg`.
- **Panel Header:** Contained by a bottom 1px `#e2ddd3` divider, often holding an uppercase mono eyebrow (`// ARCHITECTURE_SPEC`) left-aligned and latency/cluster status right-aligned.
- **ASCII/SVG Schematic Frame:** Recessed background (`#ece7de`) surrounded by a dashed or solid 1px `#d3ccc0` border, housing precise system flowcharts and node-link topologies.

### Badges & Technical Tags
- **Tag Badge:** Micro-sized rectangular tags with a 1px `#d3ccc0` border, 0px radius, `#ece7de` background, and `label-mono-sm` text.
- **Status Indicator:** A 6px sharp square (not a round dot) rendered in vermillion `#d84e33` (live/warning) or deep carbon `#1a1a1a` (idle/nominal).

### Form Inputs & Checkboxes
- **Input Fields:** Flat rectangular inputs with `#ece7de` or `#f4f1eb` backgrounds, 1px `#d3ccc0` borders, and `JetBrains Mono` text for direct technical fidelity. Focus state: crisp 1px solid `#d84e33` or `#1a1a1a` with zero outer ring glow.
- **Checkboxes & Radios:** Sharp square geometries (radios remain square checkboxes with an internal filled square rather than circular radio dots) using a 1px `#1a1a1a` border and high-contrast carbon fill when checked.

### Data Tables & Spec Grids
- **Matrix Tables:** Zero outer border; horizontal 1px hairline row dividers (`#e2ddd3`). Column headers set in `eyebrow-mono` with muted text (`#55524c`). Alternating row striping is avoided in favor of crisp hover highlights (`#ece7de`).