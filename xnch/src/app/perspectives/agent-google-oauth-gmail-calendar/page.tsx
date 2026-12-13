import { NoteShell, NoteSection } from '@/components/note/NotePage'

function Code({ children }: { children: string }) {
  return (
    <pre className="overflow-x-auto border border-outline-variant bg-surface-container-low p-4 font-mono text-[12.5px] leading-relaxed text-on-surface-variant">
      {children}
    </pre>
  )
}

export default function Page() {
  return (
    <NoteShell
      eyebrow="Notes / Agent Infrastructure"
      title="Wiring Gmail and Calendar into an Agent Without Handing It Your Inbox"
      date="December 11, 2026"
      readTime="~7 min read"
      abstract="A field note on connecting Gmail and Calendar to an agent over OAuth: least-privilege scopes, approval-gated writes, key hygiene, and the failure modes that actually cost time."
    >
      <NoteSection n="01" label="Context" title="Read is a capability; write is a liability">
        <p>
          An assistant that can read your mail and calendar is useful in a way that a chat
          window is not. It can see the meeting that moved, the invoice that arrived, the
          thread that has gone unanswered for four days. The moment it can also send, reply,
          or create events, the same access becomes a blast radius. One hallucinated recipient
          or one misparsed date is no longer a bad paragraph. It is an external action that
          cannot be unsent.
        </p>
        <p>
          The wiring we describe here splits those two powers deliberately. The agent is
          granted read access, plus the ability to compose drafts. Sending, replying, and
          event creation stay behind an explicit approval step, and the client is configured
          so those tool calls prompt rather than execute. The inbox is data the agent may
          inspect. It is not a channel the agent owns.
        </p>
        <p>
          The OAuth setup is done once, by a human. The agent never touches the consent flow,
          never sees the client secret, and never decides its own scopes. Everything below
          is the path we took on a macOS workstation, including the parts that failed.
        </p>
      </NoteSection>

      <NoteSection n="02" label="Mechanism" title="The one-time Google Cloud setup">
        <p>
          Access comes from a Google Cloud project with two APIs enabled and one OAuth client
          of the Desktop-app type. Desktop clients are the right choice for a local agent
          because they use the loopback redirect flow: the auth helper opens a browser,
          you consent, and the code is handed back to a local listener. No public callback
          URL or hosted service is required.
        </p>
        <p>The sequence, in the order that avoids rework:</p>
        <ol className="list-decimal space-y-2 pl-5">
          <li>
            Create or select a project in the Google Cloud console.
          </li>
          <li>
            Under APIs &amp; Services &rarr; Library, enable the <strong>Gmail API</strong> and
            the <strong>Google Calendar API</strong>. Missing either one produces a failure at
            first use, not at consent time.
          </li>
          <li>
            Configure the OAuth consent screen as <strong>External</strong>, and add your own
            account as a test user while the app is unpublished.
          </li>
          <li>
            Under Credentials, create an OAuth client ID of type <strong>Desktop app</strong>
            and download the JSON.
          </li>
        </ol>
        <p>
          The downloaded file is a secret. It grants the ability to request tokens for your
          project, so it is stored outside any repository and locked down at the filesystem
          level before anything reads it:
        </p>
        <Code>{`mkdir -p ~/.xnch/config/google
mv ~/Downloads/client_secret_*.json ~/.xnch/config/google/gcp-oauth.keys.json
chmod 700 ~/.xnch/config/google
chmod 600 ~/.xnch/config/google/gcp-oauth.keys.json`}</Code>
        <p>
          Directory <code className="font-mono text-[13px]">700</code>, key{' '}
          <code className="font-mono text-[13px]">600</code>. The directory mode matters as
          much as the file mode: a world-executable directory lets others traverse to a file
          even when the file itself is closed. On a single-user laptop this is defense in
          depth. On a shared or CI machine it is the difference between a secret and a
          curiosity.
        </p>
        <p>
          Authorization is then run once per server. The helper reads the client keys from an
          environment variable rather than a hardcoded path, which keeps the same key file
          usable across tools:
        </p>
        <Code>{`GOOGLE_OAUTH_CREDENTIALS=~/.xnch/config/google/gcp-oauth.keys.json \\
  npx -y @gongrzhe/server-gmail-autoauth-mcp auth

GOOGLE_OAUTH_CREDENTIALS=~/.xnch/config/google/gcp-oauth.keys.json \\
  npx -y @gongrzhe/server-calendar-autoauth-mcp auth`}</Code>
        <p>
          The cached tokens land in <code className="font-mono text-[13px]">~/.gmail-mcp</code>{' '}
          and <code className="font-mono text-[13px]">~/.calendar-mcp</code>. Those paths are
          the contract between the auth step and the MCP servers, and they are where most of
          the friction lived.
        </p>
      </NoteSection>

      <NoteSection n="03" label="Field notes" title="What actually broke">
        <p>
          Three failures consumed the session. None were exotic. All were the kind of thing
          that only appears when you run the flow on a real machine.
        </p>
        <p>
          <strong>Error 403: access_denied.</strong> The consent screen was in testing mode
          and the signed-in Google account was not on the test-user list. Google returns the
          same opaque 403 whether the account is missing, the app is misconfigured, or the
          scopes were not registered. The fix is to add the exact account you will authorize
          as a test user, sign out of other Google accounts in the browser, and retry. The
          error message is not the diagnosis; the consent configuration is.
        </p>
        <p>
          <strong>The auth helper needed its target directory to exist.</strong> The helper
          writes tokens into <code className="font-mono text-[13px]">~/.gmail-mcp</code> and{' '}
          <code className="font-mono text-[13px]">~/.calendar-mcp</code>, and it does not
          always create them. When the directory is absent, the flow can complete in the
          browser and still fail to persist anything, which reads as a silent authorization
          failure. Creating both directories before running <code className="font-mono text-[13px]">auth</code>{' '}
          removes the ambiguity.
        </p>
        <p>
          <strong>Token files arrived world-readable.</strong> The helper wrote{' '}
          <code className="font-mono text-[13px]">credentials.json</code> with default umask
          permissions. A refresh token is a long-lived credential, arguably more sensitive
          than the client secret, so it is corrected by hand:
        </p>
        <Code>{`chmod 700 ~/.gmail-mcp ~/.calendar-mcp
chmod 600 ~/.gmail-mcp/*.json ~/.calendar-mcp/*.json`}</Code>
        <p>
          The pattern is worth stating plainly: every file in the auth chain is a secret, and
          none of the defaults guarantee that. Verify with <code className="font-mono text-[13px]">ls -la</code>{' '}
          rather than assuming.
        </p>
      </NoteSection>

      <NoteSection n="04" label="Evidence" title="The seven-day refresh token">
        <p>
          While the OAuth app is in testing mode, Google expires refresh tokens for external
          test users after seven days. This is documented behavior, not a bug, and it means a
          working setup quietly stops working a week later. The symptom is a job that logs
          &ldquo;auth needed&rdquo; with no other context.
        </p>
        <p>Two responses, in order of preference:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Publish the consent screen.</strong> Moving the app from testing to
            production removes the seven-day expiry. For personal use with sensitive scopes
            Google may require verification, which is heavy for a single-user tool; an
            unverified published app still works but shows a warning at consent time.
          </li>
          <li>
            <strong>Reauthorize weekly.</strong> Rerun the auth commands on a schedule. It is
            tedious but honest, and it is the correct choice if you are not ready to own a
            published OAuth app.
          </li>
        </ul>
        <p>
          Either way, treat token expiry as an expected state, not an incident. A scheduled
          job should detect it, report it clearly, and stop, rather than retrying into a rate
          limit or a half-authorized session.
        </p>
      </NoteSection>

      <NoteSection n="05" label="Verification" title="Restart, then ask what the agent can see">
        <p>
          MCP servers are loaded when the client starts. After tokens are written, the running
          session still has the old, empty tool set, so the client is restarted before anything
          is validated. This one step accounts for a surprising share of &ldquo;it is
          configured but nothing works&rdquo;.
        </p>
        <p>After restart, verification is a capability check rather than a smoke test:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Ask the agent to list the tool names it can see. They should include{' '}
            <code className="font-mono text-[13px]">google_gmail_*</code> and{' '}
            <code className="font-mono text-[13px]">google_calendar_*</code>.
          </li>
          <li>
            Run a read-only routine, such as a morning briefing that summarizes the inbox and
            today's events.
          </li>
          <li>
            Attempt a write in a sandboxed way, and confirm it prompts for approval instead of
            executing.
          </li>
        </ul>
        <p>
          The last check is the one that matters. Reading proves the OAuth flow works.
          Prompting on write proves the guardrail is in the path and not just in a policy
          document.
        </p>
      </NoteSection>

      <NoteSection n="06" label="Limits" title="What remains unproven">
        <p>
          This is a single-workstation setup with a single user, and the approval gate is only
          as strong as the client&rsquo;s permission configuration and the agent&rsquo;s
          willingness to respect it. We have verified that writes prompt in this
          configuration. We have not audited every code path that could reach a write tool,
          and prompt-based gating is not a security boundary in the formal sense: a
          sufficiently confused or adversarial model, or a tool-call chain the client does not
          surface, could still slip past a human who approves too quickly.
        </p>
        <p>
          The seven-day expiry behavior is Google&rsquo;s documented policy for testing-mode
          external apps and can change. The token file permissions depend on the helper&rsquo;s
          umask and must be rechecked after upgrades, since a new package version can rewrite
          files with different defaults. Nothing here has been independently reproduced on
          Linux or in CI, where directory ownership and umask differ.
        </p>
      </NoteSection>

      <div className="border border-outline-variant p-6">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-on-surface-variant">
          Sources &amp; further reading
        </p>
        <ul className="space-y-2 font-mono text-[12px] text-on-surface-variant">
          <li>Google Cloud OAuth consent screen documentation (testing mode, test users, token expiry)</li>
          <li>Google Identity: OAuth 2.0 for desktop and loopback applications</li>
          <li>@gongrzhe/server-gmail-autoauth-mcp (v1.1.11) and @gongrzhe/server-calendar-autoauth-mcp (v1.0.2)</li>
          <li>Internal setup notes and session journal, December 11, 2026</li>
        </ul>
      </div>
    </NoteShell>
  )
}
