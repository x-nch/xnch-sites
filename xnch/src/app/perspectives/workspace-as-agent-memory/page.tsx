import { NoteShell, NoteSection } from '@/components/note/NotePage'

const WORKSPACE: Array<[string, string]> = [
  ['inbox.md', 'Unprocessed captures: messages, links, ideas. The only file allowed to be messy.'],
  ['tasks.md', 'Active work with explicit state. Nothing lives here without an owner and a next action.'],
  ['commitments.md', 'Promises made to other people, with who, what, and by when.'],
  ['journal/YYYY-MM-DD.md', 'Append-only record of what happened: Done, Decided, Waiting.'],
  ['briefings/', 'Generated summaries for a session or a day. Derived from state, never authoritative.'],
  ['drafts/', 'Work in progress that is not yet a deliverable.'],
  ['state/config.json', 'Machine-readable settings: identity, limits, enabled tools, approval policy.'],
]

export default function Page() {
  return (
    <NoteShell
      eyebrow={'Notes / Agent Architecture'}
      title={'The Workspace Is the Memory'}
      date={'December 11, 2026'}
      readTime={'~5 min read'}
      abstract={
        "An agent's durable memory should be plain files in a workspace, not hidden model context. Files survive restarts and model swaps, can be read and edited by a human, diff cleanly, and answer to grep. What follows is the layout we use, the rituals that keep it honest, and why we treat a context window as working memory rather than memory."
      }
    >
      <NoteSection n="01" label="Context" title="A context window is working memory">
        <p>
          There is a category error at the center of most agent designs. The context window is
          treated as the agent&apos;s memory, so remembering means keeping things in context, and
          forgetting means falling out of it. But a context window behaves like working memory in
          the cognitive sense: small, volatile, expensive per item, and cleared whenever the task
          ends. It is where reasoning happens. It is not where knowledge lives.
        </p>
        <p>
          Working memory is exactly right for holding the current problem: the file being edited,
          the error being debugged, the three documents being reconciled. It is exactly wrong as a
          store of record. A restart empties it. A model swap empties it. A longer conversation
          pushes early items out, silently and in no particular order. Any fact that matters
          tomorrow must not depend on it surviving a session.
        </p>
        <p>
          We keep durable memory in a workspace: an ordinary directory of text files that the agent
          reads at the start of a session and writes to at the end. The model can change. The
          files cannot help but persist.
        </p>
      </NoteSection>

      <NoteSection n="02" label="The Layout" title="Files as the memory substrate">
        <p>
          A workspace is small by design. Each file has one job, and the job is legible from the
          name. Ours looks like this:
        </p>
        <div className="overflow-x-auto border border-outline-variant">
          <table className="w-full text-left font-mono text-[12px]">
            <tbody className="divide-y divide-ink/10">
              {WORKSPACE.map(([path, purpose]) => (
                <tr key={path}>
                  <td className="w-52 whitespace-nowrap px-5 py-3 text-on-surface">{path}</td>
                  <td className="px-5 py-3 text-on-surface-variant">{purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Markdown for anything a person will read or edit; JSON only for configuration a program
          parses. No database, no proprietary store, no daemon required to open it. The test we
          apply to any proposed memory mechanism is simple: can a human read it with the tools
          already on the machine, and can a different model pick it up cold?
        </p>
        <p>
          Four properties follow from the choice of plain files, and each one is load-bearing.
          They survive restarts and model swaps, because nothing about them depends on a process
          or a weights file. They are human-readable and human-editable, so correction does not
          require a debugging session. They are diffable, so every change has a before and after a
          reviewer can inspect. And they are greppable, so retrieval is a search over the true
          store rather than a guess about what an embedding thought was similar.
        </p>
      </NoteSection>

      <NoteSection n="03" label="Session Start" title="Read state, then summarize open loops">
        <p>
          A session begins by loading memory, not by accepting a prompt in isolation. The agent
          reads the state files in a fixed order: <code className="font-mono text-[13px] text-on-surface">state/config.json</code> for
          identity and limits, then <code className="font-mono text-[13px] text-on-surface">inbox.md</code>,{' '}
          <code className="font-mono text-[13px] text-on-surface">tasks.md</code>, and{' '}
          <code className="font-mono text-[13px] text-on-surface">commitments.md</code>, then the most
          recent journal entries. The goal is orientation, not ingestion: reconstruct what is
          open, what is blocked, and what was promised.
        </p>
        <p>
          The first output of every session is a short summary of open loops, written back to the
          user before any new work begins: items in flight, items waiting on someone else, items
          that have been idle too long. This is cheap to produce and catches the most common
          failure of agent memory, which is not forgetting a fact but losing track of a thread.
          A task that was half-finished yesterday should not require being rediscovered.
        </p>
        <p>
          Reading order matters because it makes the summary reproducible. Two sessions on
          different models, given the same workspace, should arrive at substantially the same
          picture of what is open. That is the property hidden context cannot offer: it is not
          inspectable, so it cannot be checked, and it cannot be reproduced.
        </p>
      </NoteSection>

      <NoteSection n="04" label="Session End" title="Close what is resolved, append what happened">
        <p>
          A session ends by writing memory, and the ritual is deliberately boring. First, close
          resolved items: remove them from <code className="font-mono text-[13px] text-on-surface">tasks.md</code>, mark
          fulfilled promises in <code className="font-mono text-[13px] text-on-surface">commitments.md</code>, and triage
          anything still sitting in <code className="font-mono text-[13px] text-on-surface">inbox.md</code>. Then append
          one journal entry for the day, under three headings:
        </p>
        <div className="border border-outline-variant bg-surface-container-low p-5 font-mono text-[12px] leading-relaxed text-on-surface-variant">
          <p className="text-on-surface-variant"># 2026-12-11</p>
          <p className="mt-3 text-on-surface">Done</p>
          <p>- Drafted the note on workspace memory; type-check and build pass.</p>
          <p className="mt-3 text-on-surface">Decided</p>
          <p>- Markdown for state, JSON only for config. No database in the workspace.</p>
          <p className="mt-3 text-on-surface">Waiting</p>
          <p>- Deploy approval from the user before publishing.</p>
        </div>
        <p>
          Done records completed work. Decided records choices and their reasons, which is the
          part that ages best, because a decision without its rationale gets relitigated. Waiting
          records everything blocked on someone else, which is what the next session&apos;s
          open-loop summary is built from. The entry is appended, never rewritten: correcting a
          mistake means adding a line, not editing history.
        </p>
        <p>
          The asymmetry is intentional. Reading at the start is broad; writing at the end is
          narrow and specific. A workspace that grows without being pruned stops being memory and
          becomes an archive, so closing items matters as much as recording them.
        </p>
      </NoteSection>

      <NoteSection n="05" label="Audit" title="The journal is the trail for external actions">
        <p>
          Every action that leaves the machine, a message sent, a deployment published, a request
          submitted, gets a journal line with what was done, where, and under whose approval. This
          is not bureaucracy. It is the only durable record of side effects, since the context that
          produced them is gone by the next session, and a model cannot be asked to remember what
          it did last week.
        </p>
        <p>
          The trail also makes approval policy enforceable. If external actions require an
          explicit yes, the journal is where that yes is recorded, and its absence is visible.
          The same file serves the human reviewing the week and the agent starting the next day.
          One artifact, two readers, no drift between what happened and what is remembered as
          having happened.
        </p>
      </NoteSection>

      <NoteSection n="06" label="Limits" title="What remains unproven">
        <p>
          This is an architectural argument from our own practice, not a measured result. We have
          not run a controlled comparison of workspace-backed memory against large-context
          baselines, and we would be skeptical of a single benchmark that claimed to settle it.
          The honest claims are narrower: files are durable across restarts and model swaps,
          inspectable, editable, diffable, and greppable, and those properties hold by
          construction rather than by measurement.
        </p>
        <p>
          The costs are real. A workspace needs discipline to stay pruned, and a stale file is
          worse than no file because it is read with confidence. Reading state costs tokens at the
          start of every session. And file-based memory says nothing about the hard cases:
          implicit knowledge, skills that live in weights, or the judgment of when a note is
          worth writing. We treat those as open. What we can say is that memory which can be read,
          reviewed, and corrected by the people it serves is a firmer foundation than memory that
          cannot be seen at all.
        </p>
        <div className="border border-outline-variant p-6">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-on-surface-variant">
            Sources &amp; further reading
          </p>
          <ul className="space-y-2 font-mono text-[12px] text-on-surface-variant">
            <li>XNCH internal workspace conventions (agent memory layout), 2026</li>
            <li>Miller, <span className="text-on-surface">&quot;The Magical Number Seven, Plus or Minus Two&quot;</span> (1956), Psychological Review</li>
            <li>Baddeley &amp; Hitch, <span className="text-on-surface">&quot;Working Memory&quot;</span> (1974), Psychology of Learning and Motivation</li>
          </ul>
        </div>
      </NoteSection>
    </NoteShell>
  )
}
