import Link from 'next/link'
import SiteHeader from '@/components/site/SiteHeader'
import SiteFooter from '@/components/site/SiteFooter'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Nexi',
  description:
    'Nexi is XNCH’s adaptive AI system: a 12-stage decision pipeline with intent classification, policy alignment, scoring, signed execution tokens, and continuous learning.',
}

const pipelineSteps = [
  { step: '01', title: 'Input Validation', desc: 'Request is parsed into a typed SessionContext — actor identity, raw input, priority, idempotency key, system state version.' },
  { step: '02', title: 'Intent Interpretation', desc: 'Two-stage classifier: rule-based pre-filter (regex patterns, confidence 1.0) with LLM fallback. Detects injection attacks. Flags ambiguous inputs for clarification.' },
  { step: '03', title: 'Context Manifest Loading', desc: 'XNCH memory is queried for relevant episodes, learned patterns, and scoped policy references matching the intent class and entity type.' },
  { step: '04', title: 'Weight Config Retrieval', desc: 'Active decision weights for the intent class are loaded from XNCH governance. Each weight (policy, outcome, risk, context fit) tunes how options are scored.' },
  { step: '05', title: 'Option Generation', desc: 'The inference chain generates N candidate action options via structured JSON output: primary Gemma 4 on vLLM, with LiteLLM proxy, a secondary vLLM endpoint, llama.cpp, and rule-based templates as fallbacks.' },
  { step: '06', title: 'Policy Alignment Filter', desc: 'All options are sent to XNCH for parallel dry-run policy evaluation. BLOCKed options are dropped. MODIFY verdicts replace the action spec.' },
  { step: '07', title: 'Scoring', desc: 'Each surviving option receives a weighted composite score across four dimensions: policy alignment, expected outcome (from pattern history), risk (reversibility, sensitivity, side effects), and context fit.' },
  { step: '08', title: 'Outcome Simulation', desc: 'The top-2 riskiest options receive forward state projection. A risk penalty is applied if pattern history indicates violation risk.' },
  { step: '09', title: 'Selection', desc: 'The highest-scoring option is selected. Confidence is measured as the spread between best and second-best. Low confidence triggers escalation.' },
  { step: '10', title: 'Plan Compilation', desc: 'The selected action spec is validated and compiled into a DAG node. Currently single-node; designed for multi-step plan expansion.' },
  { step: '11', title: 'Authoritative Verdict', desc: 'XNCH re-evaluates the selected action and issues a signed JWT execution token. BLOCK verdicts are written to the immutable decision ledger.' },
  { step: '12', title: 'Execution Dispatch', desc: 'The signed payload — execution token, action spec, trace context — is dispatched to the execution runner.' },
]

const proactivityTriggers = [
  { trigger: 'Stale Patterns', condition: 'Failure rate > 60% in any pattern cluster', action: 'Surfaces underperforming patterns for review' },
  { trigger: 'Consolidation Stale', condition: '> 25 hours since last learning loop run', action: 'Alerts that the learning pipeline may need attention' },
  { trigger: 'Inference Down', condition: 'vLLM health check fails', action: 'Triggers fallback chain notification' },
  { trigger: 'Learning Loop Silence', condition: 'Pattern extractor silent > 7 hours', action: 'Raises an observation for investigation' },
]

const modelFallbacks = [
  { priority: 'Primary', model: 'Gemma 4 via vLLM', timeout: '30s', note: 'Full GPU-accelerated inference on the inference node', accent: true },
  { priority: 'Fallback 1', model: 'LiteLLM Proxy', timeout: '60s', note: 'Routes through configured model endpoints', accent: false },
  { priority: 'Fallback 2', model: 'vLLM Secondary', timeout: '45s', note: 'Alternative model or endpoint', accent: false },
  { priority: 'Fallback 3', model: 'llama.cpp', timeout: '120s', note: 'CPU-based inference for degraded mode', accent: false },
  { priority: 'Emergency', model: 'Rule-Based Templates', timeout: 'instant', note: 'Structured option generation without LLM. No intelligence, but no outage.', accent: false },
]

