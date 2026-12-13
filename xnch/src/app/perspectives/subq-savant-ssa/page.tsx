import Link from 'next/link'
import SiteHeader from '@/components/site/SiteHeader'
import SiteFooter from '@/components/site/SiteFooter'

const SPECS: Array<[string, string]> = [
  ['Model ID', 'subq-savant-1.4 (alias: subq-savant-latest)'],
  ['Vendor', 'Subquadratic, San Francisco'],
  ['Class', 'Ultra-long-context reasoning LLM'],
  ['Context window', '4,194,304 tokens (4M) in a single request'],
  ['Architecture', 'Subquadratic Sparse Attention (SSA)'],
  ['Modalities', 'Text in/out; image and PDF input'],
  ['Reasoning', 'Always on. Effort: low / high (default) / max'],
  ['Sampling', 'Temperature fixed at 1; always reasons before answering'],
  ['Features', 'Tool calling, JSON-schema structured outputs, OpenAI-compatible API'],
  ['Weights', 'Closed'],
]

const BENCHMARKS: Array<[string, string, string]> = [
  ['RULER (13 tasks)', 'Ultra-long-context retrieval and aggregation', '92.6 at 4M (98.0 at 128K)'],
  ['AA-LCR avg@3', 'Multi-document reasoning', '84.5'],
  ['LongBench V2', 'Long-context understanding, 8K-2M range', '68'],
  ['DeepSWE avg@4', 'Agentic software engineering', '66.4'],
  ['GPQA Diamond', 'Scientific reasoning', '92.4'],
  ['Fin-RATE', 'Financial agentic workflows', '52.2'],
]

function SectionLabel({ n, label }: { n: string; label: string }) {
  return (
    <div className="flex items-baseline gap-3 mb-4">
      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand">[{n}]</span>
      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-on-surface-variant">{label}</span>
    </div>
  )
}

