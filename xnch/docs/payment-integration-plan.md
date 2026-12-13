# Payment Integration Plan — x-nch.com

**Goal:** Enable customers to pay for xnch services (₹25K audit → ₹1.5L setup → ₹1.5L/mo retainer) via UPI/bank transfer on the website.

**Constraint:** No production-ready, open-source, NPCI-compliant payment gateway exists for direct INR/UPI processing. A licensed Payment Aggregator (Razorpay, Cashfree, PayU, PhonePe PG) is required to accept real money legally.

**Decision:** Phase 1 uses manual Razorpay/Cashfree payment links. No code integration yet. Phase 2 adds server-side link generation + webhook verification.

---

## Phase 1: Manual Payment Links (Start Now)

**Customer journey:**
1. Visitor submits `/contact` form → Supabase `customers` table
2. Founder replies within 24h with Calendly link for discovery call
3. Discovery call → scoping → proposal (PDF) with scope, price, timeline, payment terms
4. Founder sends Razorpay/Cashfree payment link via email/WhatsApp
5. Customer pays via UPI/bank transfer → Razorpay dashboard confirms
6. Founder issues GST invoice → work begins

**Payment terms:**
- Audit (₹25,000): 100% upfront
- Setup (from ₹1,50,000): 50% upfront, 50% on delivery
- Retainer (₹1,50,000/mo): paid monthly in advance

**Tools needed:**
- Razorpay or Cashfree merchant account (GST registration required)
- Calendly account (free tier OK for start)
- Google Docs/Sheets for proposals + invoices
- Gmail/WhatsApp for sending links

**Code changes to xnch.com:** None required for Phase 1. The existing `/contact` form + Supabase + thank-you page (with Calendly placeholder) already captures leads.

---

## Phase 2: Server-Side Payment Links (3–6 Months)

**Goal:** Automate payment link generation so the founder doesn't manually create each link.

**Architecture:**
```
Customer clicks "Pay" on /contact thank-you or /pricing page
      ↓
Next.js API route (Vercel serverless function) generates Razorpay/Cashfree payment link
      ↓
Customer redirected to gateway checkout page
      ↓
Customer pays via UPI/bank transfer
      ↓
Gateway webhook → Vercel API route verifies signature → Supabase updates customer record
      ↓
Founder notified via email/Slack → issues GST invoice → work begins
```

**Files to create:**
- `src/app/api/payment/create-link/route.ts` — generates payment link
- `src/app/api/payment/webhook/route.ts` — verifies webhook, updates Supabase
- Environment vars: `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` (server-side only)

**Static export constraint:** Next.js `output: 'export'` does not support API routes. Options:
- Use Vercel Serverless Functions (not static export) — requires changing `next.config.js`
- Or keep payment links manual and host a tiny separate backend (e.g., Railway, Fly.io, or a VPS) for the API routes
- Or use Razorpay's "Payment Pages" (no-code payment links) — no code needed

**Recommended:** Stay with manual payment links (Phase 1) for now. Move to Phase 2 only after 5+ paying customers justify the automation.

---

## Option Comparison

| Approach | Setup Time | Fees | Compliance Risk | Best For |
|----------|-----------|------|-----------------|----------|
| Manual Razorpay links | 1–2 days | ~2% + GST | Low (licensed PA) | First 5–10 customers |
| YouPI-PG (self-hosted UPI) | 1–2 days | 0% | High (not NPCI-approved) | Learning/demo only |
| Paymux orchestration | 1–2 weeks | Gateway fees + self-host cost | Medium (still needs PA accounts) | Multi-gateway later |
| Full server-side integration | 2–4 weeks | Gateway fees | Low (licensed PA) | Volume after product-market fit |

**Recommendation:** Use Razorpay payment links manually (Phase 1). Re-evaluate automation after ₹2L+ collected.

---

## Security & Compliance Notes

- Never store card data. Customers pay on the gateway's own checkout page.
- GST invoices required for B2B in India. Issue via Razorpay invoicing or manual template.
- Webhook signatures must be verified before fulfilling any order (if Phase 2).
- Do not use YouPI-PG or similar experimental gateways for live customer payments — they are explicitly not production-ready and not NPCI/RBI/bank-approved.
