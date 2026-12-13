import Link from 'next/link'
import SiteHeader from '@/components/site/SiteHeader'
import SiteFooter from '@/components/site/SiteFooter'

export default function AIWithoutIllusionsPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />

      <main>
        <section className="border-b border-ink/10">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow mb-8">AI Without Illusions</p>
                <h1 className="display text-[clamp(2.75rem,7vw,5.5rem)]">
                  AI Without Illusions
                </h1>
                <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-ink/70">
                  A small-group strategy session for leaders who need to navigate artificial
                  intelligence with clarity, not hype.
                </p>
              </div>
              <div className="self-start">
                <p className="max-w-md text-[15px] leading-relaxed text-ink/70">
                  Three hours, maximum eight participants. No recordings. A strategic framework,
                  not a checklist.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-ink/10 bg-paper-alt">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow mb-6">What This Is</p>
                <h2 className="display text-[clamp(2rem,4vw,3rem)]">
                  Not a Webinar
                </h2>
                <p className="max-w-md text-[15px] leading-relaxed text-ink/70">
                  Not an online course. A carefully facilitated strategy session for maximum
                  eight participants, designed to cut through the noise and develop a grounded
                  approach to artificial intelligence.
                </p>
              </div>
              <div className="space-y-6">
                {[
                  ['The intelligence timeline', 'Understanding where we are, what comes next, and how to position your organization for different scenarios.'],
                  ['Behavioral alignment', 'Moving beyond capability questions to ask: How should intelligent systems behave?'],
                  ['Strategic patience', 'Identifying where to move quickly, where to wait, and how to build systems that remain valuable as AI evolves.'],
                  ['Human capability enhancement', 'Designing approaches that deepen human judgment rather than replace it.'],
                ].map(([title, desc]) => (
                  <div key={title} className="border border-ink/12 p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 mb-2">{title}</p>
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink/40">{desc}</p>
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
                <p className="eyebrow mb-6">Format</p>
                <h2 className="display text-[clamp(2rem,4vw,3rem)]">
                  Three Hours
                </h2>
                <p className="max-w-md text-[15px] leading-relaxed text-ink/70">
                  Focused, intensive discussion with maximum eight participants.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="border border-ink/12 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 mb-2">Duration</p>
                  <p className="mt-1 text-[13px] text-ink/70">3 hours</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink/40">Focused, intensive discussion</p>
                </div>
                <div className="border border-ink/12 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 mb-2">Participants</p>
                  <p className="mt-1 text-[13px] text-ink/70">Max 8</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink/40">Ensuring meaningful engagement</p>
                </div>
                <div className="border border-ink/12 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 mb-2">Format</p>
                  <p className="mt-1 text-[13px] text-ink/70">Live session</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink/40">No recordings — open conversation</p>
                </div>
                <div className="border border-ink/12 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 mb-2">Outcome</p>
                  <p className="mt-1 text-[13px] text-ink/70">Strategic framework</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink/40">A mental model, not a checklist</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-ink/10 bg-paper-alt2">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow mb-6">Investment</p>
                <h2 className="display text-[clamp(2rem,4vw,3rem)]">
                  $12,000
                </h2>
                <p className="max-w-md text-[15px] leading-relaxed text-ink/70">
                  Per participant. Includes the three-hour session, preparatory materials,
                  and post-session strategic summary.
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono text-[24px] text-ink text-mono mt-8">$12,000</p>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink/40 mt-2">per participant</p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-ink/10 bg-ink text-paper">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="text-center">
              <p className="eyebrow mb-6">Apply</p>
              <h2 className="display text-[clamp(2rem,4vw,3rem)]">
                Apply for the Next Session
              </h2>
              <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-paper/80">
                Spaces are limited to ensure quality of discussion. We carefully select participants
                to create a diverse, high-caliber group.
              </p>
              <div className="mt-10 flex flex-wrap gap-3 justify-center">
                <Link href="https://calendly.com/xnch/ai-without-illusions" target="_blank" rel="noopener noreferrer" className="btn-brand">
                  Schedule a conversation <span aria-hidden>→</span>
                </Link>
                <a href="mailto:sessions@xnch.ai" className="btn-ghost">
                  Email sessions@xnch.ai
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