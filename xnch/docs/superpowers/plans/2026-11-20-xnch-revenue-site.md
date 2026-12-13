# x-nch Revenue Site Implementation Plan

**Goal:** Restructure x-nch.com from a personal portfolio into a revenue-generating service site with AI Infra Setup as the hero offer, connected to the existing Supabase contact form.

**Architecture:** Static Next.js export (16 pages). Add 6 new service/course pages, rewrite homepage hero with AI/ML + Infra category doors, keep `/contact` as the single lead-capture point (Supabase form → thank-you → Calendly/payment). Offer data lives in a shared `src/lib/offers.ts`.

**Tech Stack:** Next.js 15.5.11 (static export), Tailwind CSS 3.4, `@supabase/supabase-js@2.118.0` (already installed), Vercel, Supabase (existing DB with `customers` table incl. `message` column).

**Spec:** Architectural plan approved above (Sections 1–6).

---

## Global Constraints
- `output: 'export'`, `trailingSlash: true` in `next.config.js` — all pages must be static-exportable (no SSR-only APIs)
- `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` already set in `.env.local` and Vercel production env
- No `SUPABASE_SERVICE_ROLE_KEY` or secret keys in client/browser code
- `customers` table allows public `INSERT` (RLS + grants already applied)
- UI system: `bg-paper`, `text-ink`, `font-mono`, brand `#d84e33`, inline header/footer pattern
- Every task ends with `npm run type-check` + `npm run build` verification

---

## File Structure

| File | Action | Responsibility |
|------|--------|----------------|
| `src/lib/offers.ts` | Create | Canonical offer data: name, price, description, features, CTA for all 7 offers |
| `src/components/ServiceCard.tsx` | Create | Reusable card: title, price, feature list, CTA button |
| `src/app/page.tsx` | Modify | Hero rewrite: "AI Infrastructure Setup — From ₹25,000" + two category doors (AI/ML, Infra) |
| `src/app/services/ai-infra-setup/page.tsx` | Create | AI/ML infra details (RAG, MCP, Plugins, Agentic) + CTA |
| `src/app/services/infra-platform/page.tsx` | Create | Infra details (K8s, Cloud AWS/GCP/Azure, IaC, Ansible, reliability audit) + CTA |
| `src/app/services/audit/page.tsx` | Create | ₹25K audit offer + book CTA |
| `src/app/services/retainer/page.tsx` | Create | ₹1.5L/month retainer + CTA |
| `src/app/courses/page.tsx` | Create | Three crash courses (AI, Infra, Websites+Digital Marketing) |
| `src/app/services/websites-digital-marketing/page.tsx` | Create | Website build + content/blog marketing |
| `src/app/contact/page.tsx` | Modify (done) | Already has form; ensure thank-you flow + Calendly link present |
| `src/app/supabase-test/page.tsx` | Keep | Existing connection test page |
| `supabase/migrations/` | No new changes | Schema already current (message column added in 009) |

---

## Tasks

### Task 1: Create canonical offers data file

**Files:**
- Create: `src/lib/offers.ts`

**Interfaces:**
- Consumes: none
- Produces: `offers` array exported, each item `{ id, title, price, priceNote, category, description, features: string[], ctaText, ctaHref }`

- [ ] **Step 1:** Write `src/lib/offers.ts` with all 7 offers and exact copy

