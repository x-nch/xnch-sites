import Link from 'next/link'
import SiteHeader from '@/components/site/SiteHeader'
import SiteFooter from '@/components/site/SiteFooter'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Artifacts',
  description:
    'The XNCH control plane: policy verdicts, signed execution tokens, four-tier memory (Redis, Postgres + pgvector, Kuzu), and an append-only audit trail.',
}

const memoryLayers = [
  {
    layer: 'L0',
    title: 'Sensory Buffer',
    desc: 'Perception signals, ~60s TTL. Redis.',
  },
  {
    layer: 'L1',
    title: 'Working Memory',
    desc: 'Last 20 turns across 20 sessions. Redis.',
  },
  {
    layer: 'L2',
    title: 'Episodic',
    desc: 'Postgres + pgvector, MiniLM 384-d embeddings, cap 200 episodes / 30-day window.',
  },
  {
    layer: 'L3',
    title: 'Semantic Graph',
    desc: 'Kuzu + Postgres relationship mirror. Entities and relations, triple extraction.',
  },
]

const principles = [
  'Intelligence must be guided, not just scaled.',
  'Technology should deepen human capability, not erode it.',
  'Calm, thoughtful systems will outlast reactive ones.',
  'Serious infrastructure is built quietly before it is recognized loudly.',
]

export default function XNCHPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />

      <main>
        <section className="border-b border-ink/10">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow mb-8">XNCH</p>
                <h1 className="display text-[clamp(2.75rem,7vw,5.5rem)]">
                  Control Plane for Governed Autonomy
                </h1>
                <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-ink/70">
                  FastAPI service managing every layer of AI governance: authentication,
                  memory, policy, and audit. The policy and memory authority for the platform.
                </p>
              </div>
              <div className="self-start">
                <p className="max-w-md text-[15px] leading-relaxed text-ink/70">
                  XNCH decides what the AI system may do. It checks proposed actions
                  against YAML policy rules, issues short-lived signed execution tokens,
                  keeps memory in four tiers, writes an append-only audit trail, and tunes
                  its own policies from outcomes.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-ink/10 bg-paper-alt">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow mb-6">Core Beliefs</p>
                <h2 className="display text-[clamp(2rem,4vw,3rem)]">
                  Foundations
                </h2>
              </div>
              <div className="space-y-6">
                {principles.map((p) => (
                  <div key={p} className="border border-ink/12 p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 mb-2">Core belief</p>
                    <p className="mt-1 text-[15px] text-ink/70">{p}</p>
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
                <p className="eyebrow mb-6">Memory Layers</p>
                <h2 className="display text-[clamp(2rem,4vw,3rem)]">
                  L0 to L3
                </h2>
              </div>
              <div className="space-y-4">
                {memoryLayers.map((l) => (
                  <div key={l.layer} className="border border-ink/12 p-5">
                    <div className="flex items-baseline gap-4 mb-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50">{l.layer}</span>
                      <span className="font-mono text-[13px] text-ink/70">{l.title}</span>
                    </div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink/40">{l.desc}</p>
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
                <p className="eyebrow mb-6">Verdict Authority</p>
                <h2 className="display text-[clamp(2rem,4vw,3rem)]">
                  Signed Execution Tokens
                </h2>
                <p className="max-w-md text-[15px] leading-relaxed text-ink/70">
                  Every decision passes the same gate: interpret intent, load context,
                  generate options, filter through PolicyEngine, emit an authoritative
                  verdict, sign a token, record the outcome.
                </p>
              </div>
              <div className="border border-ink/12 p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 mb-2">Trust levels</p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-mono text-[11px] text-ink/60">nexi</span>
                    <span className="font-mono text-[11px] text-ink/60">SYSTEM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-mono text-[11px] text-ink/60">operator, admin</span>
                    <span className="font-mono text-[11px] text-ink/60">OWNER</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-mono text-[11px] text-ink/60">agent, opencode, perception_daemon, consolidation_job</span>
                    <span className="font-mono text-[11px] text-ink/60">TRUSTED_AGENT</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-mono text-[11px] text-ink/60">viewer</span>
                    <span className="font-mono text-[11px] text-ink/60">EXTERNAL_AGENT</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-mono text-[11px] text-ink/60">external</span>
                    <span className="font-mono text-[11px] text-ink/60">UNTRUSTED</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-ink/10">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow mb-6">Stack</p>
                <h2 className="display text-[clamp(2rem,4vw,3rem)]">
                  Deployment Topology
                </h2>
                <p className="max-w-md text-[15px] leading-relaxed text-ink/70">
                  GPU inference node running vLLM serving, the Nexi decision engine, and
                  the capability sidecar, plus a control-plane node for policy, memory,
                  and observability services.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="bg-ink p-5 text-paper">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-brand">Inference Node</p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.1em] text-paper/45">
                    GPU inference · bare-metal + systemd
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="text-[10px] uppercase tracking-[0.1em] text-paper/60">vLLM serving</span>
                    <span className="text-[10px] uppercase tracking-[0.1em] text-paper/60">Nexi decision engine</span>
                    <span className="text-[10px] uppercase tracking-[0.1em] text-paper/60">capability sidecar</span>
                    <span className="text-[10px] uppercase tracking-[0.1em] text-paper/60">training pipeline</span>
                  </div>
                </div>
                <div className="panel p-5 border border-ink/12 bg-paper-card">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50">Control Plane</p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.1em] text-ink/45">
                    CPU services · Docker Compose + systemd
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="text-[10px] uppercase tracking-[0.1em] text-ink/60">XNCH control plane</span>
                    <span className="text-[10px] uppercase tracking-[0.1em] text-ink/60">memory service</span>
                    <span className="text-[10px] uppercase tracking-[0.1em] text-ink/60">LiteLLM</span>
                    <span className="text-[10px] uppercase tracking-[0.1em] text-ink/60">Langfuse</span>
                    <span className="text-[10px] uppercase tracking-[0.1em] text-ink/60">Redis</span>
                    <span className="text-[10px] uppercase tracking-[0.1em] text-ink/60">Postgres</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}