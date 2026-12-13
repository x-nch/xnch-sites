# Calendly + Invoice Workflow — Phase 1

**Goal:** Convert a website visitor into a paying customer with minimal manual work, using the existing Supabase contact form + Calendly + manual payment links.

**Prerequisites:**
- Calendly account (free tier) with a 30-minute "Discovery Call" event type
- Razorpay or Cashfree merchant account (for payment links)
- Google Workspace or Gmail (for proposals/invoices)
- WhatsApp Business (optional, for faster client communication)

---

## End-to-End Flow

### Step 1: Lead Capture (Website)
**Trigger:** Visitor submits `/contact` form on `xnch.com`
- Form fields: email, name, phone, company, message
- Data goes to Supabase `customers` table (anon key, RLS allows public INSERT)
- Thank-you page shows: "Customer added successfully" + Calendly booking link

**Calendly link (placeholder):** `https://calendly.com/xnch-systems`
**Replace with:** Your real Calendly URL before launch

### Step 2: Auto-Acknowledge (Founder, same day)
**Trigger:** New row in Supabase `customers` table
**Action:** Founder checks Supabase dashboard (or sets up email notification) and emails the lead:

> Subject: Re: your inquiry — xnch AI infra audit
>
> Hi [Name],
>
> Thanks for reaching out. I've received your details. Let's book a 30-minute discovery call so I can understand your stack and scope the work:
>
> [Calendly link]
>
> The entry point is a ₹25,000 infrastructure audit (credited toward setup if we proceed). During the call we'll cover:
> - Your current AI/ML or platform stack
> - Security, permission, and reliability gaps
> - Scope, timeline, and pricing
>
> Best,
> Pavan Kalle
> xnchSystems

### Step 3: Discovery Call (30 minutes)
**Trigger:** Lead books Calendly slot
**Action:** Founder joins the call, covers:
- Current stack (LangChain, LlamaIndex, MCP, K8s, cloud, etc.)
- Pain points (security reviews, hallucination, cost, deployment failures)
- Decision timeline and budget
- Scope options: audit only, setup, or retainer

**Outcome:** Send proposal within 24 hours.

### Step 4: Proposal (within 24h of call)
**Trigger:** Call completed
**Action:** Founder sends a one-page PDF proposal:
- Scope of work (audit / setup / retainer)
- Price (₹25K audit, ₹1.5L+ setup, ₹1.5L/mo retainer)
- Payment terms (100% upfront for audit; 50/50 for setup; monthly in advance for retainer)
- Timeline (audit: 5 business days; setup: 2–4 weeks)
- Validity: 7 days

**Payment terms by offer:**
| Offer | Price | Payment |
|-------|-------|---------|
| Infrastructure Audit | ₹25,000 | 100% upfront |
| AI Infra Setup | From ₹1,50,000 | 50% upfront, 50% on delivery |
| Monthly Retainer | ₹1,50,000/mo | Monthly in advance |

### Step 5: Payment Link (after proposal accepted)
**Trigger:** Lead replies "yes" to proposal
**Action:** Founder creates a Razorpay/Cashfree payment link and sends via email/WhatsApp:

> Subject: Payment link — xnch infrastructure audit
>
> Hi [Name],
>
> Here's your payment link for the ₹25,000 infrastructure audit:
>
> [Razorpay payment link]
>
> Once payment confirms, I'll issue a GST invoice and we'll kick off the audit within 5 business days.
>
> Best,
> Pavan

**Payment methods accepted:** UPI, bank transfer (NEFT/RTGS), credit/debit card (via gateway).

### Step 6: Invoice & Kickoff
**Trigger:** Payment confirmed in Razorpay dashboard
**Action:**
1. Founder verifies payment in Razorpay (not just browser redirect)
2. Issues GST invoice (PDF) to customer
3. Starts work per timeline
4. Updates Supabase `customers` row status: `new` → `paid` → `in_progress`

### Step 7: Delivery & Retainer Conversion
**Trigger:** Audit delivered (5 business days)
**Action:**
- Founder delivers audit report + 30-day remediation roadmap
- Quotes ₹1.5L–₹4L for implementation (audit fee credited)
- If lead accepts, convert to setup engagement (50/50 payment)
- After setup complete, offer monthly retainer (₹1.5L/mo, paid in advance)

---

## Supabase Status Tracking

Add a `status` column to `customers` table (if not already present):

| Status | Meaning |
|--------|---------|
| `new` | Form submitted, not yet contacted |
| `contacted` | Discovery call booked or email sent |
| `proposal` | Proposal sent, awaiting decision |
| `paid` | Payment confirmed |
| `in_progress` | Work started |
| `completed` | Work delivered |
| `retainer` | Converted to monthly retainer |
| `lost` | Declined / unresponsive |

---

## Templates

### Proposal Email Template
> Subject: Proposal — xnch [Audit/Setup/Retainer] for [Company]
>
> Hi [Name],
>
> Per our call, here's the proposal for [scope]:
>
> **Scope:** [bullets]
> **Price:** ₹[amount] ([payment terms])
> **Timeline:** [X business days / months]
> **Validity:** 7 days
>
> To proceed, reply "approved" and I'll send a payment link + GST invoice.
>
> Best,
> Pavan Kalle

### Payment Link Message (WhatsApp/Email)
> Hi [Name], here's your payment link for the xnch [audit/setup]: [link]. Once confirmed, I'll send the GST invoice and we'll start within [X days]. — Pavan

### Invoice Items (GST)
- Service: Infrastructure Audit / AI Infrastructure Setup / Monthly Reliability Retainer
- HSN/SAC: 998314 (IT consulting) or 998315 (management consulting) — confirm with CA
- GST: 18% (CGST 9% + SGST 9% for intra-state; IGST 18% for inter-state)
- Payment terms: Due immediately / Net 7

---

## Tools Checklist (Before First Customer)

- [ ] Calendly account created + "Discovery Call" event type (30 min)
- [ ] Calendly URL added to `/contact` thank-you page (replace `calendly.com/xnch-systems`)
- [ ] Razorpay/Cashfree merchant account approved + GSTIN
- [ ] Google Docs proposal template created
- [ ] Google Docs/Sheets invoice template created (GST fields)
- [ ] Supabase `customers` table has `status` column (optional but recommended)
- [ ] Founder checks Supabase dashboard daily for new leads
