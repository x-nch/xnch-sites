import { NoteShell, NoteSection } from '@/components/note/NotePage'

const JOBS: Array<[string, string, string]> = [
  ['Morning briefing', 'weekdays 07:30', 'briefing.sh'],
  ['Inbox scan', 'weekdays 12:30 and 17:30', 'inbox-scan.sh'],
  ['Weekly review', 'Sunday 18:00', 'weekly-review.sh'],
]

function Code({ children }: { children: string }) {
  return (
    <pre className="overflow-x-auto border border-outline-variant bg-surface-container-low p-5 font-mono text-[12px] leading-relaxed text-on-surface-variant">
      {children}
    </pre>
  )
}

export default function Page() {
  return (
    <NoteShell
      eyebrow={'Notes / Agent Operations'}
      title={'Overnight Autonomy: Agents That Run Without You'}
      date={'December 11, 2026'}
      readTime={'~6 min read'}
      abstract={
        'Scheduled headless agents have no approval channel, so the design rule is narrow: read, summarize, queue drafts, and never act externally. How we run a launchd fleet with file briefings, idempotent runs, and a run journal.'
      }
    >
      <NoteSection n="01" label="Context" title="A schedule removes the person, not the decision">
        <p>
          An interactive agent is easy to supervise. Every consequential step ends in a prompt,
          and the human at the keyboard is the approval channel. Put the same agent on a calendar
          and that channel disappears. At 07:30 on a Tuesday nobody is there to ask, and nobody
          will be for hours.
        </p>
        <p>
          The tempting fix is to let the agent approve itself. That is not an approval. It is a
          log line written by the party seeking permission. If the process that wants to send the
          email also certifies that the email is fine, the gate has become paperwork.
        </p>
        <p>
          We take the narrower road: a scheduled run produces files, not effects. The human
          approves later, interactively, where approval is an actual decision rather than a
          formality. The rest of this note is what that costs and how we pay it.
        </p>
      </NoteSection>

      <NoteSection n="02" label="The Split" title="Read, summarize, queue. Never send, post, or delete.">
        <p>
          A headless run may read local files and read-only mail and calendar data, summarize
          them, rank what matters, write briefings, update the task and commitment lists, and
          append to the journal. It may compose outbound work, but only into{' '}
          <span className="font-mono text-[13px]">drafts/</span> with an explicit{' '}
          <span className="font-mono text-[13px]">Status: pending approval</span> line.
        </p>
        <p>
          It may never send email, create or delete calendar events, post, message, purchase
          anything, or delete user data. The list is written down in{' '}
          <span className="font-mono text-[13px]">state/config.json</span>, not only in a prompt:
        </p>
        <Code>{`"approval_required_for": [
  "email_send",
  "calendar_create",
  "calendar_delete",
  "post",
  "message",
  "purchase",
  "delete_user_data"
]`}</Code>
        <p>
          The reason is asymmetry of reversibility. A wrong briefing costs a minute of reading. A
          wrong send costs a relationship, money, or data that cannot be unsent. Nothing in an
          overnight run is worth that trade.
        </p>
        <p>
          The asymmetry compounds with the fleet. Sixteen scheduled runs a week is more than 800
          a year. At a one percent rate of bad external actions, that is around eight
          irreversible mistakes annually, each with nobody in the room. The arithmetic is
          illustrative rather than measured, but the order of magnitude is the argument.
        </p>
        <p>
          And approval cannot be granted by the process seeking it. An agent that can decide to
          act is not gated. It is merely logged. Drafts are the release valve: the intent is
          preserved, the action is not taken, and a human can read, edit, approve, or discard the
          draft without reconstructing what the agent meant.
        </p>
      </NoteSection>

      <NoteSection n="03" label="The Fleet" title="Three launchd jobs and one config file">
        <p>
          On macOS the scheduler is launchd, not cron. Each job is a plist in{' '}
          <span className="font-mono text-[13px]">~/Library/LaunchAgents</span>, loaded per user,
          with a <span className="font-mono text-[13px]">StartCalendarInterval</span> and explicit
          stdout and stderr paths. <span className="font-mono text-[13px]">RunAtLoad</span> is
          false for all three: a job fires at its calendar time, not at login.
        </p>
        <div className="border border-outline-variant">
          <table className="w-full text-left font-mono text-[12px]">
            <thead>
              <tr className="bg-surface-container-low uppercase tracking-[0.1em] text-on-surface-variant">
                <th className="px-5 py-3 font-medium">Job</th>
                <th className="px-5 py-3 font-medium">When</th>
                <th className="px-5 py-3 font-medium">Script</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {JOBS.map(([job, when, script]) => (
                <tr key={job}>
                  <td className="px-5 py-3 text-on-surface-variant">{job}</td>
                  <td className="px-5 py-3 text-on-surface-variant">{when}</td>
                  <td className="px-5 py-3 text-on-surface-variant">{script}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>The morning job, trimmed to the parts that matter:</p>
        <Code>{`<key>Label</key>
<string>com.xnch.chief-of-staff.morning</string>
<key>StartCalendarInterval</key>
<array>
  <dict>
    <key>Weekday</key><integer>1</integer>
    <key>Hour</key><integer>7</integer>
    <key>Minute</key><integer>30</integer>
  </dict>
  <!-- repeated for Weekday 2 through 5 -->
</array>
<key>RunAtLoad</key><false/>
<key>StandardOutPath</key>
<string>.../state/morning.out.log</string>`}</Code>
        <p>
          Each wrapper script has the same shape: timestamp a log line, call the agent headless,
          capture the exit status, notify locally, timestamp the end. The prompt carries the
          constraint explicitly:
        </p>
        <Code>{`opencode run --dir "$HOME" --agent chief-of-staff \\
  "Run the morning briefing routine. \\
   Headless mode: no external actions."`}</Code>
        <p>
          The notification is a local osascript banner. It stays on the machine and announces
          that a file exists; it does not deliver anything. Meanwhile{' '}
          <span className="font-mono text-[13px]">config.json</span> holds the readable
          declaration of the same schedules alongside the approval list. The plist is what
          launchd actually executes, so when the two disagree, the plist wins and the config is
          documentation.
        </p>
      </NoteSection>

      <NoteSection n="04" label="Output" title="Briefings are files, not messages">
        <p>
          The morning run writes{' '}
          <span className="font-mono text-[13px]">briefings/2026-12-11-morning.md</span>. The
          inbox runs queue drafts. The weekly run writes a review. None of it leaves the machine.
        </p>
        <p>
          A file is inert. It cannot be un-sent, it does not wake anyone, it can be diffed, and
          it is consumed at the human&apos;s pace. A 07:30 email is an external action with a
          timestamp. A 07:30 file waits until someone reads it. File output also puts the work
          product in front of the approval before any of it becomes action: the draft is the
          intent, the send is the act, and the human decides between them.
        </p>
        <p>
          The briefing also has to report what it could not do. The 2026-12-11 briefing says{' '}
          <span className="font-mono text-[13px]">Calendar: unavailable (auth needed)</span>{' '}
          instead of silently dropping the section. A headless run that omits a missing source is
          worse than one that admits it, because nobody is watching to notice the gap.
        </p>
      </NoteSection>

      <NoteSection n="05" label="Consistency" title="Run it twice; nothing should change">
        <p>
          launchd does not treat a sleeping laptop as a broken schedule. From the man page:
          &quot;launchd will start the job the next time the computer wakes up. If multiple
          intervals transpire before the computer is woken, those events will be coalesced into
          one event upon wake from sleep&quot; (Apple,{' '}
          <span className="font-mono text-[13px]">launchd.plist(5)</span>). A machine that slept
          through both inbox scans gets one run, and a manual rerun is always possible. So a run
          must be safe to repeat.
        </p>
        <p>In practice that means four habits:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Date-keyed output filenames, overwritten rather than appended. One briefing per day,
            not a growing log of briefings.
          </li>
          <li>
            Derive from sources, such as{' '}
            <span className="font-mono text-[13px]">inbox.md</span>,{' '}
            <span className="font-mono text-[13px]">tasks.md</span>, and{' '}
            <span className="font-mono text-[13px]">commitments.md</span>, instead of
            accumulating deltas from previous runs.
          </li>
          <li>
            Write complete files, not partial appends. A failed run should leave the previous
            state intact rather than a half-written draft.
          </li>
          <li>
            Keep the journal as the one append-only surface, with one timestamped line per run.
          </li>
        </ul>
        <p>
          The test is simple: run the wrapper twice by hand and diff the workspace. The second
          run should produce the same files, not duplicates. launchd does not retry with backoff;
          the next scheduled run is the retry. No run may depend on the previous one having
          succeeded.
        </p>
      </NoteSection>

      <NoteSection n="06" label="The Record" title="The journal is the only witness">
        <p>
          Every run appends to{' '}
          <span className="font-mono text-[13px]">journal/YYYY-MM-DD.md</span>, one file per day,
          with three headings: done, decided, waiting. The{' '}
          <span className="font-mono text-[13px]">state/</span> logs keep the mechanical record:
          start, end, and exit status per run.
        </p>
        <p>
          At 07:30 nobody is watching. By 09:00 the journal is the only evidence of what
          happened. A run that leaves no trace is indistinguishable from a run that never fired,
          and a scheduler that claims work it did not do is worse than no scheduler. We log exit
          codes, not just success messages. The journal also records when things actually ran:
          this week&apos;s 12:30 scan completed at 13:01, because a laptop schedule is approximate
          and the timestamp is the truth.
        </p>
      </NoteSection>

      <NoteSection n="07" label="Limits" title="What remains unproven">
        <p>
          The split is procedural, not enforced by the operating system. Headless jobs run with
          the same user credentials as an interactive session; the guard is the wrapper&apos;s
          instruction and the agent&apos;s configuration, not a sandbox. A stricter design would
          run unattended jobs with no write credentials at all. We have not built that yet.
        </p>
        <p>
          Approval fatigue is the quiet failure mode. Drafts queue up, and if the human
          rubber-stamps them, the gate degrades into exactly the self-approval it was meant to
          replace. The gate is only as strong as the attention of the approver.
        </p>
        <p>
          launchd on a laptop is best-effort. If the machine is off, nothing runs; if it is
          asleep, intervals coalesce. The schedule is a hope with a timestamp, not a guarantee.
        </p>
        <p>
          The journal is written by the agent, and a confused run can write a confident and wrong
          journal. File timestamps remain the cross-check, and that check is manual. The fleet is
          also small and its history is days old: this is design rationale, not measurement.
          Error rates will have to be earned over months.
        </p>
      </NoteSection>

      <div className="border border-outline-variant p-6">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-on-surface-variant">
          Sources &amp; further reading
        </p>
        <ul className="space-y-2 font-mono text-[12px] text-on-surface-variant">
          <li>
            Apple, <span className="text-on-surface">launchd.plist(5)</span>, macOS manual pages
            (StartCalendarInterval semantics, sleep coalescing, LaunchAgents)
          </li>
          <li>
            Apple, <span className="text-on-surface">launchctl(1)</span>, macOS manual pages (loading and
            unloading per-user jobs)
          </li>
          <li>
            XNCH, <span className="text-on-surface">Act Locally, Approve Externally</span> (December 11,
            2026) - the companion note on the per-action approval rule,
            /perspectives/act-locally-approve-externally/
          </li>
          <li>
            XNCH chief-of-staff workspace README and design notes (internal; schedules, approval
            list, file layout)
          </li>
          <li>opencode CLI documentation (headless runs with opencode run --agent)</li>
        </ul>
      </div>
    </NoteShell>
  )
}
