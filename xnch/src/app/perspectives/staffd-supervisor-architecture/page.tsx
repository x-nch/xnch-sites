import { NoteShell, NoteSection } from '@/components/note/NotePage'

const Mono = ({ children }: { children: React.ReactNode }) => (
  <span className="font-mono text-[13px] text-on-surface">{children}</span>
)

export default function Page() {
  return (
    <NoteShell
      eyebrow={'Notes / Agent Architecture'}
      title={'A Staff, Not a Chatbot: The staffd Supervisor'}
      date={'December 11, 2026'}
      readTime={'~6 min read'}
      abstract={
        'How staffd routes work across a supervisor and specialist staff behind a local HTTP service, with thread-scoped state, approval interrupts that never auto-resume, and YAML-defined permissions.'
      }
    >
      <NoteSection n="01" label="Context" title="One prompt is not a staff">
        <p>
          The default shape of an agent is a chatbot: one model, one prompt, one toolbelt, asked
          to plan, research, write, and administer a machine in the same voice. It works until it
          doesn&apos;t. The failure is rarely the model&apos;s intelligence; it is the union of
          responsibilities. A generalist carries every tool&apos;s permissions at once, and every
          instruction competes for the same context.
        </p>
        <p>
          A staff is a different decomposition. A supervisor plans and routes. Specialists have
          narrow missions, narrow tools, and narrow permissions. The researcher reads the web and
          the knowledge base. The drafter writes files into a bounded workspace. The ops member
          runs allow-listed local checks. None of them is asked to be everything, and none of them
          holds the others&apos; capabilities.
        </p>
        <p>
          staffd is the service that holds this arrangement together: a local HTTP service on this
          Mac, built on LangGraph, that the chat interface calls instead of orchestrating in the
          chat client itself. This note describes its shape, not its contents.
        </p>
      </NoteSection>

      <NoteSection n="02" label="Mechanism" title="A supervisor graph over specialist staff">
        <p>
          staffd runs as a FastAPI application under uvicorn, bound to{' '}
          <Mono>127.0.0.1:4700</Mono>. Nothing here is a chat loop. It is a small state machine
          with a typed state: messages, the next staff to run, a task, a result, and an optional
          pending approval.
        </p>
        <p>The graph is deliberately legible:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            a <Mono>supervisor</Mono> node reads the latest message and chooses one staff member,
            or <Mono>FINISH</Mono>;
          </li>
          <li>
            conditional edges route to <Mono>ops</Mono>, <Mono>researcher</Mono>, or{' '}
            <Mono>drafter</Mono>, or to the end of the run;
          </li>
          <li>every staff edge returns to the supervisor, which decides what happens next.</li>
        </ul>
        <p>
          The supervisor&apos;s contract is narrow on purpose. Its prompt asks for exactly one
          staff name or <Mono>FINISH</Mono>, and the router only accepts names on the roster.
          Anything else ends the run rather than guessing. Routing is one model call per hop, not a
          hidden plan.
        </p>
        <p>
          The roster is data, not code. Each entry in <Mono>staff.yaml</Mono> is a mission and a
          model role: the supervisor plans and routes; ops inspects services and reports system
          state; the researcher searches the web and the local knowledge base and cites sources;
          the drafter writes artifacts into a drafts area for approval. Each staff member runs a
          small tool loop capped at two rounds: the model either answers in prose or emits one JSON
          tool call, the arguments are validated, the tool runs, and the observation returns to
          the model. Tools are attached per staff. A generalist would hold the union; here each
          holds its slice.
        </p>
      </NoteSection>

      <NoteSection n="03" label="Interface" title="/run, /resume, and threads that outlive the process">
        <p>
          The service exposes three endpoints: <Mono>/health</Mono>, <Mono>/run</Mono>, and{' '}
          <Mono>/resume</Mono>. The request shape is intentionally plain:
        </p>
        <pre className="overflow-x-auto border border-outline-variant bg-surface-container-low p-5 font-mono text-[12px] leading-relaxed text-on-surface-variant">
{`POST /run     { "thread_id": "...", "message": "..." }
POST /resume  { "thread_id": "...", "decision": "yes" }

200 { "thread_id": "...", "result": "...", "interrupt": { ... } }`}
        </pre>
        <p>
          Every invocation runs the graph with a <Mono>thread_id</Mono> in its configurable
          config. The checkpointer is SQLite, one database in the workspace, and it persists the
          full state of each thread: message history, graph position, pending approval. The thread
          is the unit of durable work. A long task can span many requests, and a service restart
          resumes from the last checkpoint rather than losing the run. The HTTP service is
          stateless; the thread is not.
        </p>
        <p>
          Responses are shaped around that: the thread id always comes back, the result when there
          is one, and the interrupt payload when the run stopped for a decision.
        </p>
      </NoteSection>

      <NoteSection n="04" label="Approval" title="The interrupt is a contract, not a suggestion">
        <p>
          External actions do not execute inside a staff member. They enter an approval node,
          which writes the proposed action to a markdown draft in the workspace with a header
          naming the action, a line reading <Mono>Status: pending approval</Mono>, the target, and
          the body. Then it calls LangGraph&apos;s <Mono>interrupt()</Mono> with the draft path and
          the action name.
        </p>
        <p>
          The run stops there. The HTTP response carries the interrupt payload, and the thread
          stays parked at that node. It moves only when <Mono>/resume</Mono> arrives with an
          explicit <Mono>yes</Mono>, <Mono>y</Mono>, or <Mono>approve</Mono>. That marks the draft
          approved with a timestamp and continues the graph. Anything else marks it rejected.
        </p>
        <p>
          Three properties matter more than the mechanism. There is no timeout that approves.
          There is no path that sends without a human decision. And a pending draft is never
          discarded: it stays queued until someone decides. Draft slugs are sanitized before the
          interrupt is reached, so a proposal cannot escape its write root even in the pending
          state.
        </p>
      </NoteSection>

      <NoteSection n="05" label="Configuration" title="YAML for the staff, the models, and the permissions">
        <p>
          Three files describe the service. <Mono>staff.yaml</Mono> sets the workspace, the bind
          address, and the roster with each mission and model role. <Mono>models.yaml</Mono> maps
          roles to providers, endpoints, and fallbacks, which is how the supervisor can run on a
          cloud model while the workers run on local models, with a local fallback when no cloud
          key is configured. <Mono>permissions.yaml</Mono> is the one that matters most:
        </p>
        <pre className="overflow-x-auto border border-outline-variant bg-surface-container-low p-5 font-mono text-[12px] leading-relaxed text-on-surface-variant">
{`roles:
  supervisor: { shell_allow: [], write_roots: [], external: [] }
  ops:        { shell_allow: [<read-only patterns>], write_roots: [] }
  researcher: { shell_allow: [], write_roots: [] }
  drafter:    { shell_allow: [], write_roots: [drafts, briefings] }`}
        </pre>
        <p>
          The important design choice is where these are enforced. Not in the prompt, in the
          tools. The shell tool rejects chaining and redirection metacharacters, matches the
          command against the role&apos;s allow-list patterns, and executes with{' '}
          <Mono>shell=False</Mono> after splitting the command, under a timeout. The workspace
          tool rejects unsafe slugs and resolves every target path, refusing anything outside the
          role&apos;s write roots. A model can be argued with; a tool cannot. The prompt describes
          the job, the permission layer defines what the job is able to do.
        </p>
      </NoteSection>

      <NoteSection n="06" label="Operations" title="Running under launchd, and degrading honestly">
        <p>
          staffd is a LaunchAgent (<Mono>com.xnch.staffd</Mono>) with <Mono>RunAtLoad</Mono> and{' '}
          <Mono>KeepAlive</Mono>, whose stdout and stderr go to log files in the workspace. The
          wrapper script ensures a tunnel to the model host when the local model stack is not
          directly reachable, sources the environment from the secrets file, and execs uvicorn
          against the application factory. A crash is restarted; a reboot brings the service
          back; a paused thread survives both.
        </p>
        <p>
          When the model host is down, the service does not pretend. Model calls retry with
          exponential backoff, then consult the role&apos;s fallback. If both fail, the API
          returns a structured <Mono>503</Mono> with a <Mono>model_unavailable</Mono> code instead
          of a partial answer, and the checkpointer leaves the thread consistent. Tool failures
          come back to the model as observations, not exceptions through the graph.
        </p>
      </NoteSection>

      <NoteSection n="07" label="Evidence" title="What the test suite pins down">
        <p>
          The tests are the closest thing to evidence in a system this young, and they target the
          properties that are easy to regress: the approval round-trip (interrupt, resume with
          yes, draft marked approved; resume with no, draft marked rejected; unsafe slug rejected
          before any interrupt), the permission matrix (chaining denied, read-only commands
          allowed, writes denied for ops), the API contract (thread id and result shape, the 503
          mapping, health), and graph routing against scripted fake models. The numbers in this
          note, ports, round caps, are read from the code rather than estimated.
        </p>
      </NoteSection>

      <NoteSection n="08" label="Limits" title="What remains unproven">
        <p>
          This is a first slice, not a finished system. The approval node is exercised in tests
          and in the graph design, but the phase-one staff perform no external actions, so the
          production path does not yet route ordinary work through it. The supervisor routes one
          staff per hop; parallel fan-out is a design intention, not a shipped behavior. The tool
          loop stops at two rounds, which bounds cost but also bounds what a staff member can
          chase down in one turn. Routing quality is a single model choice, and there is no
          benchmark for it.
        </p>
        <p>
          What we would claim is structural rather than empirical: specialization with per-role
          permissions, durable threads, and approval that cannot auto-resume are the right
          primitives for an agent with real reach. Whether this particular roster is the right
          one, and whether the supervisor routes well, is a question the coming weeks of use will
          answer. We will report it when there is something to report.
        </p>
      </NoteSection>

      <div className="border border-outline-variant p-6">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-on-surface-variant">
          Sources &amp; further reading
        </p>
        <ul className="space-y-2 font-mono text-[12px] text-on-surface-variant">
          <li>
            staffd source tree, <span className="text-on-surface">~/xnchSystems/staffd</span> (api, graph,
            supervisor, approvals, permissions, tools, tests)
          </li>
          <li>
            staffd configuration, <span className="text-on-surface">config/staff.yaml</span>,{' '}
            <span className="text-on-surface">config/models.yaml</span>,{' '}
            <span className="text-on-surface">config/permissions.yaml</span>
          </li>
          <li>
            <span className="text-on-surface">&quot;Staff Orchestration Service - Design&quot;</span>{' '}
            (internal design note, December 10, 2026)
          </li>
          <li>
            LaunchAgent <span className="text-on-surface">com.xnch.staffd.plist</span> and{' '}
            <span className="text-on-surface">bin/staffd.sh</span>
          </li>
        </ul>
      </div>
    </NoteShell>
  )
}
