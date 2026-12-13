import Link from 'next/link'
import SiteHeader from '@/components/site/SiteHeader'
import SiteFooter from '@/components/site/SiteFooter'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Pavan Kalle builds XNCH Systems: governed agent runtimes and GPU inference infrastructure, from Bengaluru. Previously platform reliability at Rakuten PRE Group.',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />

      <main>
        <section className="border-b border-ink/10">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow mb-8">Pavan Kalle</p>
                <h1 className="display text-[clamp(2.75rem,7vw,5.5rem)]">
                  Platform &amp; AI Infrastructure Engineer
                </h1>
                <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-ink/70">
                  Building xnchSystems — a two-node AI orchestration platform with control
                  plane, decision engine, and MCP bridge on bare metal. Previously DevOps &
                  platform reliability at Rakuten PRE Group, managing Gateway, CDN &amp;
                  Security services at enterprise scale.
                </p>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Link href="/projects" className="btn-brand">
                    View projects <span aria-hidden>→</span>
                  </Link>
                  <Link href="/contact" className="btn-ghost">
                    Get in touch
                  </Link>
                </div>
              </div>
              <div className="self-start">
                <p className="max-w-md text-[15px] leading-relaxed text-ink/70">
                  Currently operating at the intersection of infrastructure and AI
                  reliability — configuration management, CI/CD pipelines, container
                  orchestration, and edge proxy layers across enterprise-scale services.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-ink/10 bg-paper-alt">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow mb-6">Skills</p>
                <h2 className="display text-[clamp(2rem,4vw,3rem)]">
                  Toolchain
                </h2>
              </div>
              <div className="space-y-6">
                {[
                  ['Configuration', 'Ansible playbooks through GitLab — idempotent roles, Ansible Vault for secrets, server config drift eliminated across dev/staging/prod.'],
                  ['CI/CD', 'GitLab CI/CD pipelines — automated builds, tests, deployments with monitoring integration and one-click rollback.'],
                  ['Containers', 'Docker images stored in Harbor, deployed on Kubernetes via Rakuten One Cloud (ROC). Resource limits, readiness/liveness probes, rolling updates.'],
                  ['Production Ops', 'RIAAS server health, availability, and security — monitoring, patching, troubleshooting to minimize downtime.'],
                  ['Linux/Unix', 'systemd, journald, top/htop, iostat, ss/netstat, DNS, TCP/IP, SSH — full stack troubleshooting.'],
                ].map(([title, desc]) => (
                  <div key={title} className="border border-ink/12 p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 mb-2">{title}</p>
                    <p className="text-[15px] leading-relaxed text-ink/70">{desc}</p>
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
                <p className="eyebrow mb-6">Experience</p>
                <h2 className="display text-[clamp(2rem,4vw,3rem)]">
                  Background
                </h2>
              </div>
              <div className="space-y-8">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50">Platform &amp; AI Infrastructure Engineer — xnchSystems</p>
                  <p className="text-xs font-medium tracking-wider text-accent mb-2">Self-employed · Ongoing</p>
                  <p className="text-[15px] leading-relaxed text-ink/70">
                    Two-node AI orchestration platform: control plane (xnch:8001), decision engine
                    (nexi:8000), MCP bridge, training pipeline (xnch-train). Bare-metal deployment,
                    no cloud dependency for inference.
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50">DevOps Engineer — Rakuten PRE Group</p>
                  <p className="text-xs font-medium tracking-wider text-accent mb-2">Contract via Randstad · Futako-Tamagawa, Tokyo</p>
                  <p className="text-[15px] leading-relaxed text-ink/70">
                    Gateway, CDN &amp; Security services at enterprise scale. RIAAS servers via Ansible
                    through GitLab. CAAS platform: Docker, Kubernetes, Harbor, ROC (Rakuten One Cloud).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-ink/10 bg-paper-alt2">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="text-center">
              <p className="eyebrow mb-8">Ready to work together?</p>
              <h2 className="display text-[clamp(2rem,4vw,3rem)]">
                Let&#39;s build
              </h2>
              <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-ink/70">
                Open to infrastructure and platform reliability conversations. xnchSystems work is
                public; other inquiries by email.
              </p>
              <Link href="/contact" className="mt-10 inline-flex items-center bg-ink text-paper px-8 py-4 text-sm font-mono uppercase tracking-[0.14em] hover:bg-ink/90 transition-colors">
                Contact me <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}