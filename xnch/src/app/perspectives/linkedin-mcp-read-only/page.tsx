import { NoteShell, NoteSection } from '@/components/note/NotePage'

const tool = 'font-mono text-[13px] text-on-surface-variant'

const SURFACE: Array<[string, string, string]> = [
  ['Profile and network reads', 'get_person_profile, get_my_profile, search_people, get_sidebar_profiles', 'allowed'],
  ['Company reads', 'get_company_profile, get_company_posts, search_companies, get_company_employees', 'allowed'],
  ['Feed and posts', 'get_feed, search_posts', 'allowed'],
  ['Jobs', 'search_jobs, get_job_details, get_saved_jobs', 'allowed'],
  ['Message reads', 'get_inbox, get_conversation, search_conversations', 'allowed'],
  ['Session', 'close_session', 'allowed'],
  ['Send a message', 'send_message', 'never'],
  ['Send a connection request', 'connect_with_person', 'never'],
  ['Reply in a thread', 'reply_to_conversation', 'not whitelisted'],
  ['Job and application writes', 'submit_easy_apply, save_job, dismiss_job', 'not whitelisted'],
  ['Conversation management', 'archive_conversation', 'not whitelisted'],
]

export default function Page() {
  return (
    <NoteShell
      eyebrow={"Notes / Agent Security"}
      title={"Read-Only by Design: A Guardrail for the LinkedIn MCP"}
      date={"December 11, 2026"}
      readTime={"~5 min read"}
      abstract={"Why our LinkedIn MCP integration is deliberately limited to reads, and how a guardrail survives when the config schema cannot enforce it."}
    >
      <NoteSection n="01" label="Context" title="The agent acts as you">
        <p>
          We run the LinkedIn MCP server (stickerdaniel/linkedin-mcp-server) inside opencode
          agents. It does not use an official API. It drives a real browser session signed into
          your own LinkedIn account, which means LinkedIn cannot distinguish an action taken by
          the agent from one taken by the person whose session it carries. That collapse of
          identity is the entire security model in one sentence: every tool call is attributable
          to the account holder.
        </p>
        <p>
          The reads are the useful part. An agent can look at a profile before a meeting, check
          an inbox thread, research a company, or pull a job description. None of that changes
          state on LinkedIn. The moment we add a send, the failure mode changes character: a
          wrong read is a wrong answer, correctable in conversation; a wrong send is a message
          delivered to a stranger under your name, and it cannot be taken back.
        </p>
      </NoteSection>

      <NoteSection n="02" label="The Rule" title="What §8.2 actually says">
        <p>
          LinkedIn’s User Agreement is explicit. Section 8.2, the list of Don’ts, item 13
          prohibits using “bots or other unauthorized automated methods to access the Services,
          add or download contacts, send or redirect messages, create, comment on, like, share,
          or re-share posts, or otherwise drive inauthentic engagement.” The clauses map
          one-to-one onto the tool surface: “add or download contacts” covers connection
          requests, “send or redirect messages” covers direct messages and InMail, “create,
          comment on, like, share” covers engagement. Unauthorized automated access is the
          umbrella over all of it.
        </p>
        <p>
          The agreement also locates the risk. Section 2.2: “You are responsible for anything
          that happens through your account unless you close it or report misuse.” Section 3.4
          reserves LinkedIn’s right to restrict, suspend, or terminate an account that breaches
          the contract. The upstream project, meanwhile, is an independent open-source effort,
          explicitly not affiliated with LinkedIn. The vendor bears none of this. If an agent
          sends fifty messages through your session, the account that gets restricted is yours.
        </p>
        <p>
          That asymmetry is why the rule is worth writing down rather than assuming. Guardrails
          about tool quality tend to ask whether the tool works; this one is about who pays when
          it works too well.
        </p>
      </NoteSection>

      <NoteSection n="03" label="Enforcement" title="An instruction, not a capability block">
        <p>
          Here is the part we would rather state plainly than imply. As of this writing,
          opencode’s MCP server configuration schema has no field for filtering a server’s tool
          list (McpLocalConfig, additionalProperties false). Register the server and the agent
          sees everything it exposes. There is no readOnly flag to set.
        </p>
        <p>
          So the guardrail lives in the agent instructions. They name the two tools that must
          never be called, <code className={tool}>send_message</code> and{' '}
          <code className={tool}>connect_with_person</code>, and they whitelist the reads. This
          is a weaker enforcement model than a sandbox, and it should be described as what it
          is: an instruction is obeyed by a model that is paying attention, not guaranteed by
          construction. Where the harness does offer per-agent permission rules we use them as
          a second layer: some agents deny the two write tools by name, and at least one denies
          the whole server. But the primary rule is prose.
        </p>
        <p>
          The instructions also protect the session itself: never re-authenticate on the user’s
          behalf, and never move the session to a new address by setting a proxy without being
          asked, because a session arriving from a new IP triggers a checkpoint. Read-only does
          not mean risk-free.
        </p>
      </NoteSection>

      <NoteSection n="04" label="The Surface" title="What is allowed, and what is never">
        <p>
          The whitelist follows what an agent actually needs: profiles, companies, posts, jobs,
          and message reads, plus closing the shared browser session when done.
        </p>
        <div className="border border-outline-variant">
          <table className="w-full text-left font-mono text-[12px]">
            <thead>
              <tr className="bg-surface-container-low text-on-surface-variant uppercase tracking-[0.1em]">
                <th className="px-5 py-3 font-medium">Action class</th>
                <th className="px-5 py-3 font-medium">Tools</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {SURFACE.map(([action, tools, status]) => (
                <tr key={action}>
                  <td className="px-5 py-3 text-on-surface-variant">{action}</td>
                  <td className="px-5 py-3 text-on-surface-variant">{tools}</td>
                  <td className={`px-5 py-3 ${status === 'never' ? 'text-brand' : 'text-on-surface-variant'}`}>
                    {status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          The never-call list is deliberately short and absolute. Upstream’s README currently
          lists more than two dozen tools, including writes beyond messaging:{' '}
          <code className={tool}>reply_to_conversation</code>,{' '}
          <code className={tool}>submit_easy_apply</code>, <code className={tool}>save_job</code>,{' '}
          <code className={tool}>dismiss_job</code>,{' '}
          <code className={tool}>archive_conversation</code>. Our guardrail does not name all of
          them, because it does not need to. The allowed list is explicitly read-only, so
          anything that writes falls outside it by default. That framing is the part that
          survives version drift: a newly added write tool is not admitted because it appeared.
        </p>
      </NoteSection>

      <NoteSection n="05" label="The Principle" title="A capability is not a reason">
        <p>
          The wider principle is worth separating from LinkedIn. A tool surface is a design
          decision, not a default. MCP servers advertise everything they can do, and the path of
          least resistance is to wire all of it up because it is there. But the question is
          never “can the agent do this.” It is “should this action have an agent in the loop at
          all, and if so, which one.” Most actions that leave the machine and land on another
          person should have a human at the boundary.
        </p>
        <p>
          The practical alternative is drafting. The agent reads a profile, composes the message
          or the connection note, and hands it over; the human sends it by hand. The agent keeps
          the leverage, which is retrieval and composition, and the irreversible step stays with
          someone who can be held to §8.2’s standard. A draft is reviewable and editable. A send
          is an event.
        </p>
        <p>
          We take the same posture elsewhere: local work runs free, anything leaving the machine
          waits for an explicit yes. Read-only is that rule applied at the tool level instead of
          the action level.
        </p>
      </NoteSection>

      <NoteSection n="06" label="Limits" title="What remains unproven">
        <p>
          An instruction-level guardrail is not a security boundary. A sufficiently confused
          context or a prompt injection could still call a denied tool; we rely on the model,
          the prompt, and the per-agent deny rules where they exist. Nothing here is enforced at
          the MCP protocol layer.
        </p>
        <p>
          Reads are not clearly blessed either. Section 8.2 also prohibits scraping or copying
          the Services and bypassing access controls, so automated reads through a logged-in
          session sit in a gray zone. Read-only reduces the risk; it does not eliminate it. Rate
          limits, checkpoints, and session invalidation remain. This is our reading of the
          terms, not legal advice.
        </p>
        <p>
          And the tool list drifts. The whitelist should be reviewed against the upstream README
          on each upgrade, which is a maintenance cost, not a solved problem.
        </p>
      </NoteSection>

      <div className="border border-outline-variant p-6">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-on-surface-variant">
          Sources &amp; further reading
        </p>
        <ul className="space-y-2 font-mono text-[12px] text-on-surface-variant">
          <li>
            LinkedIn, <span className="text-on-surface">User Agreement</span> (effective November 3, 2025),
            sections 2.2, 3.4 and 8.2, linkedin.com/legal/user-agreement (accessed December 11, 2026)
          </li>
          <li>
            stickerdaniel, <span className="text-on-surface">linkedin-mcp-server</span>, README tool
            reference, GitHub (accessed December 11, 2026)
          </li>
          <li>
            XNCH internal agent guardrail notes and the opencode MCP configuration schema
          </li>
        </ul>
      </div>
    </NoteShell>
  )
}
