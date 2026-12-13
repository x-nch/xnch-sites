# Outreach Templates — xnch Systems

**Goal:** Get first 10 paying customers for AI infrastructure setup (₹25K audit → ₹1.5L setup → ₹1.5L/mo retainer).

**Target:** Seed–Series B AI startups, mid-market tech firms, GCCs in Bengaluru/Mumbai/Delhi-NCR/Pune + US/UK seed startups.

**Primary offer:** ₹25,000 Infrastructure Audit (credited toward setup)
**Unfair advantage:** "Policy before power" — governance, permission boundaries, deterministic audit trails (xnch control plane philosophy)

---

## Channel 1: Founder-Led Technical Content (3–4 clients)

**Platform:** LinkedIn + X (Twitter)
**Frequency:** 2–3 posts/week
**Content:** Turn xnch.com field notes into crisp posts proving you've debugged production failures.

### Post Template 1: The "No k3s" Story
> Hook: We run xnchSystems on two bare-metal machines. No k3s. On purpose.
>
> Body: Everyone defaults to Kubernetes because it's "industry standard." But most early AI teams don't need k3s complexity — they need a stack they can audit, debug, and reason about completely.
>
> We chose two owned physical machines with deterministic keepalive and a decision engine (nexi) separate from the control plane (xnch). Human-in-the-loop approval gates. Append-only audit trails.
>
> Result: smaller operational surface, debuggable failure modes, SOC2-ready guardrails without hiring a ₹40L+ MLOps lead.
>
> If you're moving agents and MCP servers out of localhost prototypes into production, let's talk. ₹25,000 infrastructure audit (credited toward setup).
>
> #AIInfrastructure #MLOps #Kubernetes #RAG #MCP #xnchSystems

### Post Template 2: The "MCP Server Free-for-All" Problem
> Hook: Your MCP servers are becoming a tool free-for-all.
>
> Body: Teams bolt on MCP servers for everything — Slack, GitHub, databases, email — without permission boundaries or audit trails. One misconfigured server and you've exfiltrated customer data.
>
> At xnchSystems, we build MCP bridges with governance first: policy-evaluated intent, human veto on agent actions, and an append-only decision ledger so every action is traceable.
>
> We audit AI/ML and platform infra for ₹25,000 — credited toward setup if we proceed.
>
> Book here: [Calendly link]
>
> #MCP #AgenticAI #AISecurity #Governance #xnchSystems

### Post Template 3: Customer Proof (after first audit)
> Hook: Just shipped an infrastructure audit for [Company].
>
> Body: [Company] had a working RAG prototype but no production governance. In 5 days we mapped their stack, found [specific gap: e.g., no RBAC on vector DB, no cost alerts on GPU spend], and delivered a 30-day remediation roadmap.
>
> They're now moving to full setup (₹1.5L+), audit fee credited.
>
> If your AI demo works locally but scares you in production, let's talk. ₹25,000 audit.
>
> [Calendly link]
>
> #AIInfra #Audit #ProductionReady #xnchSystems

---

## Channel 2: LinkedIn + Cold Email Outreach (3–4 clients)

**Volume:** 10 LinkedIn connection requests + 10 cold emails per weekday
**Targets:** CTOs, VP Eng, Co-founders at Seed–Series A startups hiring AI/ML engineers
**Sources:** LinkedIn Sales Navigator, Apollo.io, Wellfound (AngelList), Tracxn

### LinkedIn Connection Request Template
> Hi [Name], saw you're building [product/company]. Most early AI teams overlook infrastructure governance until a security review or deployment failure forces it. I help early-stage AI teams harden their stack before they make a ₹35L+ full-time MLOps hire. Offering a ₹25,000 infrastructure audit (credited toward setup) this month — 2 slots open. Interested?

### LinkedIn Follow-Up (if no response, 3–4 days later)
> Hi [Name], bumping this in case it got buried. Quick question: do you have platform reliability on your roadmap this quarter? I help AI teams move agents/MCP servers from localhost to safe production. ₹25,000 audit, credited toward setup. Worth a 15-min chat?

