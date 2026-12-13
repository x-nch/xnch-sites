import Link from 'next/link'
import { NoteShell, NoteSection } from '@/components/note/NotePage'

const BOUNDARY: Array<[string, string, string]> = [
  ['Reading, searching, analyzing', 'Local', 'Effects stay in memory and context.'],
  ['Drafting text, plans, diffs', 'Local', 'Nothing leaves until someone sends it.'],
  ['Editing the workspace', 'Local', 'Every change is a visible, revertible diff.'],
  ['Local commands, tests, builds', 'Local', 'Contained by the machine; inspectable after the fact.'],
  ['Dispatching subagents', 'Local', 'Their output is text returned to the parent.'],
  ['Sending email or messages', 'External', 'Addressed to other people; not recallable.'],
  ['Calendar events and invites', 'External', "Lands on someone else's time."],
  ['Posting to any platform', 'External', 'Public, indexed, hard to withdraw.'],
  ['Purchases and payments', 'External', 'Settles; money does not come back on request.'],
  ['Deleting user data', 'External', 'The evidence disappears with the mistake.'],
  ['Deploying or pushing shared state', 'External', 'Changes what everyone else sees.'],
]

export default function Page() {
  return (
    <NoteShell
      eyebrow={"Notes / Agent Design"}
      title={"Act Locally, Approve Externally"}
      date={"December 11, 2026"}
      readTime={"~6 min read"}
      abstract={"An agent that can only change files is easy to trust. An agent that can send, post, buy, and delete is a different kind of system. This note describes the rule we use to keep autonomy where it is cheap and approval where it is irreversible, and the draft-file protocol that makes each approval concrete."}
    >
      <NoteSection n="01" label="Context" title="The boundary is the machine, not the model">
        <p>
          Most discussions of agent trust happen at the level of the model: is it aligned, is it
          honest, does it follow instructions. Those questions matter, but they are not the ones
          that decide whether a working system is safe to leave running. The boundary that
          matters in practice is the machine.
        </p>
        <p>
          Inside the machine, mistakes are cheap. A bad edit is a diff. A bad command is a stack
          trace. A bad subagent is a wasted context window. Everything is inspectable,
          revertible, and contained. Outside the machine, actions are addressed to other people
          and to the world: email leaves an inbox and cannot be recalled, an invite lands on
          someone else&apos;s calendar, a purchase settles, a deleted file is gone. The cost
          function is discontinuous at the network boundary. We design around that
          discontinuity rather than around a general notion of trust.
        </p>
      </NoteSection>

      <NoteSection n="02" label="The Rule" title="Act locally, approve externally">
        <p>
          The rule is one sentence: local work runs free; anything that leaves the machine
          requires explicit approval of that exact action, every time. No session-wide &quot;trust
          this tool&quot; switch. No &quot;approve all remaining&quot;. No batched approvals.
        </p>
        <div className="border border-outline-variant">
          <table className="w-full text-left font-mono text-[12px]">
            <thead>
              <tr className="bg-surface-container-low uppercase tracking-[0.1em] text-on-surface-variant">
                <th className="px-5 py-3 font-medium">Action</th>
                <th className="px-5 py-3 font-medium">Class</th>
                <th className="px-5 py-3 font-medium">Reason</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {BOUNDARY.map(([a, c, r]) => (
                <tr key={a}>
                  <td className="px-5 py-3 text-on-surface-variant">{a}</td>
                  <td className="px-5 py-3 text-on-surface-variant">{c}</td>
                  <td className="px-5 py-3 text-on-surface-variant">{r}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          The classification is about effect, not about tool name. A calendar read is local; a
          calendar write is external. A search over the web is local, since it pulls information
          in; a post is external, since it pushes information out. When an action is ambiguous,
          we treat it as external. The default is local, and the exception is deliberate.
        </p>
        <p>
          This is least privilege applied to an entity that can be talked into things. The agent
          is given broad local capability because local capability is cheap to supervise after
          the fact. It is given narrow external capability because external capability must be
          supervised before the fact.
        </p>
      </NoteSection>

      <NoteSection n="03" label="Rationale" title="Why per-action approval beats a global trust setting">
        <p>
          A global trust setting is a decision made without the payload. &quot;Auto-approve
          email&quot; is chosen at configuration time, in the abstract, when no email exists yet.
          The risk lives at send time, in the specific recipient, the specific body, the specific
          attachment. Approving the category is not the same act as approving the instance, and
          only the instance has consequences.
        </p>
        <p>
          Four arguments carry most of the weight for us.
        </p>
        <p>
          <span className="text-on-surface">Irreversibility.</span> Local actions are undoable. External
          ones are not, or not reliably. Approval effort should scale with reversibility, which
          means almost all of it belongs on the external side.
        </p>
        <p>
          <span className="text-on-surface">Injected instructions.</span> Anything the agent reads can
          contain instructions, including documents, web pages, and email. A global auto-send
          setting converts one injected line into an outbound action. Per-action approval makes
          the injection visible as a strange draft, which is exactly where a human is still the
          best detector. OWASP names excessive agency among the core risks of LLM applications
          for this reason.
        </p>
        <p>
          <span className="text-on-surface">The confused deputy.</span> The agent holds credentials, and
          credentials cannot tell who is asking. If a document can persuade the agent, the
          document inherits the agent&apos;s authority. Approval inserts the human into the
          authorization decision at the moment the capability is used, which is the only point
          where intent can be checked against authority.
        </p>
        <p>
          <span className="text-on-surface">Auditability.</span> Each external action pairs an approval
          with an exact payload. After the fact, the question &quot;why did this go out&quot; has
          an answer that is a record, not a reconstruction from logs.
        </p>
        <p>
          The honest counterargument is approval fatigue. If every action needs a yes, the yes
          becomes reflexive and the gate becomes theater. Our answer is structural: keep local
          work free so approvals are rare, make each draft complete so review is cheap, and
          never ask for an approval the agent could have resolved locally. Drafting can be
          batched. Sending cannot.
        </p>
      </NoteSection>

      <NoteSection n="04" label="Mechanism" title="The draft-file approval flow">
        <p>
          Concretely, the agent never holds the external tool. For an external action it writes
          a draft file into a workspace directory with a status header and the full payload, and
          shows that draft in the conversation. The draft is the action.
        </p>
        <pre className="overflow-x-auto border border-outline-variant bg-surface-container-low p-4 font-mono text-[12px] leading-relaxed text-on-surface-variant">{`# outbox/send-email-2026-12-11-01.md
Status: pending approval
Action: send-email
To: partner@example.com
Subject: Re: deployment window

Body:
Confirming Thursday 14:00 UTC. The window is 30 minutes.

Attachments: none`}</pre>
        <p>
          The user reads it and approves, edits, or rejects. Only then does an executor, a small
          separate program that holds the credentials, claim the file, perform exactly the
          action described, and write the result back. The lifecycle is:
        </p>
        <pre className="overflow-x-auto border border-outline-variant bg-surface-container-low p-4 font-mono text-[12px] leading-relaxed text-on-surface-variant">{`pending approval --(user)--> approved --(executor)--> executed
        \\
         --(user)--> rejected --(agent)--> revised draft`}</pre>
        <p>
          Five rules make the flow more than paperwork.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <span className="text-on-surface">What is shown is what is executed.</span> Any edit to the
            draft returns it to pending. Approval binds to a content hash, not to a path.
          </li>
          <li>
            <span className="text-on-surface">Approval binds to the payload, not the tool.</span>{' '}
            Approving this email does not approve the next one.
          </li>
          <li>
            <span className="text-on-surface">The executor is outside the agent.</span> The drafting
            process cannot execute, and the executor refuses any file whose status is not
            approved or whose hash does not match the approved hash. If the model could reach
            the credentials, the protocol would be advisory rather than enforced.
          </li>
          <li>
            <span className="text-on-surface">One file, one action.</span> A manifest that expands into
            many sends is a batched approval with extra steps.
          </li>
          <li>
            <span className="text-on-surface">Every transition is journaled.</span> Who approved, when,
            what hash, what result. The journal is append-only.
          </li>
        </ul>
        <p>
          A file rather than a chat &quot;yes&quot; is a deliberate choice. The draft is durable,
          diffable, and survives context loss. It gives the approval an artifact that can be
          audited later, and it makes rejection cheap: reject with a reason, and the agent
          revises the draft instead of the world.
        </p>
      </NoteSection>

      <NoteSection n="05" label="Failure Modes" title="What breaks when you skip it">
        <p>
          <span className="text-on-surface">The unrecallable send.</span> Wrong recipient, wrong tone, or
          a commitment the user never made. Email has no undo, and an apology is a second
          external action.
        </p>
        <p>
          <span className="text-on-surface">Injection to exfiltration.</span> The agent reads a document
          that contains instructions; with auto-send, the document writes the email. The human
          never sees a step where a decision was made.
        </p>
        <p>
          <span className="text-on-surface">Batch drift.</span> &quot;Approve all&quot; turns one
          decision into N actions, each of which the approver saw only as a summary. The one
          that mattered is rarely the one that was read.
        </p>
        <p>
          <span className="text-on-surface">Silent destruction.</span> Deletes and purchases are the
          actions where the evidence disappears with the mistake. There is nothing left to
          inspect afterward.
        </p>
        <p>
          <span className="text-on-surface">Trust collapse.</span> One bad external action usually
          disables the whole agent. The approval rule is what keeps the agent enabled: it bounds
          the worst case to something a human already saw.
        </p>
        <p>
          <span className="text-on-surface">Rubber-stamping.</span> The failure mode of approval itself.
          It is fixed by keeping the payload short and complete, and by not spending the
          reviewer&apos;s attention on anything that did not need to leave the machine.
        </p>
      </NoteSection>

      <NoteSection n="06" label="Limits" title="What remains unproven">
        <p>
          Approval is a check on intent, not on correctness. A human can approve a wrong draft.
          The protocol reduces the error class from &quot;errors nobody saw&quot; to &quot;errors
          a human did not catch&quot;, which is a real improvement and not a guarantee.
        </p>
        <p>
          Enforcement matters more than policy. If the credentials are reachable from the agent
          process, the flow is a convention the model can be persuaded out of. The gate has to
          live in code the model does not control.
        </p>
        <p>
          Per-action approval caps external throughput at human speed. For legitimately bulk
          work, fifty invites or a hundred outreach emails, the honest shape is bulk drafting
          plus an explicit pre-authorized policy with caps and a revocation path, not invisible
          batching. Where exactly that line belongs is unresolved in our own practice, and we
          would rather leave it unresolved in public than pretend to a number we do not have.
        </p>
        <p>
          Finally, the approval interface is part of the attack surface. If it shows a one-line
          summary while the executor acts on the full payload, the human approves a claim rather
          than an action. This note describes a design we use, not a measured result; we have no
          error-rate data of our own to report yet.
        </p>
      </NoteSection>

      <div className="border border-outline-variant p-6">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-on-surface-variant">
          Sources &amp; further reading
        </p>
        <ul className="space-y-2 font-mono text-[12px] text-on-surface-variant">
          <li>
            OWASP, <span className="text-on-surface">&quot;Top 10 for LLM Applications&quot;</span> (2025), excessive agency entry, genai.owasp.org
          </li>
          <li>
            Saltzer and Schroeder, <span className="text-on-surface">&quot;The Protection of Information in Computer Systems&quot;</span> (1975), least-privilege principle
          </li>
          <li>
            N. Hardy, <span className="text-on-surface">&quot;The Confused Deputy&quot;</span> (1988), ACM SIGOPS
          </li>
          <li>
            LangGraph documentation, <span className="text-on-surface">human-in-the-loop and interrupt patterns</span>, langchain-ai.github.io/langgraph
          </li>
          <li>
            GitHub Actions documentation, <span className="text-on-surface">environments and required reviewers</span>, docs.github.com
          </li>
          <li>
            XNCH, companion note:{' '}
            <Link href="/perspectives/agent-google-oauth-gmail-calendar" className="text-on-surface underline underline-offset-4">
              Wiring Gmail and Calendar into an Agent Without Handing It Your Inbox
            </Link>
          </li>
        </ul>
      </div>
    </NoteShell>
  )
}