export default function NexiPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />

      <main>
        <section className="border-b border-ink/10">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow mb-8">Nexi</p>
                <h1 className="display text-[clamp(2.75rem,7vw,5.5rem)]">
                  Adaptive AI with a Decision Pipeline
                </h1>
                <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-ink/70">
                  Not a chat endpoint. Every request runs through a 12-stage pipeline — from intent
                  classification through policy alignment, scoring, and execution dispatch. Each stage
                  is observable, auditable, and subject to governance.
                </p>
              </div>
              <div className="self-start">
                <p className="max-w-md text-[15px] leading-relaxed text-ink/70">
                  XNCH&apos;s first system. Deployed on a dedicated inference node with GPU-accelerated
                  inference, a YAML-defined character, and continuous learning.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-ink/10 bg-paper-alt">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow mb-6">Decision Pipeline</p>
                <h2 className="display text-[clamp(2rem,4vw,3rem)]">
                  Twelve Sequential Stages
                </h2>
                <p className="max-w-md text-[15px] leading-relaxed text-ink/70">
                  Every session passes through 12 sequential stages before an action is dispatched.
                  Two additional stages handle outcome processing and learning.
                </p>
              </div>
              <div>
                {pipelineSteps.map((step, i) => (
                  <div key={i} className="border border-ink/12 p-5 my-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 mb-2">
                      Step {step.step}
                    </p>
                    <p className="mt-1 text-[15px] text-ink/70">{step.title}</p>
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink/40">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-ink/10">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow mb-6">Character System</p>
                <h2 className="display text-[clamp(2rem,4vw,3rem)]">
                  Defined Persona
                </h2>
                <p className="max-w-md text-[15px] leading-relaxed text-ink/70">
                  Not a generic language model wrapper. Nexi has a defined persona, loaded from a
                  YAML character file at runtime and compiled into every system prompt.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ['Persona Definition', 'A complete character archetype — tone, communication style, core traits, and behavioral rules defined in structured YAML.'],
                  ['Non-Negotiables', 'Hard-coded behavioral boundaries — privacy first, local first, never suggests cloud when local works, never forgets context.'],
                  ['Hard Rules', 'Late-night work detection, repeated context recognition, achievement recognition, and crisis response protocols.'],
                  ['Disagreement Protocol', 'Pushes back when appropriate — emotional awareness, room reading, and dry observational humor are part of the communication model.'],
                ].map(([title, desc]) => (
                  <div key={title} className="border border-ink/12 p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 mb-2">{title}</p>
                    <p className="mt-1 text-[13px] text-ink/70">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-ink/10 bg-paper-alt2">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow mb-6">Proactivity Engine</p>
                <h2 className="display text-[clamp(2rem,4vw,3rem)]">
                  Background Monitoring
                </h2>
                <p className="max-w-md text-[15px] leading-relaxed text-ink/70">
                  Nexi does not wait for input. A background engine monitors system health and
                  behavior patterns, surfacing observations without being asked.
                </p>
              </div>
              <div className="space-y-4">
                {proactivityTriggers.map((item, i) => (
                  <div key={i} className="border border-ink/12 p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 mb-1">{item.trigger}</p>
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink/40">Condition: {item.condition}</p>
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink/40">Action: {item.action}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-ink/10">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow mb-6">Model Architecture</p>
                <h2 className="display text-[clamp(2rem,4vw,3rem)]">
                  Inference Chain
                </h2>
                <p className="max-w-md text-[15px] leading-relaxed text-ink/70">
                  Routes every request through a configurable inference chain with automatic
                  fallback. No single point of failure for intelligence generation.
                </p>
              </div>
              <div className="space-y-4">
                {modelFallbacks.map((item, i) => (
                  <div key={i} className="border border-ink/12 p-4 flex items-center justify-between">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50">{item.priority}</p>
                      <p className="mt-1 text-[13px] text-ink/70">{item.model}</p>
                    </div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink/40 text-right">
                      {item.timeout} · {item.note}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-ink/10 bg-paper-alt2">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="text-center">
              <p className="eyebrow mb-8">Development Status</p>
              <h2 className="display text-[clamp(2rem,4vw,3rem)]">
                Active Development
              </h2>
              <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-ink/70">
                Core behavioral frameworks, the decision pipeline, and character system are
                operational. Public access is not yet available.
              </p>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink/70">
                Working with a small group of partners to refine the system before broader release.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link href="/contact" className="btn-brand">
                  Discuss Nexi <span aria-hidden>→</span>
                </Link>
                <Link href="/architecture" className="btn-ghost">
                  System Architecture
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}