import type { Metadata } from 'next'
import Link from 'next/link'
import SiteHeader from '@/components/site/SiteHeader'
import SiteFooter from '@/components/site/SiteFooter'

export const metadata: Metadata = {
  title: 'Architecture',
  description:
    'How the XNCH control plane separates inference from decision logic: policy evaluation, signed verdicts, GPU KV-cache tiering, and sandboxed execution.',
}

export default function ArchitecturePage() {
  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <SiteHeader />

      <main>
        <section className="w-full py-space-xl bg-surface">
          <div className="mx-auto max-w-[1400px] px-gutter">
            <div className="flex flex-col gap-12">
              <div className="flex items-center gap-space-sm font-eyebrow-mono text-eyebrow-mono uppercase text-secondary">
                <span>01</span>
                <span className="text-on-surface">Architecture Overview</span>
              </div>
              <h1 className="font-headline-lg text-headline-lg text-on-surface">
                Control Plane Architecture
              </h1>
              <p className="font-body-lg text-body-lg text-secondary max-w-2xl">
                The control plane is the decision-making layer of xnchSystems. It separates inference from decision logic, ensuring deterministic execution of AI workloads in production environments.
              </p>
            </div>
          </div>
        </section>

        <section className="w-full bg-surface-container-low py-space-xl">
          <div className="mx-auto max-w-[1400px] px-gutter">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm mb-space-lg">
              <div>
                <div className="font-eyebrow-mono text-eyebrow-mono uppercase text-secondary">// SYSTEM ARCHITECTURE</div>
                <h2 className="font-headline-lg text-headline-lg text-on-surface">
                  System Topology
                </h2>
              </div>
              <div className="px-space-sm py-1 bg-surface-container font-code-inline text-code-inline text-secondary">
                COMPUTE: H100 / H200 FABRIC
              </div>
            </div>
            <div className="bg-surface p-space-lg">
              <div className="w-full overflow-x-auto">
                <svg className="w-full min-w-[900px] h-auto text-on-surface" fill="none" viewBox="0 0 1120 300" xmlns="http://www.w3.org/2000/svg">
                  <rect fill="#f0eee8" width="1120" height="300" />
                  <rect fill="#e5e2dc" height="96" width="230" x="20" y="102" />
                  <text fill="#1c1c18" fontFamily="JetBrains Mono" fontSize="11" fontWeight="600" x="32" y="126">01 // INGEST GATEWAY</text>
                  <text fill="#59413c" fontFamily="Geist" fontSize="12" x="32" y="150">Envoy · mTLS · rate limiting</text>
                  <text fill="#8d716b" fontFamily="JetBrains Mono" fontSize="10" x="32" y="172">REQUEST INGRESS</text>
                  <line stroke="#8d716b" strokeWidth="1.5" x1="250" x2="290" y1="150" y2="150" />
                  <polygon fill="#8d716b" points="290,146 298,150 290,154" />
                  <rect fill="#ebe8e2" height="96" width="250" x="300" y="102" />
                  <rect fill="#ab2e16" height="26" width="250" x="300" y="102" />
                  <text fill="#ffffff" fontFamily="JetBrains Mono" fontSize="11" fontWeight="600" x="312" y="120">02 // SUPERVISOR ENGINE</text>
                  <text fill="#1c1c18" fontFamily="Geist" fontSize="12" x="312" y="150">XNCH control plane · policy eval</text>
                  <text fill="#8d716b" fontFamily="JetBrains Mono" fontSize="10" x="312" y="172">SIGNED VERDICTS</text>
                  <line stroke="#8d716b" strokeWidth="1.5" x1="550" x2="590" y1="150" y2="150" />
                  <polygon fill="#8d716b" points="590,146 598,150 590,154" />
                  <rect fill="#e5e2dc" height="96" width="240" x="600" y="102" />
                  <text fill="#1c1c18" fontFamily="JetBrains Mono" fontSize="11" fontWeight="600" x="612" y="126">03 // GPU KV-CACHE TIER</text>
                  <text fill="#59413c" fontFamily="Geist" fontSize="12" x="612" y="150">H100 / H200 · vLLM fabric</text>
                  <text fill="#8d716b" fontFamily="JetBrains Mono" fontSize="10" x="612" y="172">PAGED ATTENTION</text>
                  <line stroke="#8d716b" strokeWidth="1.5" x1="840" x2="880" y1="150" y2="150" />
                  <polygon fill="#8d716b" points="880,146 888,150 880,154" />
                  <rect fill="#e5e2dc" height="96" width="210" x="890" y="102" />
                  <text fill="#1c1c18" fontFamily="JetBrains Mono" fontSize="11" fontWeight="600" x="902" y="126">04 // EXECUTOR</text>
                  <text fill="#59413c" fontFamily="Geist" fontSize="12" x="902" y="150">Sandboxed tool runner</text>
                  <text fill="#8d716b" fontFamily="JetBrains Mono" fontSize="10" x="902" y="172">SIDE-EFFECT BOUNDARY</text>
                </svg>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
