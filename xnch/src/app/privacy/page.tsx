import Link from 'next/link'
import SiteHeader from '@/components/site/SiteHeader'
import SiteFooter from '@/components/site/SiteFooter'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />

      <main>
        <section className="border-b border-ink/10">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow mb-8">Privacy Policy</p>
                <h1 className="display text-[clamp(2.75rem,7vw,5.5rem)]">
                  Privacy Is Foundational
                </h1>
                <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-ink/70">
                  At XNCH, privacy isn't an afterthought — it's foundational to how we build
                  intelligent systems.
                </p>
              </div>
              <div className="self-start">
                <p className="max-w-md text-[15px] leading-relaxed text-ink/70">
                  Our systems are designed with privacy-by-default. We don't collect personal
                  data for training, we don't profile users, and we don't build surveillance
                  capabilities into our products.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-ink/10 bg-paper-alt">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow mb-6">Data We Don't Collect</p>
                <h2 className="display text-[clamp(2rem,4vw,3rem)]">
                  Privacy by Default
                </h2>
                <p className="max-w-md text-[15px] leading-relaxed text-ink/70">
                  Our systems are designed with privacy-by-default. We don't collect personal
                  data for training, we don't profile users, and we don't build surveillance
                  capabilities into our products.
                </p>
              </div>
              <div className="space-y-6">
                <div className="border border-ink/12 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 mb-2">No personal data for training</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink/40">Nexi learns principles and patterns, not personal behaviors.</p>
                </div>
                <div className="border border-ink/12 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 mb-2">User control</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink/40">When you interact with our systems, your data remains under your control.</p>
                </div>
                <div className="border border-ink/12 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 mb-2">No surveillance</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink/40">No surveillance capabilities built into our products.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-ink/10">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow mb-6">Contact</p>
                <h2 className="display text-[clamp(2rem,4vw,3rem)]">
                  Questions?
                </h2>
                <p className="max-w-md text-[15px] leading-relaxed text-ink/70">
                  Questions about privacy at XNCH? We're transparent about our practices and
                  happy to discuss.
                </p>
              </div>
              <div className="border border-ink/12 p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 mb-2">Email</p>
                <a href="mailto:privacy@xnch.ai" className="font-mono text-[13px] text-brand hover:underline">
                  privacy@xnch.ai
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}