### Cold Email Template (Plain Text)
> Subject: infra audit for [Company]
>
> Hi [Name],
>
> Do you have platform reliability on your roadmap this quarter?
>
> I help early-stage AI teams harden their infrastructure before scale incidents happen — permission boundaries, agent governance, audit trails, K8s/cloud hardening.
>
> I'm offering a ₹25,000 infrastructure audit this month (credited toward setup if we proceed). 2 slots left.
>
> Worth a 15-min chat?
>
> Best,
> Pavan Kalle
> xnchSystems
> https://www.x-nch.com
> [Calendly link]

### Cold Email Follow-Up (3 days later)
> Subject: Re: infra audit for [Company]
>
> Hi [Name],
>
> Just following up in case this slipped. Most teams I work with have working AI demos but lack production governance — that's where the risk lives.
>
> Still have 1 audit slot open this month at ₹25,000 (credited toward setup).
>
> Interested in a 15-min chat?
>
> Best,
> Pavan

---

## Channel 3: Agency White-Labeling (2 clients)

**Target:** UI/UX and web/app agencies whose clients need RAG/MCP integrations their developers can't secure or deploy.

**Agencies to pitch:** Studio Carbon, Obys, mid-sized Indian dev shops, design agencies

### Agency Outreach Template
> Hi [Name],
>
> I run xnchSystems — AI infrastructure setup and reliability audits.
>
> I know several of your clients are asking for RAG agents and MCP integrations that their web developers aren't equipped to secure or deploy on AWS/GCP.
>
> I'd like to be your backend AI/K8s infra partner. You own the client relationship and frontend; I handle the secure production infrastructure behind it. You keep the margin on the frontend; I invoice the infra work directly or we rev-share.
>
> Entry point: ₹25,000 infrastructure audit for your client (credited toward setup).
>
> Open to a 15-min call this week?
>
> Best,
> Pavan Kalle
> xnchSystems
> https://www.x-nch.com

---

## Channel 4: Bengaluru Tech Meetups (1–2 clients)

**Events (verify dates before traveling):**
- Agent Builders Community Day — Bengaluru
- Civo Navigate India — Bengaluru
- GAINS AI Engineering Conference India — Bengaluru
- Hasgeek / Fifth Elephant Meetups — Bengaluru

**Approach:**
- Walk in with a 1-page architecture diagram on phone/iPad
- Offer free 15-minute architecture teardowns over coffee
- Collect business cards, follow up with Calendly link + audit offer

### Meetup Pitch (30 seconds)
> "I run xnchSystems. We help AI teams move from localhost prototypes to safe production — governance, permission boundaries, audit trails. Offering a ₹25,000 infrastructure audit this month. Happy to do a quick teardown of your stack over coffee."

---

## Lead Tracking (Supabase `customers` table)

| Status | Definition | Action |
|--------|------------|--------|
| `new` | Form submitted, not contacted | Send Calendly link within 24h |
| `contacted` | Discovery call booked or email sent | Follow up in 3 days |
| `proposal` | Proposal sent | Follow up in 7 days |
| `paid` | Payment confirmed | Start work |
| `in_progress` | Work started | Deliver per timeline |
| `completed` | Work delivered | Offer retainer |
| `lost` | Declined / unresponsive | Nurture list, re-engage quarterly |

---

## 30-Day Sprint Summary

| Week | Focus | Target |
|------|-------|--------|
| Week 1 | Positioning + proof assets | Update pricing page, publish GitHub repo (Governed MCP Starter), build 150-company target list, publish 2 LinkedIn posts |
| Week 2–3 | Daily outbound | 10 LinkedIn + 10 cold emails/day, pitch 15 agencies, engage VC/founder posts |
| Week 4 | Delivery + conversion | Deliver 2–3 audits (5 business days each), quote ₹1.5L–₹4L for implementation, convert to retainers |

**3-month revenue target:** ₹5L (≈ ₹1.67L/month)

---

# Cold-Start Sequences v2 (current default)

**Use when:** zero pipeline, seed–Series B AI startups, <₹25k/mo budget.
**Funnel:** free 20-min architecture review → ₹25k audit → setup → retainer.
**Volume:** 15 researched prospects/week. Quality beats volume: every message references something real about their stack.
**Stack:** Calendly (`https://calendly.com/xnch-systems`) + Supabase `customers` table for tracking.

## Prospect qualification (must pass 3 of 4)