export default function SubqSavantSsaPage() {
  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <SiteHeader />

      <main>
        <section className="border-b border-outline-variant">
          <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-24">
            <p className="eyebrow mb-6">Notes / Model Architecture</p>
            <h1 className="display max-w-4xl text-[clamp(2.25rem,5vw,4.25rem)]">
              Functional Context: Inside SubQ Savant and Subquadratic Sparse Attention
            </h1>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2 font-mono text-[11px] uppercase tracking-[0.12em] text-on-surface-variant">
              <span>XNCH Research Notes</span>
              <span>December 9, 2026</span>
              <span>~12 min read</span>
            </div>
            <div className="mt-10 max-w-3xl border border-outline-variant p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-on-surface-variant mb-3">
                Abstract
              </p>
              <p className="text-[15px] leading-relaxed text-on-surface-variant">
                A context window is a claim; the ability to reason over it is a result.
                This note examines SubQ Savant, a reasoning model built by Subquadratic
                around Subquadratic Sparse Attention, and asks the engineering question
                that matters: what does content-dependent sparse attention actually
                change, and where does the evidence stop?
              </p>
            </div>
          </div>
        </section>

        <section className="border-b border-outline-variant">
          <div className="mx-auto max-w-3xl px-6 py-16 md:py-20">
            <SectionLabel n="01" label="The Problem" />
            <h2 className="display text-[clamp(1.6rem,3vw,2.25rem)] mb-6">
              Nominal context is not functional context
            </h2>
            <div className="space-y-5 text-[15px] leading-relaxed text-on-surface-variant">
              <p>
                Most production systems that claim to handle long inputs do not reason over them.
                They chunk, embed, retrieve, summarize, and evict, then hope the surviving
                fragments carry the answer. Each step is a lossy bet made before the model knows
                which evidence it will need. A retrieval pipeline that preserves semantic
                similarity still discards position, hierarchy, and cross-reference structure.
              </p>
              <p>
                Dense attention made this trade unavoidable. Every token compares against every
                other token, so attention cost grows quadratically with sequence length. At the
                scales where the work is actually valuable, entire repositories, years of filings,
                or long agent histories, the all-pairs computation becomes the dominant
                constraint. Workarounds route around the scaling law without changing it.
              </p>
              <p>
                The distinction that matters for evaluation is between a nominal window (how many
                tokens a model will accept) and a functional window (how many tokens it can
                reliably retrieve from and reason over). Everything that follows should be read
                against the second question.
              </p>
            </div>
          </div>
        </section>

        <section className="border-b border-outline-variant">
          <div className="mx-auto max-w-3xl px-6 py-16 md:py-20">
            <SectionLabel n="02" label="The Architecture" />
            <h2 className="display text-[clamp(1.6rem,3vw,2.25rem)] mb-6">
              SSA: content-dependent selection at linear cost
            </h2>
            <div className="space-y-5 text-[15px] leading-relaxed text-on-surface-variant">
              <p>
                Subquadratic Sparse Attention, Subquadratic&apos;s core algorithm, starts from an
                observation about trained models: the vast majority of attention weights are near
                zero. Dense attention still computes the full pairwise comparison. SSA instead
                selects, per query, which positions are worth attending to, based on content rather
                than position, and computes exact attention over those positions. Both the
                selection and the attention itself scale linearly with sequence length.
              </p>
              <p>
                The design is best understood by what it refuses to trade away. Fixed-pattern
                sparsity (sliding windows, strided masks) is cheap but decides where to look before
                knowing what for. State-space and recurrent models compress history into a
                fixed-capacity state, which is linear by construction but weak at recovering a
                specific fact from arbitrarily far back. Hybrid architectures keep dense layers
                for retrieval and remain bound by their quadratic cost. DeepSeek Sparse Attention
                moved the cost into a lightning indexer, but that indexer is itself quadratic.
              </p>
              <p>
                SSA is natively trainable: sparsity is part of training, not grafted onto a dense
                model afterward. Subquadratic reports that at 4M tokens, SSA needs 575x fewer
                FLOPs per attention layer during prefill than dense grouped-query attention, with
                the gap widening from 23x at 128K. These are vendor figures, but the scaling
                argument, linear versus quadratic, is architectural, not a tuning result.
              </p>
            </div>
          </div>
        </section>

        <section className="border-b border-outline-variant bg-surface-container-low">
          <div className="mx-auto max-w-3xl px-6 py-16 md:py-20">
            <SectionLabel n="03" label="The Model" />
            <h2 className="display text-[clamp(1.6rem,3vw,2.25rem)] mb-6">
              SubQ Savant 1.4, as documented
            </h2>
            <div className="border border-outline-variant bg-surface">
              <table className="w-full text-left font-mono text-[12px]">
                <tbody className="divide-y divide-ink/10">
                  {SPECS.map(([k, v]) => (
                    <tr key={k}>
                      <td className="px-5 py-3 uppercase tracking-[0.1em] text-on-surface-variant w-44">{k}</td>
                      <td className="px-5 py-3 text-on-surface-variant">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 text-[15px] leading-relaxed text-on-surface-variant">
              One operational detail worth flagging for engineers: reasoning cannot be disabled.
              The model defaults to high effort, accepts low, high, or max, and rejects a
              request to turn reasoning off. Temperature must be omitted or set to 1. Reasoning
              tokens bill as output. These constraints shape prompt and budget design more than
              raw context size does.
            </p>
          </div>
        </section>

        <section className="border-b border-outline-variant">
          <div className="mx-auto max-w-3xl px-6 py-16 md:py-20">
            <SectionLabel n="04" label="The Evidence" />
            <h2 className="display text-[clamp(1.6rem,3vw,2.25rem)] mb-6">
              Numbers, with attribution
            </h2>
            <div className="border border-outline-variant">
              <table className="w-full text-left font-mono text-[12px]">
                <thead>
                  <tr className="bg-surface-container-low text-on-surface-variant uppercase tracking-[0.1em]">
                    <th className="px-5 py-3 font-medium">Evaluation</th>
                    <th className="px-5 py-3 font-medium">Capability</th>
                    <th className="px-5 py-3 font-medium">Savant</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/10">
                  {BENCHMARKS.map(([e, c, s]) => (
                    <tr key={e}>
                      <td className="px-5 py-3 text-on-surface-variant">{e}</td>
                      <td className="px-5 py-3 text-on-surface-variant">{c}</td>
                      <td className="px-5 py-3 text-on-surface">{s}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-on-surface-variant">
              <p>
                Latency and throughput, also vendor-reported: median time to first token of
                10.28s at 1M tokens and 45.00s at 4M, with roughly 386 output tokens per second
                in their comparison chart. For contrast, a dense model of comparable class would
                not process 4M tokens in a single request at all.
              </p>
              <p>
                Cost is the quieter argument: $0.10 per million input tokens, $0.50 per million
                output tokens, $0.01 per million cached input tokens. Subquadratic positions
                Savant as Sonnet-class capability at Haiku-class economics, cheaper still as
                context grows. The pricing is meaningful on its own; the benchmark claims are
                the part that still needs independent replication.
              </p>
            </div>
          </div>
        </section>

        <section className="border-b border-outline-variant">
          <div className="mx-auto max-w-3xl px-6 py-16 md:py-20">
            <SectionLabel n="05" label="Post-Training" />
            <h2 className="display text-[clamp(1.6rem,3vw,2.25rem)] mb-6">
              Three methods worth studying
            </h2>
            <div className="space-y-5 text-[15px] leading-relaxed text-on-surface-variant">
              <p>
                Efficient attention does not guarantee effective reasoning at length, and
                Subquadratic&apos;s post-training notes are the more transferable part of the
                release. First, graph-based synthetic data generators produce long documents with
                programmatically verifiable answers, so aggregation and multi-hop tracing are
                trained at the same scale used at inference, rather than hoped for from short-context
                generalization.
              </p>
              <p>
                Second, token-level preference optimization targets the exact point where
                reasoning cycles, not decoding in general. Subquadratic&apos;s finding was that
                loops emerge when the model faces ambiguous or insufficient evidence and fails
                to commit or abstain. Reducing loops then increased premature answers, which
                leads to the third method.
              </p>
              <p>
                Third, competence-anchored calibration estimates the model&apos;s own competence by
                sampling responses repeatedly, then supervises its decision to answer
                accordingly, with preference optimization and RL that penalize incorrect answers
                more heavily than appropriate abstentions. The pattern, diagnose the failure mode,
                fix it, then fix the fix&apos;s side effect, is ordinary good engineering.
              </p>
            </div>
          </div>
        </section>

        <section className="border-b border-outline-variant bg-surface-container-low">
          <div className="mx-auto max-w-3xl px-6 py-16 md:py-20">
            <SectionLabel n="06" label="A Functional-Context Exercise" />
            <h2 className="display text-[clamp(1.6rem,3vw,2.25rem)] mb-6">
              Reconciliation across conflicting documents
            </h2>
            <div className="space-y-5 text-[15px] leading-relaxed text-on-surface-variant">
              <p>
                To test functional context rather than nominal context, we ran a small exercise
                inside opencode on the free Savant variant: five internal documents (roughly
                120K tokens of hardware-planning notes) were loaded into one context with no
                chunking, retrieval, or eviction. The documents disagree with each other in
                several places, which is the interesting condition.
              </p>
              <p>
                The task: enumerate every distinct KV-cache-per-token figure given for one model
                across the corpus, attribute each to its source, and judge which is most
                plausible. The answer was produced from context first, then verified against
                ground truth with grep. Every claimed figure and attribution matched. The useful
                observation is structural: a retrieval pipeline would have surfaced one chunk,
                likely the most query-similar one, and hidden the contradiction. Keeping all
                versions in view is what made reconciliation possible.
              </p>
              <p className="text-on-surface-variant">
                This is an anecdote, not a benchmark. It is one task, on one corpus, checked by
                one method. Treat it as an illustration of the workload class, not as evidence of
                a score.
              </p>
            </div>
          </div>
        </section>

        <section className="border-b border-outline-variant">
          <div className="mx-auto max-w-3xl px-6 py-16 md:py-20">
            <SectionLabel n="07" label="Limits" />
            <h2 className="display text-[clamp(1.6rem,3vw,2.25rem)] mb-6">
              What remains unproven
            </h2>
            <div className="space-y-5 text-[15px] leading-relaxed text-on-surface-variant">
              <p>
                Parameter count, architecture internals, training data, and weights are not
                public. Every benchmark above is vendor-reported; no independent model card
                exists yet. The SSA explainer published in May 2026 quotes different speedup
                figures for an earlier model version, so numbers should be attributed to the
                specific release they describe rather than blended.
              </p>
              <p>
                The honest summary: the architectural argument (linear, content-dependent,
                exact retrieval) is sound and the economics are compelling, while the capability
                claims await third-party evaluation. For teams deciding whether to experiment,
                that is usually enough for a pilot and not enough for a dependency.
              </p>
            </div>
            <div className="mt-10 border border-outline-variant p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-on-surface-variant mb-3">
                Sources &amp; further reading
              </p>
              <ul className="space-y-2 font-mono text-[12px] text-on-surface-variant">
                <li>
                  Subquadratic, <span className="text-on-surface">&quot;Introducing SubQ Savant, an Ultra-Long Context Reasoning Model&quot;</span> (December 2, 2026), subq.ai
                </li>
                <li>
                  Subquadratic, <span className="text-on-surface">&quot;How SSA Makes Long Context Practical&quot;</span> (May 2026), subq.ai
                </li>
                <li>
                  SubQ API documentation, docs.subq.ai (models, pricing, defaults and restrictions)
                </li>
              </ul>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/perspectives" className="btn-ghost">
                Back to Notes
              </Link>
              <a href="mailto:hello@x-nch.com" className="btn-brand">
                Discuss this note <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