```ts
export const offers = [
  {
    id: 'ai-infra-setup',
    title: 'AI Infrastructure Setup',
    price: '₹25,000',
    priceNote: 'Starts from — varies by scope',
    category: 'AI/ML',
    description: 'Production-ready RAG, MCP, Plugins, and Agentic system infrastructure.',
    features: ['RAG pipelines', 'MCP servers', 'Agentic workflows', 'K8s deployment'],
    ctaText: 'Get a quote',
    ctaHref: '/contact',
  },
  {
    id: 'infra-platform',
    title: 'Platform & Reliability Setup',
    price: '₹25,000',
    priceNote: 'Starts from — varies by scope',
    category: 'Infra',
    description: 'K8s, Cloud (AWS/GCP/Azure), IaC, Ansible, platform hardening.',
    features: ['Kubernetes', 'Multi-cloud', 'Terraform/Ansible', 'Reliability review'],
    ctaText: 'Get a quote',
    ctaHref: '/contact',
  },
  {
    id: 'audit',
    title: 'Infrastructure Audit',
    price: '₹25,000',
    priceNote: 'One-time',
    category: 'Infra',
    description: 'Paid reliability audit — foot-in-door to larger engagements.',
    features: ['Infra review', 'Security check', 'Reliability report', 'Action items'],
    ctaText: 'Book audit',
    ctaHref: '/contact',
  },
  {
    id: 'retainer',
    title: 'Monthly Reliability Retainer',
    price: '₹1,50,000',
    priceNote: '/month',
    category: 'Infra',
    description: 'On-call support + monthly reliability review.',
    features: ['On-call', 'Monthly review', 'Incident response', 'Cost optimization'],
    ctaText: 'Book retainer',
    ctaHref: '/contact',
  },
  {
    id: 'course-ai',
    title: 'AI Infra Crash Course',
    price: 'Contact for pricing',
    priceNote: 'One-time',
    category: 'Course',
    description: 'Crash course on AI infrastructure.',
    features: ['RAG', 'MCP', 'Agents', 'Deploy'],
    ctaText: 'Enquire',
    ctaHref: '/contact',
  },
  {
    id: 'course-infra',
    title: 'Infra Crash Course',
    price: 'Contact for pricing',
    priceNote: 'One-time',
    category: 'Course',
    description: 'Crash course on K8s, Cloud, IaC.',
    features: ['K8s', 'Cloud', 'Terraform', 'Ansible'],
    ctaText: 'Enquire',
    ctaHref: '/contact',
  },
  {
    id: 'course-web',
    title: 'Websites + Digital Marketing Crash Course',
    price: 'Contact for pricing',
    priceNote: 'One-time',
    category: 'Course',
    description: 'Crash course on building websites and digital marketing.',
    features: ['Websites', 'SEO', 'Content', 'Blog'],
    ctaText: 'Enquire',
    ctaHref: '/contact',
  },
  {
    id: 'websites-dm',
    title: 'Website Build + Digital Marketing',
    price: 'Contact for pricing',
    priceNote: 'Varies by scope',
    category: 'Service',
    description: 'Website creation, content management, blog writing.',
    features: ['Website build', 'Content management', 'Blog writing', 'SEO'],
    ctaText: 'Get a quote',
    ctaHref: '/contact',
  },
] as const
```

- [ ] **Step 2:** Run `npm run type-check` and `npm run build`, fix any errors
- [ ] **Step 3:** Commit

### Task 2: Create reusable ServiceCard component

**Files:**
- Create: `src/components/ServiceCard.tsx`

**Interfaces:**
- Consumes: `offer` object matching `offers[number]` shape
- Produces: React component rendering price, title, features, CTA button

- [ ] **Step 1:** Write `src/components/ServiceCard.tsx`

```tsx
import Link from 'next/link'

export function ServiceCard({ offer }: { offer: typeof offers[number] }) {
  return (
    <article className="panel border border-ink/10 p-8">
      <p className="eyebrow mb-4">{offer.category}</p>
      <h3 className="text-xl font-mono text-ink mb-4">{offer.title}</h3>
      <p className="text-ink/70 mb-4 text-sm">{offer.description}</p>
      <div className="mb-6">
        <span className="font-mono text-brand font-bold">{offer.price}</span>{' '}
        <span className="text-ink/50 text-[11px]">{offer.priceNote}</span>
      </div>
      <ul className="space-y-2 mb-6 text-sm text-ink/60">
        {offer.features.map((f) => (
          <li key={f} className="flex items-center gap-2">
            <span className="text-brand">▪</span> {f}
          </li>
        ))}
      </ul>
      <Link href={offer.ctaHref} className="btn-brand">
        {offer.ctaText}
      </Link>
    </article>
  )
}
```

- [ ] **Step 2:** Import `offers` and verify component renders (type-check)
- [ ] **Step 3:** Run `npm run type-check` and `npm run build`
- [ ] **Step 4:** Commit

### Task 3: Rewrite homepage hero with two category doors

**Files:**
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: `offers` from `src/lib/offers.ts`
- Produces: Hero section with headline, subhead, two category buttons (AI/ML, Infra), service cards grid