- Running (or about to run) self-hosted inference: vLLM, TGI, Ollama, or visible GPU cloud spend
- Agents or MCP servers in production, or a security review on the roadmap
- Recently hiring AI/ML/platform engineers (Wellfound, LinkedIn, careers page)
- Seed–Series B, 5–100 people, engineering-led

## Sequence A: Technical founder / CTO running self-hosted inference

**Touch 1 — LinkedIn connect note (Day 0, ≤300 chars):**
> Hi [Name] — saw [Company] is serving [model/stack] in production. I've been living in vLLM/GPU-orchestration internals lately and noticed [specific thing, e.g. "your latency numbers in the blog post"]. Would love to connect.

**Touch 2 — Email 1 (Day 2):**
> Subject: quick teardown of your inference setup?
>
> Hi [Name],
>
> I run xnchSystems (x-nch.com) — we do production AI infrastructure: GPU orchestration, agent sandboxes, governance and audit trails.
>
> I looked at [specific: your docs / blog / GitHub] and one thing stood out: [specific observation, e.g. "you're running a 70B on a single 80GB card with no KV-cache limits documented"].
>
> I'm doing a handful of free 20-minute architecture reviews this month. No pitch deck — just a teardown of your serving stack and the 2–3 things I'd fix first.
>
> Worth 20 minutes? [Calendly link]
>
> Best,
> Pavan
> xnchSystems · https://www.x-nch.com

**Touch 3 — Email 2, value bump (Day 5):**
> Subject: Re: quick teardown of your inference setup?
>
> Hi [Name],
>
> In case the last note got buried: I put together a checklist of the failure modes I keep seeing in production inference stacks — KV-cache OOM loops, queue-depth-blind autoscaling, ungoverned MCP tools.
>
> Happy to just send it over, or we can do the 20-minute review and I'll walk through where [Company] stands: [Calendly link]
>
> Pavan

**Touch 4 — Email 3, close the loop (Day 9):**
> Subject: closing the loop
>
> Hi [Name] — I'll stop here. If production reliability or agent governance becomes a priority this quarter, the free review offer stands: [Calendly link]
>
> Either way, good luck with [specific thing].

## Sequence B: Founding engineer / Head of AI with agents + MCP in production

**Touch 1 — LinkedIn connect note (Day 0):**
> Hi [Name] — saw [Company] is wiring [agent/MCP/tool] into production. I spend most of my time on agent governance (permission boundaries, sandboxes, audit trails) and would love to connect.

**Touch 2 — Email 1 (Day 2):**
> Subject: how are you governing [Company]'s agent tool calls?
>
> Hi [Name],
>
> I run xnchSystems (x-nch.com) — we harden agent stacks before launch: least-privilege tool access, human approval gates on side effects, and append-only audit trails so every agent action is traceable.
>
> From [specific source] it looks like [specific observation, e.g. "you're giving the agent write access to the DB without an approval step"].
>
> I'm doing a few free 20-minute architecture reviews this month. I'd map your agent trust boundaries and flag the top risks, no strings.
>
> Interested? [Calendly link]
>
> Best,
> Pavan
> xnchSystems · https://www.x-nch.com

**Touch 3 / Touch 4:** same as Sequence A (value bump with the checklist, then close the loop).

## Response handling

- **Connect accepted:** don't pitch. Engage their posts for a few days, then start the email sequence.
- **"Not now":** ask if you can send the checklist, tag `lost`, re-engage quarterly.
- **"What do you charge?":** review is free; audit is ₹25k, credited toward setup if we proceed.
- **"Send info":** send the checklist + one-paragraph audit scope + Calendly link.
- **No response after touch 4:** tag `lost`, move on. Do not send a fifth touch.

## Subject lines to test

- quick teardown of your inference setup?
- how are you governing [Company]'s agent tool calls?
- [Company]'s GPU bill
- one thing I noticed in your stack

## Rules

- Never send the same template twice in a row; rotate and rewrite.
- Max 15 new prospects/week so every message stays personalized.
- Log every touch in the Supabase `customers` table (status: `contacted`, `proposal`, `paid`, `lost`).
- If a review call happens, propose the audit the same day with the Calendly/invoice workflow in `docs/calendly-invoice-workflow.md`.
