import type { Metadata } from 'next'
import Link from 'next/link'
import SiteHeader from '@/components/site/SiteHeader'
import SiteFooter from '@/components/site/SiteFooter'

export const metadata: Metadata = {
  title: 'Deterministic control planes for production AI',
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <SiteHeader />

      <main>
        {/* ================= HERO ================= */}
        <section className="mx-auto max-w-7xl px-page-margin py-section-xl">
          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-8">
              <div className="flex flex-wrap items-center gap-gutter-sm font-label text-label-mono-xs uppercase">
                <span className="text-on-surface-variant">00 — FOUNDATION DOCTRINE</span>
                <span className="text-outline">|</span>
                <span className="text-primary">RUNTIME CONSTRAINTS ENFORCED</span>
              </div>

              <h1 className="max-w-3xl text-balance font-display text-display-lg-mobile text-on-surface md:text-display-lg">
                Deterministic control planes for production AI.
              </h1>

              <p className="max-w-2xl text-pretty font-body text-body-lg text-on-surface-variant">
                XNCH Systems designs, deploys, and operates governed agent runtimes and GPU
                inference infrastructure for engineering teams — policy-gated execution,
                replayable audit trails, and clusters tuned for token density. Engagements start
                with a fixed-scope audit at ₹25,000.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center bg-primary px-gutter-lg py-3 font-label text-label-mono-sm uppercase tracking-widest text-on-primary transition-colors duration-state-change ease-state-change hover:bg-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                >
                  Book an architecture review
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center justify-center gap-gutter-sm border border-outline-variant bg-surface-container-low px-gutter-lg py-3 font-label text-label-mono-sm uppercase tracking-widest text-on-surface transition-colors duration-state-change ease-state-change hover:border-on-surface hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-on-surface"
                >
                  <span>Services &amp; pricing</span>
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>

            {/* System Profile Panel */}
            <aside className="flex flex-col gap-gutter-md border border-outline-variant bg-surface-container-low/95 p-gutter-lg lg:col-span-4">
              <header className="flex items-center justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-sm">
                <span className="font-label text-label-mono-xs uppercase text-on-surface-variant">
                  // SYSTEM PROFILE
                </span>
                <span className="font-label text-label-mono-xs uppercase text-primary">
                  ARCHITECTURE CONSTANTS
                </span>
              </header>

              <dl className="flex flex-col divide-y divide-outline-variant font-label text-label-mono-xs">
                <div className="flex items-center justify-between gap-gutter-md py-gutter-sm">
                  <dt className="uppercase text-on-surface-variant">Control Plane</dt>
                  <dd className="text-right uppercase text-on-surface">Policy-Gated Execution</dd>
                </div>
                <div className="flex items-center justify-between gap-gutter-md py-gutter-sm">
                  <dt className="uppercase text-on-surface-variant">Audit</dt>
                  <dd className="text-right uppercase text-on-surface">Append-Only Ledger</dd>
                </div>
                <div className="flex items-center justify-between gap-gutter-md py-gutter-sm">
                  <dt className="uppercase text-on-surface-variant">Inference Fabric</dt>
                  <dd className="text-right uppercase text-on-surface tabular-nums">
                    H100 / H200 Clusters
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-gutter-md py-gutter-sm">
                  <dt className="uppercase text-on-surface-variant">Orchestration</dt>
                  <dd className="text-right uppercase text-on-surface">Bare-Metal K8s</dd>
                </div>
              </dl>

              <div className="border border-outline-variant bg-surface-container p-gutter-md">
                <p className="font-label text-label-mono-xs leading-relaxed text-on-surface-variant">
                  &gt; assertion: no unconstrained cognitive loop shall execute side effects
                  without immutable log verification.
                </p>
              </div>
            </aside>
          </div>
        </section>

        {/* ================= STACK DECOMPOSITION ================= */}
        <section
          id="architecture"
          className="border-t border-outline-variant bg-surface-container-low/60 py-section-lg"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-gutter-xl px-page-margin">
            <div className="flex flex-col justify-between gap-gutter-md md:flex-row md:items-end">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-mono-xs uppercase text-on-surface-variant">
                  // STACK DECOMPOSITION
                </span>
                <h2 className="font-headline text-headline-lg text-on-surface">
                  Two Rigorous Engineering Disciplines
                </h2>
              </div>
              <span className="font-label text-label-mono-xs uppercase text-on-surface-variant">
                SELECT COMPONENT DOMAIN TO INSPECT SPECIFICATION
              </span>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-gutter-lg lg:grid-cols-2">
              {/* Layer 01 */}
              <article className="flex h-full flex-col justify-between gap-gutter-lg border border-outline-variant bg-surface p-gutter-xl">
                <div className="flex flex-col gap-gutter-lg">
                  <header className="flex items-center justify-between gap-gutter-sm">
                    <span className="inline-flex items-center bg-primary px-gutter-sm py-gutter-xs font-label text-label-mono-xs uppercase text-on-primary">
                      LAYER 01
                    </span>
                    <span className="font-label text-label-mono-xs uppercase text-on-surface-variant">
                      SPEC: RUNTIME_ENCLAVE
                    </span>
                  </header>

                  <div className="flex flex-col gap-gutter-sm">
                    <h3 className="font-headline text-headline-md text-on-surface">
                      The Deterministic Control Plane
                    </h3>
                    <p className="text-pretty font-body text-body-md text-on-surface-variant">
                      LLMs are probabilistic logic engines. Production demands invariant
                      guarantees. We build low-latency policy filters, state snapshot ledgers, and
                      deterministic fallback loops directly enclosing agent workers.
                    </p>
                  </div>

                  <ul className="flex flex-col gap-gutter-sm">
                    <li className="flex items-start gap-gutter-md border border-outline-variant/70 bg-surface-container-low p-gutter-md">
                      <span className="material-symbols-outlined mt-0.5 shrink-0 text-title-lg text-primary" aria-hidden="true">
                        verified_user
                      </span>
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-body text-body-sm font-medium text-on-surface">
                          Policy-Gated Execution
                        </span>
                        <span className="font-body text-body-sm text-on-surface-variant">
                          Sandboxed interceptors validate structured outputs before any internal
                          state is mutated.
                        </span>
                      </div>
                    </li>
                    <li className="flex items-start gap-gutter-md border border-outline-variant/70 bg-surface-container-low p-gutter-md">
                      <span className="material-symbols-outlined mt-0.5 shrink-0 text-title-lg text-primary" aria-hidden="true">
                        history_toggle_off
                      </span>
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-body text-body-sm font-medium text-on-surface">
                          Replay Ledger &amp; State Snapshots
                        </span>
                        <span className="font-body text-body-sm text-on-surface-variant">
                          Append-only audit traces for deterministic replay and time-travel
                          debugging.
                        </span>
                      </div>
                    </li>
                    <li className="flex items-start gap-gutter-md border border-outline-variant/70 bg-surface-container-low p-gutter-md">
                      <span className="material-symbols-outlined mt-0.5 shrink-0 text-title-lg text-primary" aria-hidden="true">
                        crisis_alert
                      </span>
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-body text-body-sm font-medium text-on-surface">
                          Fallback Vector Escalation
                        </span>
                        <span className="font-body text-body-sm text-on-surface-variant">
                          Multi-tier model degradation trees when latency or variance thresholds
                          are breached.
                        </span>
                      </div>
                    </li>
                  </ul>
                </div>

                <footer className="flex items-center justify-between gap-gutter-md border-t border-outline-variant pt-gutter-md">
                  <span className="font-label text-label-mono-xs uppercase text-on-surface-variant">
                    LAYER 01 // RUNTIME ENCLAVE
                  </span>
                  <Link
                    href="/architecture"
                    className="inline-flex items-center gap-gutter-xs font-label text-label-mono-xs uppercase text-primary hover:underline"
                  >
                    <span>Explore control plane architecture</span>
                    <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                      chevron_right
                    </span>
                  </Link>
                </footer>
              </article>

              {/* Layer 02 */}
              <article className="flex h-full flex-col justify-between gap-gutter-lg border border-outline-variant bg-surface p-gutter-xl">
                <div className="flex flex-col gap-gutter-lg">
                  <header className="flex items-center justify-between gap-gutter-sm">
                    <span className="inline-flex items-center bg-surface-dark px-gutter-sm py-gutter-xs font-label text-label-mono-xs uppercase text-on-surface-dark">
                      LAYER 02
                    </span>
                    <span className="font-label text-label-mono-xs uppercase text-on-surface-variant">
                      SPEC: COMPUTE_FABRIC
                    </span>
                  </header>

                  <div className="flex flex-col gap-gutter-sm">
                    <h3 className="font-headline text-headline-md text-on-surface">
                      The High-Throughput Substrate
                    </h3>
                    <p className="text-pretty font-body text-body-md text-on-surface-variant">
                      Managing bare-metal NVIDIA H100/H200 clusters without unnecessary Kubernetes
                      overhead. We tune InfiniBand fabrics, model parallelism, and Slurm/K8s
                      unified scheduling for maximum token density.
                    </p>
                  </div>

                  <ul className="flex flex-col gap-gutter-sm">
                    <li className="flex items-start gap-gutter-md border border-outline-variant/70 bg-surface-container-low p-gutter-md">
                      <span className="material-symbols-outlined mt-0.5 shrink-0 text-title-lg text-on-surface" aria-hidden="true">
                        memory
                      </span>
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-body text-body-sm font-medium text-on-surface">
                          Zero-Downtime Weight Swapping
                        </span>
                        <span className="font-body text-body-sm text-on-surface-variant">
                          CUDA memory buffer rotation and live LoRA adapter paging without process
                          restarts.
                        </span>
                      </div>
                    </li>
                    <li className="flex items-start gap-gutter-md border border-outline-variant/70 bg-surface-container-low p-gutter-md">
                      <span className="material-symbols-outlined mt-0.5 shrink-0 text-title-lg text-on-surface" aria-hidden="true">
                        schema
                      </span>
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-body text-body-sm font-medium text-on-surface">
                          Stripped-Down K8s Orchestration
                        </span>
                        <span className="font-body text-body-sm text-on-surface-variant">
                          Eliminating control plane churn by removing bloated service meshes in
                          favor of eBPF routing.
                        </span>
                      </div>
                    </li>
                    <li className="flex items-start gap-gutter-md border border-outline-variant/70 bg-surface-container-low p-gutter-md">
                      <span className="material-symbols-outlined mt-0.5 shrink-0 text-title-lg text-on-surface" aria-hidden="true">
                        bolt
                      </span>
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-body text-body-sm font-medium text-on-surface">
                          High-Density vLLM / TensorRT-LLM
                        </span>
                        <span className="font-body text-body-sm text-on-surface-variant">
                          Continuous batching, chunked prefill, and PagedAttention tailored to
                          workload topologies.
                        </span>
                      </div>
                    </li>
                  </ul>
                </div>

                <footer className="flex items-center justify-between gap-gutter-md border-t border-outline-variant pt-gutter-md">
                  <span className="font-label text-label-mono-xs uppercase text-on-surface-variant">
                    LAYER 02 // COMPUTE FABRIC
                  </span>
                  <Link
                    href="/architecture"
                    className="inline-flex items-center gap-gutter-xs font-label text-label-mono-xs uppercase text-on-surface hover:underline"
                  >
                    <span>Explore substrate runbooks</span>
                    <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                      chevron_right
                    </span>
                  </Link>
                </footer>
              </article>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