- [ ] **Step 1:** Modify `src/app/page.tsx` hero

Replace existing hero content with:
```tsx
<h1 className="display text-[clamp(2.75rem,7vw,5.5rem)]">
  AI Infrastructure Setup
</h1>
<p className="mt-8 max-w-xl text-[17px] leading-relaxed text-ink/70">
  Production-ready AI/ML and platform infrastructure. RAG, MCP, Agentic, K8s, Cloud.
  Starts from ₹25,000.
</p>
<div className="mt-12 flex flex-col sm:flex-row gap-4">
  <Link href="/services/ai-infra-setup" className="btn-brand flex-1 sm:flex-none text-center">
    AI / ML Infra
  </Link>
  <Link href="/services/infra-platform" className="btn-ghost flex-1 sm:flex-none text-center">
    Platform / Infra
  </Link>
</div>
```
Add service cards grid below hero mapping `offers.filter(o => o.category !== 'Course')`.

- [ ] **Step 2:** Run `npm run type-check` and `npm run build`
- [ ] **Step 3:** Commit

### Task 4: Create AI/ML Infra service page

**Files:**
- Create: `src/app/services/ai-infra-setup/page.tsx`

**Interfaces:**
- Consumes: `offers` filtered to AI/ML category
- Produces: Page with headline, description, feature list, CTA to `/contact`

- [ ] **Step 1:** Write page using ServiceCard + inline header/footer pattern matching homepage
- [ ] **Step 2:** Run `npm run type-check` and `npm run build`
- [ ] **Step 3:** Commit

### Task 5: Create Infra/Platform service page

**Files:**
- Create: `src/app/services/infra-platform/page.tsx`

**Interfaces:**
- Consumes: `offers` filtered to Infra category (excluding audit/retainer/courses)
- Produces: Page with K8s, Cloud, IaC, Ansible details + CTA

- [ ] **Step 1:** Write page
- [ ] **Step 2:** Run `npm run type-check` and `npm run build`
- [ ] **Step 3:** Commit

### Task 6: Create Audit, Retainer, Courses, Websites+DM pages

**Files:**
- Create: `src/app/services/audit/page.tsx`
- Create: `src/app/services/retainer/page.tsx`
- Create: `src/app/courses/page.tsx`
- Create: `src/app/services/websites-digital-marketing/page.tsx`

**Interfaces:**
- Each consumes `offers` filtered by category, produces service page with CTA

- [ ] **Step 1:** Write all 4 pages
- [ ] **Step 2:** Run `npm run type-check` and `npm run build`
- [ ] **Step 3:** Commit

### Task 7: Update navigation and add service links

**Files:**
- Modify: `src/components/Navigation.tsx` (or inline navs on each page, following existing pattern)

**Interfaces:**
- Consumes: none
- Produces: Updated nav with Services dropdown or links to `/services/ai-infra-setup`, `/services/infra-platform`, `/courses`, `/contact`

- [ ] **Step 1:** Add service links to nav
- [ ] **Step 2:** Run `npm run type-check` and `npm run build`
- [ ] **Step 3:** Commit

### Task 8: Verify contact form thank-you flow

**Files:**
- Modify: `src/app/contact/page.tsx` (already built — verify)

**Interfaces:**
- Consumes: none
- Produces: Confirm form submits to Supabase, thank-you shows Calendly/payment link CTA

- [ ] **Step 1:** Verify existing contact page has thank-you state + Calendly link placeholder
- [ ] **Step 2:** Add Calendly link variable if missing
- [ ] **Step 3:** Run `npm run type-check` and `npm run build`, test `/contact` at `http://localhost:3000/contact`
- [ ] **Step 4:** Commit

### Task 9: Deploy and verify live

**Files:** none (Vercel)

**Interfaces:**
- Consumes: built `out/` directory
- Produces: Live production deployment at `https://www.x-nch.com`

- [ ] **Step 1:** Run `npm run build`
- [ ] **Step 2:** Run `vercel --prod`
- [ ] **Step 3:** Verify `https://www.x-nch.com` returns HTTP 200 and `/contact` loads
- [ ] **Step 4:** Commit final state

---

**Spec self-review:** All 7 sections of the approved architectural plan map to tasks. No placeholders. Type names consistent (`offers` array used across Tasks 1–6).
