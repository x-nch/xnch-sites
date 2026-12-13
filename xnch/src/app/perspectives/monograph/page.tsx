'use client'

import Link from 'next/link'
import SiteHeader from '@/components/site/SiteHeader'
import SiteFooter from '@/components/site/SiteFooter'
import { useEffect } from 'react'

const rustStateTransitionCode = `// Strict verification invariant definition
pub struct StateTransitionReceipt {
    pub intent_id: Uuid,
    pub model_token_signature: [u8; 64],
    pub deterministic_hash: Blake3Hash,
    pub side_effects: Vec<EffectDescriptor>,
    pub rollback_closure: Pin<Box<dyn Future<Output = Result<(), InvariantError>>>>,
}

impl GateKeeper for DeterministicEngine {
    fn verify_intent(&self, proposal: &ModelProposal) -> Result<VerifiedIntent, SystemFault> {
        let cost = self.eval_bounded_tokens(proposal)?;
        if cost > MAX_STEP_ALLOWANCE {
            return Err(SystemFault::ResourceExhaustion);
        }
        self.enforce_policy_matrix(proposal)
    }
}`

export default function MonographPage() {
  useEffect(() => {
    const tocLinks = document.querySelectorAll('.toc-link')
    const sections = ['sec-01', 'sec-02', 'sec-03', 'sec-04'].map((id) =>
      document.getElementById(id),
    )

    function onScroll() {
      const scrollPos = window.scrollY + 180
      let currentSectionId = sections[0]?.id

      sections.forEach((sec) => {
        if (sec && sec.offsetTop <= scrollPos) {
          currentSectionId = sec.id
        }
      })

      tocLinks.forEach((link) => {
        const href = link.getAttribute('href')?.replace('#', '')
        if (href === currentSectionId) {
          link.classList.add('text-primary')
          link.classList.remove('text-on-surface-variant')
        } else {
          link.classList.remove('text-primary')
          link.classList.add('text-on-surface-variant')
        }
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <SiteHeader />

      <main>
        <div className="mx-auto flex max-w-7xl flex-col gap-gutter-xl px-page-margin py-section-md">
          {/* Breadcrumb & Classification Bar */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md font-label text-label-mono-xs uppercase">
            <div className="flex items-center gap-gutter-sm">
              <Link
                href="/perspectives"
                className="inline-flex items-center gap-gutter-xs text-primary hover:underline"
              >
                <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                  arrow_back
                </span>
                <span>Perspectives</span>
              </Link>
              <span className="text-outline">/</span>
              <span className="text-on-surface-variant">Research Monograph</span>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-md text-on-surface-variant tabular-nums">
              <span className="text-primary">DOC-ID: XNCH-PERS-01</span>
              <span className="text-outline">·</span>
              <span>PUBLISHED: APRIL 14, 2025</span>
              <span className="text-outline">·</span>
              <span>~9 MIN READ</span>
            </div>
          </div>

          {/* Monograph Header */}
          <header className="grid grid-cols-1 items-start gap-gutter-xl border-b border-outline-variant pb-section-md lg:grid-cols-12">
            <div className="flex max-w-4xl flex-col gap-gutter-lg lg:col-span-9">
              <div className="flex items-center gap-gutter-sm">
                <span
                  role="status"
                  aria-label="Research Monograph"
                  className="inline-block h-2 w-2 bg-primary"
                />
                <span className="font-label text-label-mono-xs uppercase text-on-surface-variant">
                  03 PERSPECTIVES // LONG-FORM RESEARCH MONOGRAPH
                </span>
              </div>

              <h1 className="text-balance font-display text-display-lg-mobile text-on-surface md:text-display-lg">
                AI Without Illusions: Why Autonomous Agents Demand Deterministic Control Planes
              </h1>

              <div className="flex flex-col gap-gutter-sm border border-outline-variant bg-surface-container-low p-gutter-lg">
                <span className="font-label text-label-mono-xs uppercase text-primary">
                  // ABSTRACT &amp; FORMAL STATEMENT
                </span>
                <p className="text-pretty font-body text-body-md text-on-surface">
                  An uncompromising examination of why probabilistic foundation models cannot be
                  trusted with ungoverned side-effects, and why the next frontier of artificial
                  intelligence infrastructure is not bigger prompts, but rigid distributed state
                  machines capable of deterministic pre-execution validation and transactional
                  rollback.
                </p>
              </div>
            </div>

            {/* Compact Monograph Asset Card */}
            <aside className="flex flex-col gap-gutter-md border border-outline-variant bg-surface-container-low p-gutter-lg lg:col-span-3">
              <span className="border-b border-outline-variant pb-gutter-sm font-label text-label-mono-xs uppercase text-on-surface-variant">
                // MONOGRAPH ASSET
              </span>
              <dl className="flex flex-col gap-gutter-sm font-label text-label-mono-xs">
                <div className="flex flex-col gap-0.5">
                  <dt className="uppercase text-on-surface-variant">Author</dt>
                  <dd className="text-on-surface">Principal Systems Architect (Ex-Rakuten PRE)</dd>
                </div>
                <div className="flex flex-col gap-0.5">
                  <dt className="uppercase text-on-surface-variant">Scope</dt>
                  <dd className="text-on-surface">4 Sections · 3 Invariants</dd>
                </div>
                <div className="flex flex-col gap-0.5">
                  <dt className="uppercase text-on-surface-variant">Classification</dt>
                  <dd className="text-on-surface">Public Technical Monograph</dd>
                </div>
              </dl>
              <a
                href="#sec-01"
                className="inline-flex items-center justify-center gap-gutter-xs bg-primary px-gutter-md py-2.5 font-label text-label-mono-xs uppercase tracking-widest text-on-primary transition-colors duration-state-change ease-state-change hover:bg-on-surface"
              >
                <span>Start reading</span>
                <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                  arrow_downward
                </span>
              </a>
            </aside>
          </header>

          {/* 2-Column Reading Grid */}
          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            {/* Left Sticky Rail: TOC & Citations */}
            <aside className="sticky top-28 hidden flex-col gap-gutter-lg lg:col-span-3 lg:flex">
              <div className="flex flex-col gap-gutter-md border border-outline-variant bg-surface-container-low/90 p-gutter-lg">
                <div className="flex items-center justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-sm">
                  <span className="font-label text-label-mono-xs uppercase text-on-surface-variant">
                    // INDEX: CONTENTS
                  </span>
                  <span className="font-label text-label-mono-xs uppercase text-primary tabular-nums">
                    4 SECTIONS
                  </span>
                </div>
                <nav
                  aria-label="Monograph sections"
                  className="flex flex-col gap-gutter-sm font-label text-label-mono-xs uppercase"
                >
                  <a href="#sec-01" className="toc-link text-primary hover:underline">
                    [01] The Mirage of Autonomous Reliability
                  </a>
                  <a href="#sec-02" className="toc-link text-on-surface-variant hover:text-on-surface">
                    [02] The Dual-Loop Runtime Architecture
                  </a>
                  <a href="#sec-03" className="toc-link text-on-surface-variant hover:text-on-surface">
                    [03] The Three Infrastructure Invariants
                  </a>
                  <a href="#sec-04" className="toc-link text-on-surface-variant hover:text-on-surface">
                    [04] The Path Forward for Platform Engineers
                  </a>
                </nav>
              </div>

              <div className="flex flex-col gap-gutter-md border border-outline-variant bg-surface-container-low/90 p-gutter-lg">
                <span className="border-b border-outline-variant pb-gutter-sm font-label text-label-mono-xs uppercase text-on-surface-variant">
                  // FOOTNOTES &amp; CITATIONS
                </span>
                <ol className="flex flex-col gap-gutter-md font-label text-label-mono-xs leading-relaxed text-on-surface-variant">
                  <li>
                    [1] Ongaro, D., &amp; Ousterhout, J. (2014). <em>In Search of an Understandable Consensus Algorithm (Raft)</em>. USENIX ATC &apos;14.
                  </li>
                  <li>
                    [2] Lamport, L. (1998). <em>The Part-Time Parliament (Paxos Distributed State Transitions)</em>. ACM TOCS.
                  </li>
                </ol>
              </div>
            </aside>

            {/* Main Monograph Reading Column */}
            <article className="flex max-w-3xl flex-col gap-section-lg lg:col-span-9">
              {/* SECTION 01 */}
              <section id="sec-01" className="flex flex-col gap-gutter-lg">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-mono-xs uppercase text-primary">
                    [SECTION 01] // THE DRIFT PARADOX
                  </span>
                  <h2 className="font-headline text-headline-lg text-on-surface">
                    The Mirage of Autonomous Reliability
                  </h2>
                </div>

                <p className="text-pretty font-body text-body-lg text-on-surface-variant">
                  The dominant paradigm of current LLM tooling treats probabilistic foundation
                  models as fully formed software execution agents. By piping natural language
                  outputs into system shells, cloud APIs, and distributed data stores via
                  recursive function-calling loops, engineering teams mistake statistical
                  coherence for operational reliability. This architectural shortcut conceals a
                  foundational failure: probabilistic foundation models are non-ergodic
                  estimators operating without an internal ledger of invariant physical laws.
                </p>

                <p className="text-pretty font-body text-body-lg text-on-surface-variant">
                  When an agent executes repeated iterations over an unconstrained tool-calling
                  space, semantic drift compounds geometrically. Even a high per-step accuracy
                  degrades sharply across an eight-step pipeline. In distributed production
                  systems, this failure mode does not surface as a standard exception trace; it
                  manifests as silent data corruption, orphaned compute clusters, and conflicting
                  asynchronous updates across external datastores.
                </p>

                {/* Figure 1.1: Drift Diagram */}
                <figure className="flex flex-col gap-gutter-md border border-outline-variant bg-surface-container-low p-gutter-lg">
                  <figcaption className="flex flex-wrap items-center justify-between gap-gutter-sm font-label text-label-mono-xs uppercase">
                    <span className="text-on-surface-variant">
                      // ILLUSTRATIVE TRACE 01: AGENT DRIFT VS DETERMINISTIC BOUNDARY
                    </span>
                    <span className="text-primary">CONCEPTUAL DIAGRAM</span>
                  </figcaption>

                  <div className="border border-outline-variant bg-surface p-gutter-md">
                    <svg
                      viewBox="0 0 720 200"
                      className="h-auto w-full"
                      role="img"
                      aria-label="Diagram showing agent stability decaying over ungoverned steps until intercepted by the policy gate at T_5"
                    >
                      <line x1="40" y1="30" x2="680" y2="30" stroke="#E5E2DB" strokeWidth="1" />
                      <line x1="40" y1="90" x2="680" y2="90" stroke="#E5E2DB" strokeWidth="1" />
                      <line x1="40" y1="150" x2="680" y2="150" stroke="#E5E2DB" strokeWidth="1" />

                      <line x1="430" y1="20" x2="430" y2="165" stroke="#AB2E16" strokeWidth="1.5" strokeDasharray="4 4" />
                      <rect x="345" y="16" width="170" height="20" fill="#FFEDE9" stroke="#AB2E16" strokeWidth="1" />
                      <text x="430" y="30" textAnchor="middle" fill="#AB2E16" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="600">POLICY GATE INTERCEPT [T_5]</text>

                      <rect x="430" y="36" width="250" height="114" fill="#AB2E16" fillOpacity="0.06" />
                      <text x="555" y="140" textAnchor="middle" fill="#AB2E16" fontFamily="JetBrains Mono, monospace" fontSize="9">[DRIFT ZONE]</text>

                      <path d="M 40 42 C 180 44, 300 56, 430 92 C 520 118, 600 138, 680 148" fill="none" stroke="#1C1C18" strokeWidth="2" />
                      <circle cx="40" cy="42" r="4" fill="#1C1C18" />
                      <circle cx="430" cy="92" r="4" fill="#AB2E16" />
                      <circle cx="680" cy="148" r="4" fill="#AB2E16" />

                      <text x="40" y="178" fill="#5F5E59" fontFamily="JetBrains Mono, monospace" fontSize="9">STEP T_0 (NOMINAL)</text>
                      <text x="275" y="178" fill="#5F5E59" fontFamily="JetBrains Mono, monospace" fontSize="9">STEP T_4 (EXPANSION)</text>
                      <text x="680" y="178" textAnchor="end" fill="#AB2E16" fontFamily="JetBrains Mono, monospace" fontSize="9">STEP T_8 (FAIL-SAFE TRIPPED)</text>
                    </svg>
                  </div>

                  <p className="font-body text-body-sm text-on-surface-variant">
                    <strong>Figure 1.1 (illustrative):</strong> Side-effect degradation during
                    autonomous database mutation. The dashed line marks the threshold where an
                    external deterministic state machine terminates execution.
                  </p>
                </figure>

                {/* Principle Quote */}
                <blockquote className="flex flex-col gap-gutter-sm border-l-2 border-primary bg-surface-container-low p-gutter-lg">
                  <p className="font-body text-body-lg italic text-on-surface">
                    &quot;An agent that executes irreversible database writes without a
                    deterministic verification layer is not an intelligent system; it is an
                    unmonitored production incident waiting to happen.&quot;
                  </p>
                  <footer className="font-label text-label-mono-xs uppercase text-on-surface-variant">
                    — XNCH Research Position, Principle #3
                  </footer>
                </blockquote>
              </section>

              {/* SECTION 02 */}
              <section id="sec-02" className="flex flex-col gap-gutter-lg border-t border-outline-variant pt-section-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-mono-xs uppercase text-primary">
                    [SECTION 02] // THE SUBSTRATE SPLIT
                  </span>
                  <h2 className="font-headline text-headline-lg text-on-surface">
                    The Dual-Loop Runtime Architecture
                  </h2>
                </div>

                <p className="text-pretty font-body text-body-lg text-on-surface-variant">
                  To resolve the tension between the fluid reasoning of LLMs and the unforgiving
                  invariants of production infrastructure, enterprise systems must be bifurcated
                  into two mutually distrustful domains: the Cognitive Speculative Plane and the
                  Deterministic Verification Substrate.
                </p>

                <p className="text-pretty font-body text-body-lg text-on-surface-variant">
                  Under this architecture, the LLM is never granted ambient operational
                  credentials. It produces purely declarative intention manifests (Proposed State
                  Transitions). These manifests are then parsed, validated against a formally
                  verified policy graph, and compiled into an immutable transaction tree prior to
                  dispatch.
                </p>

                {/* Verification Gates Table */}
                <div className="flex flex-col border border-outline-variant bg-surface">
                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline-variant bg-surface-container-low px-gutter-lg py-gutter-md font-label text-label-mono-xs uppercase">
                    <span className="text-on-surface">
                      // SPECIFICATION: STATE TRANSITION VERIFICATION GATES
                    </span>
                    <span className="text-primary">ISOLATION: VERIFIED BOUNDARY</span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr className="border-b border-outline-variant bg-surface-container-low/50 font-label text-label-mono-xs uppercase text-on-surface-variant">
                          <th className="px-gutter-lg py-gutter-sm">Stage</th>
                          <th className="px-gutter-lg py-gutter-sm">Executor</th>
                          <th className="px-gutter-lg py-gutter-sm">Properties</th>
                          <th className="px-gutter-lg py-gutter-sm">Rollback Semantics</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-outline-variant font-body text-body-sm">
                        <tr>
                          <td className="px-gutter-lg py-gutter-md font-label text-label-mono-xs uppercase text-on-surface tabular-nums">01. Inference</td>
                          <td className="px-gutter-lg py-gutter-md text-on-surface-variant">LLM (vLLM / Triton)</td>
                          <td className="px-gutter-lg py-gutter-md text-on-surface-variant">Probabilistic, Non-deterministic</td>
                          <td className="px-gutter-lg py-gutter-md text-on-surface-variant">Stateless Rejection</td>
                        </tr>
                        <tr>
                          <td className="px-gutter-lg py-gutter-md font-label text-label-mono-xs uppercase text-on-surface tabular-nums">02. Static Check</td>
                          <td className="px-gutter-lg py-gutter-md text-on-surface-variant">AST Compiler</td>
                          <td className="px-gutter-lg py-gutter-md text-on-surface-variant">Strict Type &amp; Schema Proof</td>
                          <td className="px-gutter-lg py-gutter-md text-on-surface-variant">Zero-Alloc Instant Drop</td>
                        </tr>
                        <tr>
                          <td className="px-gutter-lg py-gutter-md font-label text-label-mono-xs uppercase text-on-surface tabular-nums">03. Policy Eval</td>
                          <td className="px-gutter-lg py-gutter-md text-on-surface-variant">OPA / Custom Engine</td>
                          <td className="px-gutter-lg py-gutter-md text-on-surface-variant">Deterministic Boundary Checks</td>
                          <td className="px-gutter-lg py-gutter-md text-on-surface-variant">Audit Event Logged</td>
                        </tr>
                        <tr>
                          <td className="px-gutter-lg py-gutter-md font-label text-label-mono-xs uppercase text-primary tabular-nums">04. Commit Dispatch</td>
                          <td className="px-gutter-lg py-gutter-md font-medium text-on-surface">Distributed WAL Engine</td>
                          <td className="px-gutter-lg py-gutter-md text-on-surface-variant">ACID, Two-Phase Raft Commit</td>
                          <td className="px-gutter-lg py-gutter-md font-medium text-primary">Full Transaction Undo</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="border-t border-outline-variant bg-surface-container-low/50 px-gutter-lg py-gutter-sm font-label text-label-mono-xs text-on-surface-variant">
                    All state mutations must pass Step 03 with zero soft warnings before Step 04
                    locks the WAL.
                  </div>
                </div>

                {/* Rust Reference Code Block */}
                <div className="flex flex-col border border-outline-variant">
                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline-variant bg-surface-container-low px-gutter-lg py-gutter-sm font-label text-label-mono-xs uppercase">
                    <span className="text-on-surface-variant">
                      // INVARIANT SCHEMA DEFINITION: TRANSACTION INTERCEPT
                    </span>
                    <span className="text-primary">LANG: RUST / REFERENCE SKETCH</span>
                  </div>
                  <pre className="overflow-x-auto bg-surface-dark p-gutter-lg font-label text-label-mono-md leading-relaxed text-on-surface-dark">
                    <code>{rustStateTransitionCode}</code>
                  </pre>
                </div>
              </section>

              {/* SECTION 03 */}
              <section id="sec-03" className="flex flex-col gap-gutter-lg border-t border-outline-variant pt-section-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-mono-xs uppercase text-primary">
                    [SECTION 03] // FOUNDATIONAL LAWS
                  </span>
                  <h2 className="font-headline text-headline-lg text-on-surface">
                    The Three Infrastructure Invariants
                  </h2>
                </div>

                <p className="text-pretty font-body text-body-lg text-on-surface-variant">
                  When transitioning systems from toy demonstration sandboxes to enterprise
                  clusters running 100k+ daily automated procedures, reliability cannot be
                  retrofitted. It must be bounded by mathematical invariants baked into the
                  underlying host runtimes:
                </p>

                {/* 3 Invariants Grid */}
                <div className="grid grid-cols-1 items-stretch gap-gutter-md md:grid-cols-3">
                  <article className="flex h-full flex-col justify-between gap-gutter-md border border-outline-variant bg-surface p-gutter-lg">
                    <div className="flex flex-col gap-gutter-sm">
                      <span className="font-label text-label-mono-xs uppercase text-primary">Invariant 01</span>
                      <h3 className="font-headline text-title-lg text-on-surface">Replay Determinism</h3>
                      <p className="text-pretty font-body text-body-sm text-on-surface-variant">
                        Every autonomous step must log all network states, seeds, and token
                        distributions into an append-only WAL. Any historical run must yield exact
                        deterministic side-effects when re-executed.
                      </p>
                    </div>
                    <span className="border-t border-outline-variant pt-gutter-sm font-label text-label-mono-xs uppercase text-on-surface-variant">
                      AUDIT: APPEND-ONLY WAL
                    </span>
                  </article>

                  <article className="flex h-full flex-col justify-between gap-gutter-md border border-outline-variant bg-surface p-gutter-lg">
                    <div className="flex flex-col gap-gutter-sm">
                      <span className="font-label text-label-mono-xs uppercase text-primary">Invariant 02</span>
                      <h3 className="font-headline text-title-lg text-on-surface">Strict Quota Bounds</h3>
                      <p className="text-pretty font-body text-body-sm text-on-surface-variant">
                        Autonomous reasoning agents must operate inside hard gas meters. Infinite
                        recursion loops or hallucinations must be halted by runtime kernel timers,
                        not by internal model logic.
                      </p>
                    </div>
                    <span className="border-t border-outline-variant pt-gutter-sm font-label text-label-mono-xs uppercase text-on-surface-variant tabular-nums">
                      TIMEOUT: ≤ 2500MS / STEP
                    </span>
                  </article>

                  <article className="flex h-full flex-col justify-between gap-gutter-md border border-outline-variant bg-surface p-gutter-lg">
                    <div className="flex flex-col gap-gutter-sm">
                      <span className="font-label text-label-mono-xs uppercase text-primary">Invariant 03</span>
                      <h3 className="font-headline text-title-lg text-on-surface">Atomic Reversibility</h3>
                      <p className="text-pretty font-body text-body-sm text-on-surface-variant">
                        No autonomous procedure may trigger side-effects in an external
                        third-party API without providing an inverse compensation transaction
                        capable of restoring previous cluster states.
                      </p>
                    </div>
                    <span className="border-t border-outline-variant pt-gutter-sm font-label text-label-mono-xs uppercase text-on-surface-variant">
                      RECOVERY: 2-PHASE COMMIT
                    </span>
                  </article>
                </div>

                {/* Figure 1.2: Isolated Executor Topology */}
                <figure className="flex flex-col gap-gutter-md border border-outline-variant bg-surface-container-low p-gutter-lg">
                  <figcaption className="flex flex-wrap items-center justify-between gap-gutter-sm font-label text-label-mono-xs uppercase">
                    <span className="text-on-surface-variant">
                      // ARCHITECTURE TOPOLOGY // ISOLATED EXECUTOR
                    </span>
                    <span className="text-primary">BOUNDARY: POLICY + WAL</span>
                  </figcaption>

                  <div className="grid grid-cols-1 items-stretch gap-gutter-sm sm:grid-cols-4">
                    <div className="flex flex-col items-center gap-gutter-xs border border-outline-variant bg-surface p-gutter-md text-center">
                      <span className="material-symbols-outlined text-title-lg text-on-surface" aria-hidden="true">psychology</span>
                      <span className="font-label text-label-mono-xs uppercase text-on-surface">Agent Reasoner</span>
                      <span className="font-body text-body-sm text-on-surface-variant">Unchecked Output</span>
                    </div>
                    <div className="flex flex-col items-center gap-gutter-xs border border-primary bg-primary p-gutter-md text-center text-on-primary">
                      <span className="material-symbols-outlined text-title-lg text-on-primary" aria-hidden="true">security</span>
                      <span className="font-label text-label-mono-xs uppercase text-on-primary">Policy Enforcer</span>
                      <span className="font-body text-body-sm text-on-primary">Static Grammar Filter</span>
                    </div>
                    <div className="flex flex-col items-center gap-gutter-xs border border-outline-variant bg-surface p-gutter-md text-center">
                      <span className="material-symbols-outlined text-title-lg text-on-surface" aria-hidden="true">history_edu</span>
                      <span className="font-label text-label-mono-xs uppercase text-on-surface">Consensus WAL</span>
                      <span className="font-body text-body-sm text-on-surface-variant">Raft State Log</span>
                    </div>
                    <div className="flex flex-col items-center gap-gutter-xs border border-outline-variant bg-surface p-gutter-md text-center">
                      <span className="material-symbols-outlined text-title-lg text-on-surface" aria-hidden="true">database</span>
                      <span className="font-label text-label-mono-xs uppercase text-on-surface">System Driver</span>
                      <span className="font-body text-body-sm text-on-surface-variant">Production Mutation</span>
                    </div>
                  </div>

                  <p className="font-body text-body-sm text-on-surface-variant">
                    <strong>Figure 1.2:</strong> One-way intent pipeline. Model completion cannot
                    bypass the Policy Enforcer or WAL log.
                  </p>
                </figure>
              </section>

              {/* SECTION 04 */}
              <section id="sec-04" className="flex flex-col gap-gutter-lg border-t border-outline-variant pt-section-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-mono-xs uppercase text-primary">
                    [SECTION 04] // FUTURE OUTLOOK
                  </span>
                  <h2 className="font-headline text-headline-lg text-on-surface">
                    The Path Forward for Platform Engineers
                  </h2>
                </div>

                <p className="text-pretty font-body text-body-lg text-on-surface-variant">
                  We stand at a critical inflection point. The early, novelty-driven phase of
                  natural language interfaces is drawing to a close. As organizations attempt to
                  entrust business-critical reconciliation, billing operations, and infrastructure
                  scheduling to autonomous processes, the engineering discipline that will win is
                  not machine learning alchemy, but rigorous, boring, defensive distributed systems
                  engineering.
                </p>

                <p className="text-pretty font-body text-body-lg text-on-surface-variant">
                  At XNCH Systems, we treat foundation models as unreliable, isolated micro-workers
                  inside a mathematically rigid hypervisor. That is what makes dependable
                  availability possible with models that are inherently probabilistic. The
                  software systems of the next decade will not replace distributed consensus with
                  neural networks; they will enshrine it.
                </p>

                {/* Discuss Callout */}
                <div className="flex flex-col justify-between gap-gutter-md border border-outline-variant bg-surface-container-low p-gutter-lg sm:flex-row sm:items-center">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-mono-xs uppercase text-on-surface-variant">
                      // DISCUSS THIS MONOGRAPH
                    </span>
                    <p className="font-body text-body-md text-on-surface">
                      Questions, corrections, or counter-arguments are welcome.
                    </p>
                  </div>
                  <a
                    href="mailto:hello@x-nch.com"
                    className="inline-flex shrink-0 items-center justify-center border border-outline-variant bg-surface px-gutter-md py-2.5 font-label text-label-mono-xs uppercase text-primary transition-colors duration-state-change ease-state-change hover:border-on-surface"
                  >
                    hello@x-nch.com
                  </a>
                </div>
              </section>
            </article>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
