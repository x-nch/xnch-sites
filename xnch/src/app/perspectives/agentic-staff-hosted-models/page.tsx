import { NoteShell, NoteSection } from '@/components/note/NotePage'

export default function Page() {
  return (
    <NoteShell
      eyebrow={'Notes / Agent Architecture'}
      title={'An Agentic Staff Without a GPU'}
      date={'December 12, 2026'}
      readTime={'~7 min read'}
      abstract={
        'A staff of agents is an organization, not a prompt: a primary role, specialists it can dispatch to, an operating manual, a workspace that persists, an approval boundary, and a schedule. This note walks the composition we run on the opencode CLI with hosted models - no GPU, no local inference server - and points to a companion setup doc that rebuilds it on a fresh machine.'
      }
    >
      <NoteSection n="01" label="Context" title="A staff is an organization, not a prompt">
        <p>
          Most discussions of personal agents start with the model. Ours starts with the org
          chart. A single assistant answering one question at a time is a chatbot. A staff is
          something else: a primary agent with a standing role, specialists it can hand work to,
          an operating manual of recurring workflows, a memory that survives the week, a boundary
          around anything that leaves the machine, and a schedule that runs parts of it while
          nobody is watching.
        </p>
        <p>
          None of that requires local weights. We run the chief-of-staff setup on the opencode
          CLI against hosted models - no GPU, no vLLM, no llama-server. The composition is the
          engineering: five kinds of text files that define who acts, what they know, what they
          remember, what they may do alone, and when they wake up.
        </p>
        <p>
          The companion setup doc, <span className="font-mono text-[13px] text-on-surface">agentic-orchestration-setup</span>,
          is the copy-pasteable version of this note: numbered steps for a fresh machine with
          only the CLI and a shell. What follows is the architecture and why each part exists.
        </p>
      </NoteSection>

      <NoteSection n="02" label="Agents" title="Frontmatter is the interface">
        <p>
          Agent definitions are markdown files in{' '}
          <code className="font-mono text-[13px] text-on-surface">~/.config/opencode/agent/</code>, one
          per role. YAML frontmatter carries the machine-readable contract; the body is the role
          prompt. <code className="font-mono text-[13px] text-on-surface">mode: primary</code> marks the
          agent you talk to. <code className="font-mono text-[13px] text-on-surface">mode: subagent</code>{' '}
          marks one that another agent dispatches through the task tool, addressed by{' '}
          <code className="font-mono text-[13px] text-on-surface">subagent_type</code>.
        </p>
        <p>
          The description is not documentation. It is the dispatch surface: when the primary
          decides who should handle a piece of work, it reads those one-liners.
        </p>
        <div className="overflow-x-auto border border-outline-variant bg-surface-container-low p-5 font-mono text-[12px] leading-relaxed text-on-surface-variant">
          <pre>{`---
description: Chief of staff for xnch - triage, priorities, projects, drafts, dispatch, follow-ups
mode: primary
---`}</pre>
        </div>
        <p>A specialist has the same shape, with a narrower description and a subagent mode:</p>
        <div className="overflow-x-auto border border-outline-variant bg-surface-container-low p-5 font-mono text-[12px] leading-relaxed text-on-surface-variant">
          <pre>{`---
description: Real-estate analyst - property due diligence, valuation, cost math, and Bengaluru-specific checks
mode: subagent
---`}</pre>
        </div>
        <p>
          The body of each file is prose: workspace paths, reading order, hard rules. It is prose
          because judgment is prose. A permission block can restrict which directories a
          subagent may touch, but the rules that matter - what to read first, when to stop, what
          never to send - are sentences the model follows.
        </p>
      </NoteSection>

      <NoteSection n="03" label="Skill" title="The operating manual loads on demand">
        <p>
          A skill is instructions kept outside the prompt until the task matches. Each one is a{' '}
          <code className="font-mono text-[13px] text-on-surface">SKILL.md</code> with a name and a
          description in frontmatter; the description is what the agent matches against, and the
          body is loaded only when it fires. The header is always cheap to carry.
        </p>
        <div className="overflow-x-auto border border-outline-variant bg-surface-container-low p-5 font-mono text-[12px] leading-relaxed text-on-surface-variant">
          <pre>{`---
name: chief-of-staff
description: Operating workflows for the chief-of-staff agent - morning briefing, inbox triage,
  calendar review, task follow-up, evening and weekly review, project check-in, subagent
  dispatch, and the external-action approval protocol.
---`}</pre>
        </div>
        <p>
          The body holds the recurring workflows once: session start and end rituals, the morning
          briefing, inbox triage, calendar review, task follow-up, evening and weekly review, a
          project check-in, a dispatch table mapping work to subagents, the staffd dispatch
          procedure, and the approval protocol. Writing them in one file means every session -
          interactive or scheduled - follows the same procedure, and fixing a workflow fixes it
          everywhere.
        </p>
      </NoteSection>

      <NoteSection n="04" label="Workspace" title="State is a directory">
        <p>
          The workspace is the memory. Plain files, one job each, legible from the name:
        </p>
        <div className="overflow-x-auto border border-outline-variant bg-surface-container-low p-5 font-mono text-[12px] leading-relaxed text-on-surface-variant">
          <pre>{`~/.xnch/chief-of-staff/
  inbox.md          # raw capture, untriaged
  tasks.md          # Now / Next / Waiting / Someday
  commitments.md    # promises, follow-ups, waiting on others
  journal/          # one file per day: Done / Decided / Waiting
  briefings/        # generated morning and weekly summaries
  drafts/           # outbound artifacts awaiting approval
  state/config.json # owner, timezone, schedules, approval list
  bin/              # wrapper scripts for scheduled jobs`}</pre>
        </div>
        <p>
          The agent reads the queue files and the latest journal entry at session start, and
          appends a journal entry at session end. Configuration is the one place JSON earns its
          keep, because a program parses it:
        </p>
        <div className="overflow-x-auto border border-outline-variant bg-surface-container-low p-5 font-mono text-[12px] leading-relaxed text-on-surface-variant">
          <pre>{`{
  "owner": "xnch",
  "timezone": "Asia/Kolkata",
  "schedules": {
    "morning_briefing": "weekdays 07:30",
    "inbox_scan": "weekdays 12:30,17:30",
    "weekly_review": "Sun 18:00"
  },
  "approval_required_for": [
    "email_send", "calendar_create", "calendar_delete",
    "post", "message", "purchase", "delete_user_data"
  ]
}`}</pre>
        </div>
        <p>
          A database would be more capable and less inspectable. Files can be read, edited,
          diffed, and grepped by the person they serve, and a different model can pick them up
          cold. That is the property we optimize for.
        </p>
      </NoteSection>

      <NoteSection n="05" label="Boundary" title="Act locally, approve externally">
        <p>
          Reading, analyzing, drafting, workspace edits, local commands, and subagent dispatch
          are free. Anything that leaves the machine - sending email, creating calendar events,
          posting, messaging, purchases, deleting user data - requires an explicit yes for that
          exact action, every time. No batched approvals, and no reusing an approval for a
          different action.
        </p>
        <p>
          When approval is needed, the agent writes the exact artifact to{' '}
          <code className="font-mono text-[13px] text-on-surface">drafts/&lt;slug&gt;.md</code> first:
        </p>
        <div className="overflow-x-auto border border-outline-variant bg-surface-container-low p-5 font-mono text-[12px] leading-relaxed text-on-surface-variant">
          <pre>{`# Email: follow up with the landlord
Status: pending approval
Target: owner@example.com
---
<the exact message to be sent>`}</pre>
        </div>
        <p>
          The draft is the unit of approval. You see what will be sent before anything is sent,
          and the status line records what happened after: sent, rejected, or still pending. A
          headless run has no approval channel, so it may only read, summarize, and queue drafts
          for the morning.
        </p>
      </NoteSection>

      <NoteSection n="06" label="Schedule" title="launchd runs the headless shift">
        <p>
          On macOS the scheduler is launchd. Each job is a plist in{' '}
          <code className="font-mono text-[13px] text-on-surface">~/Library/LaunchAgents</code> that runs
          a small shell wrapper on a calendar interval:
        </p>
        <div className="overflow-x-auto border border-outline-variant bg-surface-container-low p-5 font-mono text-[12px] leading-relaxed text-on-surface-variant">
          <pre>{`<key>Label</key><string>com.example.chief-of-staff.morning</string>
<key>ProgramArguments</key>
<array>
  <string>/bin/zsh</string>
  <string>/Users/YOU/.xnch/chief-of-staff/bin/briefing.sh</string>
</array>
<key>StartCalendarInterval</key>
<array>
  <dict><key>Weekday</key><integer>1</integer>
        <key>Hour</key><integer>7</integer><key>Minute</key><integer>30</integer></dict>
  <!-- repeat for Weekday 2..5 -->
</array>`}</pre>
        </div>
        <p>
          The wrapper is where the model choice lives, so changing models never means editing
          the plist:
        </p>
        <div className="overflow-x-auto border border-outline-variant bg-surface-container-low p-5 font-mono text-[12px] leading-relaxed text-on-surface-variant">
          <pre>{`#!/bin/zsh
opencode run --agent chief-of-staff \\
  "Run the morning briefing. Headless mode: no external actions."`}</pre>
        </div>
        <div className="overflow-x-auto border border-outline-variant bg-surface-container-low p-5 font-mono text-[12px] leading-relaxed text-on-surface-variant">
          <pre>{`launchctl bootstrap gui/$(id -u) \\
  ~/Library/LaunchAgents/com.example.chief-of-staff.morning.plist
launchctl bootout gui/$(id -u)/com.example.chief-of-staff.morning`}</pre>
        </div>
        <p>
          Two practical notes from running this: launchd has a minimal{' '}
          <code className="font-mono text-[13px] text-on-surface">PATH</code>, so the wrapper should use
          the absolute path to the binary; and the headless rule applies to every scheduled job -
          it gets no approval channel, so it reads, summarizes, and queues, nothing external.
        </p>
      </NoteSection>

      <NoteSection n="07" label="Models" title="No local weights required">
        <p>
          The CLI is the runtime. The installed version lists what it can reach, and the model is
          chosen per run, not baked into the agent:
        </p>
        <div className="overflow-x-auto border border-outline-variant bg-surface-container-low p-5 font-mono text-[12px] leading-relaxed text-on-surface-variant">
          <pre>{`opencode --version            # 1.18.35 at the time of writing
opencode models               # every provider/model the install can reach
opencode --agent chief-of-staff
opencode run -m opencode/<model> --agent chief-of-staff "good morning"
opencode run --agent chief-of-staff -f inbox.md "triage this"`}</pre>
        </div>
        <p>
          Free hosted models exist under the <code className="font-mono text-[13px] text-on-surface">opencode/</code>{' '}
          provider. Their IDs change over time - on December 12, 2026 the list included{' '}
          <code className="font-mono text-[13px] text-on-surface">opencode/nemotron-3.5-lightning-free</code>{' '}
          and <code className="font-mono text-[13px] text-on-surface">opencode/deepseek-v4.1-flash-free</code> -
          so always run <code className="font-mono text-[13px] text-on-surface">opencode models</code> and
          pick a current one rather than hardcoding a name. Paid providers are one command away:{' '}
          <code className="font-mono text-[13px] text-on-surface">opencode auth login</code>, then{' '}
          <code className="font-mono text-[13px] text-on-surface">-m provider/model</code>.
        </p>
        <p>
          The same agent files work with any model that can follow instructions and call tools,
          which is the point: the orchestration outlives the model.
        </p>
      </NoteSection>

      <NoteSection n="08" label="Optional" title="staffd, if you want a supervisor">
        <p>
          The basic staff is the CLI plus launchd. If you want a long-running supervisor, staffd
          is a local HTTP service on{' '}
          <code className="font-mono text-[13px] text-on-surface">http://127.0.0.1:4700</code> with two
          endpoints: <code className="font-mono text-[13px] text-on-surface">POST /run</code> with{' '}
          <code className="font-mono text-[13px] text-on-surface">{'{thread_id, message}'}</code> and{' '}
          <code className="font-mono text-[13px] text-on-surface">POST /resume</code> with{' '}
          <code className="font-mono text-[13px] text-on-surface">{'{thread_id, decision}'}</code>. A run
          that hits an approval returns an interrupt with the draft; the resume carries the yes.
        </p>
        <p>
          It is an upgrade, not a requirement. Everything above - roles, skill, memory, boundary,
          schedule - works without a daemon.
        </p>
      </NoteSection>

      <NoteSection n="09" label="Limits" title="What remains unproven">
        <p>
          This is a working system, not a measured one. We have not run a controlled comparison
          of a staff-of-agents setup against a single-agent baseline, and we would be skeptical
          of one that claimed to settle it. The costs are real: every session pays tokens to read
          state; free hosted models vary in quality and availability; launchd is macOS-only; and
          the approval protocol is policy enforced by prompts and file conventions, not a
          sandbox.
        </p>
        <p>
          What holds by construction is narrower: memory is inspectable, roles are diffable,
          external actions are gated by an explicit yes, and the model can be replaced without
          rewriting the staff. Those properties come from the composition, not from a benchmark -
          and they are the reason the setup doc can be followed by a stranger on a fresh machine.
        </p>
        <div className="border border-outline-variant p-6">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-on-surface-variant">
            Sources &amp; further reading
          </p>
          <ul className="space-y-2 font-mono text-[12px] text-on-surface-variant">
            <li>opencode CLI 1.18.35 - <span className="text-on-surface">opencode --help</span>, <span className="text-on-surface">opencode models</span> (observed 2026-12-12)</li>
            <li>XNCH chief-of-staff workspace and agent configs, <span className="text-on-surface">~/.xnch/chief-of-staff/</span></li>
            <li>Apple, <span className="text-on-surface">launchd.plist(5)</span> man page</li>
          </ul>
        </div>
      </NoteSection>
    </NoteShell>
  )
}
