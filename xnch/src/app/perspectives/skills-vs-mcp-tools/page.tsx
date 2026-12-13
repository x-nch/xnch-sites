import { NoteShell, NoteSection } from '@/components/note/NotePage'

const COMPARISON: Array<[string, string, string]> = [
  ['Adds', 'Capability', 'Procedure'],
  ['Form', 'Typed function and schema', 'Prose plus optional files'],
  ['Evaluated by', 'The runtime', 'The model'],
  ['Cost', 'Resident on every request', 'Loaded only when relevant'],
  ['Fails by', 'Error, timeout, denied permission', 'Being ignored, misapplied, stale'],
  ['Portability', 'Requires protocol support', 'Plain text, any agent that reads files'],
]

const SKILL_TREE = `xnch-blog-publisher/
├── SKILL.md          # metadata + procedure
├── scripts/          # executable helpers
├── references/       # material loaded only when needed
└── assets/           # templates, fonts, fixtures`

export default function Page() {
  return (
    <NoteShell
      eyebrow="Notes / Agent Design"
      title="Skills vs Tools: Instructions Are Not Capabilities"
      date="December 11, 2026"
      readTime="~6 min read"
      abstract="MCP tools extend what an agent can do; skills teach it how to do it. This note separates the two layers, explains why skills are cheap context by design, and offers a diagnostic for deciding whether a given failure is missing capability or missing procedure. Most &quot;the agent can&apos;t do X&quot; problems are instruction problems wearing an API costume."
    >
      <NoteSection n="01" label="The Distinction" title="Two layers, one channel">
        <p>
          A tool is a capability the model can invoke. It has a name, a description, an input
          schema, and an executor on the other side that returns either a result or an error. MCP
          standardizes how those capabilities are exposed and connected: a server publishes tools,
          resources, and prompts, and a client presents them to the model. Adding a tool changes
          what the system can do. It can now read a file, query an API, send a request.
        </p>
        <p>
          A skill is an instruction the model can read. It has a name, a description, and a body of
          prose describing how to approach a recurring kind of work. Adding a skill does not change
          what the system can do. It changes how reliably the system does what it already could.
          The Agent Skills format, originally developed by Anthropic and released as an open
          standard, packages this as a folder with a <span className="font-mono text-[13px]">SKILL.md</span>{' '}
          file at its root.
        </p>
        <p>
          The layers are easy to conflate because they arrive through the same channel. Both are
          text in the context window, and both are selected by the model. In our own setup,
          loading a skill is itself a tool call: the skill tool takes a name and injects the
          skill&apos;s instructions into the conversation. The capability carries the instruction;
          the instruction is the payload. That composition explains most of what follows.
        </p>
        <p>
          There is a second asymmetry. Tools are enforced by the runtime. A call either matches the
          schema or it does not, permissions either allow it or they do not, and the executor
          returns a result or an error. Skills are advisory. A skill has no schema and cannot fail.
          It can be followed, partially followed, or ignored. That is not a defect of the format.
          It is the nature of instructions, and it is why calling a skill a capability overstates
          what it does.
        </p>
        <div className="border border-outline-variant">
          <table className="w-full text-left font-mono text-[12px]">
            <thead>
              <tr className="bg-surface-container-low uppercase tracking-[0.1em] text-on-surface-variant">
                <th className="px-5 py-3 font-medium"> </th>
                <th className="px-5 py-3 font-medium">Tool (MCP)</th>
                <th className="px-5 py-3 font-medium">Skill (SKILL.md)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {COMPARISON.map(([row, tool, skill]) => (
                <tr key={row}>
                  <td className="w-36 px-5 py-3 uppercase tracking-[0.1em] text-on-surface-variant">{row}</td>
                  <td className="px-5 py-3 text-on-surface-variant">{tool}</td>
                  <td className="px-5 py-3 text-on-surface-variant">{skill}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </NoteSection>

      <NoteSection n="02" label="Context Economics" title="Why skills are cheap context">
        <p>
          Everything the model sees competes for the same window, and tool definitions are
          expensive in a way that is easy to underestimate. Every tool in a session is described on
          every request: its name, its purpose, its full schema. A large MCP fleet therefore carries
          a fixed rent, paid whether or not any of it is used, plus a second cost that is harder to
          measure: the more tools are in front of the model, the more choosing among them becomes
          its own problem.
        </p>
        <p>
          Skills invert the default. The format is built around progressive disclosure in three
          stages. At startup, the agent sees only each skill&apos;s name and description. When a
          task matches the description, the agent reads the full{' '}
          <span className="font-mono text-[13px]">SKILL.md</span> into context. During execution, it
          loads referenced files or runs bundled scripts only if the procedure calls for them.
        </p>
        <p>
          The consequence is that the expensive part of a skill need not enter context at all. A
          script is executed by a shell; its output returns; its source is not tokens. A long
          reference document sits on disk until a section of the procedure points at it. We pay a
          sentence for the option and the full price only when we exercise it. Tool definitions
          have no equivalent deferral: if the tool is available, its schema is present.
        </p>
        <p>
          This is what we mean when we say skills are cheap context. The claim is about mechanism,
          not measurement. The saving is real by construction, since the deferred material is not
          in the window, but its magnitude depends on the workload, and we have not measured it
          rigorously.
        </p>
      </NoteSection>

      <NoteSection n="03" label="Anatomy" title="A skill is a folder, not a paragraph">
        <p>
          An Agent Skill is a directory. The minimum is a{' '}
          <span className="font-mono text-[13px]">SKILL.md</span> with metadata, name and
          description at least, plus instructions. Everything else is optional, and it exists to
          keep the main file short.
        </p>
        <pre className="overflow-x-auto border border-outline-variant bg-surface-container-low p-5 font-mono text-[12px] leading-relaxed text-on-surface-variant">
          {SKILL_TREE}
        </pre>
        <p>
          The frontmatter matters more than its size suggests. The name identifies the skill. The
          description is the routing surface, the only part loaded before a decision. Optional
          fields such as allowed-tools declare which capabilities the procedure expects. The body
          is the procedure itself: the steps, the order, the checks, the things not to do.
        </p>
        <p>
          In our setup the same directory serves several agent harnesses. The canonical location
          is a shared skills folder under the home directory, and each agent&apos;s configuration
          points at it. That portability is a property of the format: a skill is text and files, so
          any agent that can read a file can use it. A tool is not portable in the same way. It
          needs a server that speaks the protocol and a client that supports it. Skills travel as
          documents; tools travel as infrastructure.
        </p>
      </NoteSection>

      <NoteSection n="04" label="Routing" title="How an agent chooses a skill">
        <p>
          At discovery time the agent has nothing but names and descriptions, so matching is a
          retrieval problem over those descriptions, followed by a judgment call when a task
          matches more than one. The description is doing the work of an index entry, a scope
          declaration, and a warning label at once.
        </p>
        <p>
          A good description names the task rather than the topic, includes the phrases a user
          would actually say, and states the negative cases: when not to use it. The scraping skill
          in our library, for example, does not say &quot;web scraping.&quot; It says to use it
          whenever a URL is provided and the user wants its content, lists the words that signal
          that intent, and adds that it should be used instead of plain fetching for webpage
          content extraction. That last clause resolves a conflict with another capability before
          it happens.
        </p>
        <p>
          Overlap is the characteristic failure. Two skills that both claim marketing copy produce
          ambiguous routing; a skill that claims research competes with five others. A skill library
          needs the same curation as code: distinct names, honest scopes, and deprecation of the
          ones that no longer earn their line in the index. Routing happens before the agent knows
          what a skill says, so the description has to be honest about what the body actually
          contains.
        </p>
      </NoteSection>

      <NoteSection n="05" label="Diagnosis" title="Which layer is actually missing">
        <p>
          When an agent fails at a task, the first question is which layer is missing. We use a
          single test: if we handed a competent colleague a correct step-by-step procedure that
          used only the tools already available, could they finish the task? If yes, the gap is
          instruction. If no, the gap is capability.
        </p>
        <p>
          Most of the time, the tools exist. An agent with a shell, a file reader, a file writer,
          and a search tool can already do a startling range of work. What it lacks is which file
          to read first, what order to do things in, what to verify before declaring done, what
          never to do, and what the output should look like. Those are procedures. They belong in a
          skill.
        </p>
        <p>
          Consider three complaints. &quot;It cannot write in our voice&quot;: the writing tools
          exist, so this is procedure, and the fix is a style document with examples and banned
          words. &quot;It cannot deploy the site&quot;: if the agent has a terminal and credentials,
          this is procedure, and the fix is the checklist, the build command, the approval rule. If
          it has no network access and no deploy tool, it is capability, and no amount of prose
          will substitute. &quot;It cannot use our issue tracker&quot;: capability if there is no
          access at all, procedure if the CLI is installed but nobody told the agent the workflow.
        </p>
        <p>
          The opposite error is just as common: writing instructions for capabilities that do not
          exist. A skill that says to query an internal API when no tool can reach it produces
          flailing, or worse, confident fabrication. Instructions describe how to use what is
          there. They cannot create what is not.
        </p>
        <p>
          This is also why the two layers compose in one direction only. A skill can orchestrate
          many tools, decide when to stop, and encode judgment that no single tool can express. A
          tool cannot orchestrate skills. When we say that most &quot;the agent can&apos;t do
          X&quot; problems are missing instructions, we mean the diagnostic usually lands on the
          second layer, not that the first one is unimportant. Capability without procedure
          produces action without judgment; procedure without capability produces intention
          without effect.
        </p>
      </NoteSection>

      <NoteSection n="06" label="Limits" title="What remains unproven">
        <p>
          Skills are advisory, and we do not have a reliable measure of adherence. Whether an agent
          followed a procedure is still judged mostly by its output, which conflates following the
          instructions with getting lucky. Routing quality is an open problem as well: there is no
          standard benchmark for the question of whether, given a task and sixty skill
          descriptions, the agent loaded the right one. Our own library is evidence of the sprawl
          problem, not of its solution.
        </p>
        <p>
          The context savings are real by construction but workload-dependent in magnitude. A
          skill library is also a maintenance burden: every description dilutes the index, and
          every stale body teaches the wrong procedure. The honest summary is that the
          distinction is clear and the diagnostic is useful, while the engineering around skill
          curation is still early.
        </p>
      </NoteSection>

      <div className="border border-outline-variant p-6">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-on-surface-variant">
          Sources &amp; further reading
        </p>
        <ul className="space-y-2 font-mono text-[12px] text-on-surface-variant">
          <li>
            Model Context Protocol documentation, <span className="text-on-surface">modelcontextprotocol.io</span>
          </li>
          <li>
            Agent Skills overview and specification, <span className="text-on-surface">agentskills.io</span>
          </li>
          <li>
            Internal: shared skill directory under <span className="text-on-surface">~/.agents/skills</span>,
            and the x-nch.com note pipeline in <span className="text-on-surface">~/xnch-sites/xnch</span>
          </li>
        </ul>
      </div>
    </NoteShell>
  )
}
