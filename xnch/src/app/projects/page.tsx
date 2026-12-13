import Link from 'next/link'
import SiteHeader from '@/components/site/SiteHeader'
import SiteFooter from '@/components/site/SiteFooter'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Public XNCH projects: the xnchSystems platform, MCP servers, TermKit, Covert Copilot, and contributions to open developer tooling.',
}

const PROJECTS = [
  {
    title: 'xnchSystems',
    label: 'Platform',
    desc: 'Two-node AI orchestration platform: control plane (xnch:8001), decision engine (nexi:8000), MCP bridge, training pipeline (xnch-train). Bare-metal, no-k3s, no cloud dependency for inference.',
    stack: ['FastAPI', 'Python', 'systemd', 'Docker Compose', 'vLLM', 'LiteLLM', 'Langfuse', 'PostgreSQL + pgvector'],
    link: 'https://github.com/x-nch/xnchSystems',
  },
  {
    title: 'Covert Copilot / Parakeet Replica',
    label: 'AI Tool',
    desc: 'AI interview copilot: microphone → WebRTC VAD → speaker ID → local STT → FastAPI server (RAG + ChromaDB + vLLM/Ollama) → Tauri stealth overlay invisible to screen sharing. Zero external API calls.',
    stack: ['Python', 'FastAPI', 'Tauri', 'Svelte', 'mlx-whisper', 'SpeechBrain', 'ChromaDB'],
    link: 'https://github.com/x-nch/covert-copilot',
  },
  {
    title: 'TermKit',
    label: 'Dotfiles Manager',
    desc: 'Cross-platform terminal kit for dotfile management: modular CLI (install/uninstall/validate/backup/restore/audit), 6 modules (git, shell, starship, tmux, vim, wezterm), 3 profiles (developer/minimal/server), hash-verified remote script execution.',
    stack: ['Bash', 'Shell scripts', 'WezTerm', 'Starship', 'tmux', 'Vim'],
    link: 'https://github.com/x-nch/termkit',
  },
  {
    title: 'Reactive Resume',
    label: 'Self-hosted Tool',
    desc: 'Self-hosted resume builder with Docker Compose. Personal CV hosting and rendering.',
    stack: ['Docker', 'Docker Compose'],
    link: 'https://github.com/x-nch/reactive-resume',
  },
  {
    title: 'MCP Servers',
    label: 'Infrastructure',
    desc: 'Native MCP servers: xnch_mcp (xnch_* tools, crg_/am_/doc_ passthroughs), superpowers-mcp, spotify-mcp-server, document_reader_server (MarkItDown conversion).',
    stack: ['Python', 'TypeScript', 'MCP Protocol'],
    link: 'https://github.com/x-nch/xnchSystems/tree/main/xnch_mcp',
  },
  {
    title: 'Open-CoWork',
    label: 'Contribution',
    desc: 'Electron AI coding assistant (Claude Code / Cursor alternative). React 18 + TypeScript + Tailwind + Prisma + SQLite + Vercel AI SDK. Contributor.',
    stack: ['React', 'TypeScript', 'Tailwind', 'Prisma', 'Vercel AI SDK'],
    link: 'https://github.com/Autonoma-Labs/Open-CoWork',
  },
]

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />

      <main>
        <section className="border-b border-ink/10">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow mb-8">Selected Projects</p>
                <h1 className="display text-[clamp(2.75rem,7vw,5.5rem)]">
                  Public work
                </h1>
                <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-ink/70">
                  Public work only. JobHunt and internal tooling are not listed.
                </p>
              </div>
              <div className="self-start">
                <p className="max-w-md text-[15px] leading-relaxed text-ink/70">
                  Six public projects spanning AI infrastructure, terminal tooling, and developer
                  experience — all open source under the xnchSystems umbrella.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-ink/10">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            <div className="mt-14 grid gap-px sm:grid-cols-2 lg:grid-cols-3">
              {PROJECTS.map((p) => (
                <article key={p.title} className="panel p-5 transition-colors hover:border-brand/50">
                  <span className="grid h-8 w-8 place-items-center border border-ink/15 text-brand">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                  </span>
                  <h3 className="mt-4 text-[15px] font-normal">{p.title}</h3>
                  <p className="mt-2 flex-1 text-[13px] leading-relaxed text-ink/60">{p.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span key={s} className="text-[9px] uppercase tracking-[0.12em] text-ink/40 font-mono">
                        {s}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center text-[11px] uppercase tracking-[0.14em] text-ink/60 transition-colors hover:text-brand"
                  >
                    View source →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}