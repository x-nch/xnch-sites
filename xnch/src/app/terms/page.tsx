import Link from 'next/link'
import SiteHeader from '@/components/site/SiteHeader'
import SiteFooter from '@/components/site/SiteFooter'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />

      <main>
        <section className="border-b border-ink/10">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow mb-8">Terms of Use</p>
                <h1 className="display text-[clamp(2.75rem,7vw,5.5rem)]">
                  Terms of Use
                </h1>
                <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-ink/70">
                  These terms govern your use of XNCH's services and communications. By
                  engaging with us, you agree to this approach of thoughtful, long-term thinking.
                </p>
              </div>
              <div className="self-start">
                <p className="max-w-md text-[15px] leading-relaxed text-ink/70">
                  We're committed to building responsible intelligence systems. This means
                  prioritizing safety, transparency, and human values over rapid growth or
                  capability scaling.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-ink/10 bg-paper-alt">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow mb-6">Our Commitment</p>
                <h2 className="display text-[clamp(2rem,4vw,3rem)]">
                  Responsible Intelligence
                </h2>
                <p className="max-w-md text-[15px] leading-relaxed text-ink/70">
                  We're committed to building responsible intelligence systems. This means
                  prioritizing safety, transparency, and human values over rapid growth or
                  capability scaling.
                </p>
              </div>
              <div className="space-y-6">
                <div className="border border-ink/12 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 mb-2">Safety first</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink/40">Prioritizing safety over capability scaling.</p>
                </div>
                <div className="border border-ink/12 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 mb-2">Transparency</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink/40">Open about our practices and happy to discuss them.</p>
                </div>
                <div className="border border-ink/12 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 mb-2">Human values</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink/40">Human values over rapid growth.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-ink/10">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow mb-6">Community Standards</p>
                <h2 className="display text-[clamp(2rem,4vw,3rem)]">
                  Constructive Dialogue
                </h2>
                <p className="max-w-md text-[15px] leading-relaxed text-ink/70">
                  Early Circle and our platforms are spaces for thoughtful dialogue. We expect
                  participants to engage constructively, respect diverse perspectives, and
                  contribute to the conversation about how intelligent systems should behave.
                </p>
              </div>
              <div className="border border-ink/12 p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 mb-2">Constructive dialogue</p>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink/40">Engage respectfully, respect diverse perspectives.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-ink/10 bg-paper-alt2">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow mb-6">Intellectual Property</p>
                <h2 className="display text-[clamp(2rem,4vw,3rem)]">
                  Open Dialogue
                </h2>
                <p className="max-w-md text-[15px] leading-relaxed text-ink/70">
                  Our research, perspectives, and technical approaches are shared to advance
                  the field. We believe open dialogue about AI alignment benefits everyone,
                  while protecting the core innovations that make our approach unique.
                </p>
              </div>
              <div className="border border-ink/12 p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 mb-2">Open dialogue</p>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink/40">Research, perspectives, and technical approaches shared to advance the field.</p>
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
                  Questions about these terms or our approach?
                </p>
              </div>
              <div className="border border-ink/12 p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 mb-2">Email</p>
                <a href="mailto:legal@xnch.ai" className="font-mono text-[13px] text-brand hover:underline">
                  legal@xnch.ai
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