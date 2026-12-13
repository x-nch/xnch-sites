import { NoteShell, NoteSection } from '@/components/note/NotePage'

const PATTERNS: Array<[string, string, string, string]> = [
  ['asyncio', '496', '116', 'queues, tasks, locks, timeouts, gather'],
  ['getattr dispatch', '89', '37', 'MCP handlers, bridge pool, app-state access'],
  ['subprocess', '78', '24', 'executor, filesystem tools, TTS, process supervision'],
  ['importlib', '60', '22', 'mostly test fixtures; three production sites'],
  ['os.environ', '63', '31', 'service configuration'],
  ['threading', '19', '7', 'locks around the embedded graph and audit writes'],
]

export default function Page() {
  return (
    <NoteShell
      eyebrow={"Notes / Systems Engineering"}
      title={"Before Rust: A Contract-First Audit of a 60k-Line Agent Platform"}
      date={"December 13, 2026"}
      readTime={"~10 min read"}
      abstract={"What a contract-first audit of a two-host, 60k-line Python agent platform found, and why five constructs became redesigns before any Rust was written."}
    >
      <NoteSection n="01" label="Context" title="The migration begins with an inventory, not a compiler">
        <p>
          Agent platforms accumulate Python faster than they accumulate operational discipline.
          FastAPI, Pydantic, LangGraph, LiteLLM, and the MCP SDK make it cheap to build an
          agentic system and expensive to operate one. The cost arrives later, as a virtual
          environment per daemon, module-path coupling between packages, untyped payloads that
          escape static checking, and embedded databases that constrain process topology.
        </p>
        <p>
          The system we audited is a production two-host agentic control plane on a trusted
          LAN: roughly 60,000 lines of Python. The control-plane gateway alone is 25,608 lines
          across 203 files and serves 64 routes from 16 routers. The decision engine (nexi) is
          11,865 lines across 94 files, the MCP bridge 5,235 lines across 69, and the staff
          orchestration service 2,076 lines across 31, alongside memory and storage code,
          context and retrieval daemons, and a scraper. Test code is included in those counts;
          the production surface is roughly half, on the order of 30,000 to 35,000 lines.
        </p>
        <p>
          One host carries the control plane, memory, and observability; the other runs the
          decision engine and GPU inference. The GPU stack and vLLM are deliberately out of
          scope: they are ML-bound and already isolated behind HTTP.
        </p>
        <p>
          The migration thesis is not that Rust is faster. No performance claim has been made
          or measured. The thesis is that explicit contracts and static types remove entire
          classes of operational failure, and that the only honest way to get there is to
          first write down what the system actually promises. This note is about that audit
          and the blueprint that followed from it, before any Rust was written.
        </p>
      </NoteSection>

      <NoteSection n="02" label="Method" title="Evidence over recall, and a corpus instead of prose">
        <p>
          Three read-only workstreams ran in parallel over the same repository snapshot: a
          Python dependency and pattern audit, an infrastructure and provisioning audit, and
          a cross-host contract audit. Every load-bearing claim, host roles, dependency
          lists, unit start commands, service inventory, was then spot-verified by reading
          the cited file directly.
        </p>
        <p>
          Three rules governed the work. <em>Evidence over recall</em>: no claim without a
          file reference. <em>No secret values</em>: environment variable names only, never
          contents. <em>Quantify</em>: pattern counts come from repository-wide searches, not
          impressions. The discipline immediately paid for itself. Checked-in configuration
          turned out to be internally inconsistent about the network address plan, with unit
          files and scripts disagreeing with live environment notes. Addresses were therefore
          reclassified as unresolved configuration rather than constants, which is a finding
          about the system, not a footnote.
        </p>
        <p>
          The contract audit produced something more useful than a diagram: a golden corpus.
          Request and response pairs are recorded from the running Python services, then
          canonicalized (sorted keys, normalized timestamps and identifiers) so that a Rust
          implementation can be diffed against them byte-for-byte after normalization. Two
          further layers sit beside it: JSON Schema generated from Pydantic on one side and
          from the Rust types on the other, diffed in CI, and byte-level tests for
          server-sent events, including framing and the terminating sentinel. Prose contracts
          drift; recorded ones fail loudly.
        </p>
      </NoteSection>

      <NoteSection n="03" label="Findings" title="The estate is less dynamic than Python usually is">
        <p>
          Repository-wide searches quantified the constructs that most affect a port. Counts
          include tests.
        </p>
        <div className="overflow-x-auto border border-outline-variant">
          <table className="w-full text-left font-mono text-[12px]">
            <thead>
              <tr className="bg-surface-container-low uppercase tracking-[0.1em] text-on-surface-variant">
                <th className="px-4 py-3 font-medium">Pattern</th>
                <th className="px-4 py-3 font-medium">Matches</th>
                <th className="px-4 py-3 font-medium">Files</th>
                <th className="px-4 py-3 font-medium">Where it lives</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {PATTERNS.map(([p, m, f, n]) => (
                <tr key={p}>
                  <td className="px-4 py-3 text-on-surface">{p}</td>
                  <td className="px-4 py-3 text-on-surface-variant">{m}</td>
                  <td className="px-4 py-3 text-on-surface-variant">{f}</td>
                  <td className="px-4 py-3 text-on-surface-variant">{n}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          The notable result is what is absent: no multiprocessing, no concurrent.futures, no
          builtin eval or exec, and no production monkey-patching. The estate is less dynamic
          than typical Python, which means the hard problems concentrate in a few known
          places instead of spreading everywhere. Untyped payloads are the counterweight:
          non-test <code>Any</code> occurrences number 495 in the gateway, 197 in the MCP
          bridge, 116 in the engine, and 5 in the staff service, and
          <code>dict[str, Any]</code> crosses nearly every boundary.
        </p>
        <p>
          Concurrency differs per service, and that matters more than the pattern counts.
          The gateway is asyncio-first with thread offloads and locks around the embedded
          graph, including blocking graph calls reachable from async routes. The engine mixes
          async handlers with synchronous Redis clients and blocking subprocess calls. The
          staff service runs a synchronous agent graph inside FastAPI&apos;s threadpool. The
          MCP bridge is pure asyncio. Rust does not preserve these distinctions: tokio
          punishes blocking in async uniformly, regardless of which Python pattern was the
          source.
        </p>
        <p>
          The audit also catalogued ten implicit assumptions and latent defects that any
          migration must preserve or deliberately fix. Three are defects rather than
          architecture: a web-search proxy pointed at the wrong service, an executor URL
          default defeated by an empty settings value, and workflow-step endpoints that the
          engine calls but the current gateway checkout does not expose. Two more are
          structural hazards: an embedded single-writer graph database with two possible
          writers, and no intra-LAN TLS. The protocol&apos;s rule is to preserve behavior
          first, then fix defects in separate, tested changes.
        </p>
      </NoteSection>

      <NoteSection n="04" label="Redesigns" title="Five constructs have no idiomatic 1:1 mapping">
        <p>
          The audit reclassified five constructs from port to redesign. Each is a place where
          the Python library is valuable precisely because of its dynamic behavior, and where
          a direct translation would import the dynamism without the convenience.
        </p>
        <p>
          <strong>Agent-graph engine.</strong> LangGraph has no Rust equivalent. The plan is a
          small typed engine: state is a single value behind a
          <code>Serialize + DeserializeOwned</code> enum, nodes are async functions, edges are
          match arms, and an interrupt is an ordinary outcome rather than an exception.
          Checkpoints are rows of thread id, checkpoint id, parent id, state, metadata, and
          creation time; resume selects the latest row for a thread inside a transaction and
          appends a new one, preserving replay semantics. Interrupts are persisted, not held
          in memory, so a restart does not lose a pending approval, and replaying the same
          decision is idempotent. The semantics are recovered test-first from recorded Python
          traces, not assumed.
        </p>
        <p>
          <strong>LLM routing.</strong> LiteLLM and LangChain are not ported. The target is a
          provider trait with OpenAI-compatible adapters, a TOML routing table, tower-based
          retry and fallback, and an SSE streaming parser. The LiteLLM container remains as
          third-party infrastructure during migration, so contracts can be switched one at a
          time.
        </p>
        <p>
          <strong>MCP tool schemas.</strong> The official Rust MCP SDK handles the protocol,
          and child servers run in a supervised process pool. Tool schemas are discovered at
          runtime from remote servers, so they stay dynamic (<code>serde_json::Value</code>)
          at the bridge boundary and become typed structs inside. The boundary is the one
          place where dynamic is the correct answer.
        </p>
        <p>
          <strong>Dynamic RPC surface.</strong> The memory client turns any attribute name
          into a remote call through <code>__getattr__</code>. The replacement is an explicit
          trait, with a macro generating the roughly forty remote methods from a single
          manifest. Call sites keep their ergonomics; the surface becomes statically checked.
        </p>
        <p>
          <strong>Embedded graph storage.</strong> The graph database is C++ with a
          single-writer embedded model. It is hidden behind a <code>GraphStore</code> trait
          with three candidate implementations: FFI to the C API, an embedded Rust graph
          engine, or a thin Python sidecar. That keeps the choice reversible. The Python
          thread lock becomes a single-owner actor: one blocking thread owns the connection,
          commands arrive over a channel, and replies return on dedicated reply channels. If FFI is
          chosen, unsafe code stays confined to one wrapper crate.
        </p>
      </NoteSection>

      <NoteSection n="05" label="Deployment" title="musl first, rustls only, one binary per service">
        <p>
          The target is a single Cargo workspace with a dependency-ordered crate graph: pure
          shared types first, then infrastructure, then engines, then service binaries. The
          dependency order is also the implementation order, which is also the cutover order,
          so shared types are contract-tested before any service exists.
        </p>
        <p>
          The default target triple is <code>x86_64-unknown-linux-musl</code> for pure-Rust
          binaries: fully static, no glibc coupling, one file per service. A per-crate GNU
          exception remains for binaries that link C++ until those dependencies move behind
          HTTP. TLS is rustls-only, which eliminates the classic musl/OpenSSL linking failure
          entirely; the blueprint treats that as the single biggest de-risker for static
          linking.
        </p>
        <p>
          Each binary gets one hardened systemd unit with readiness notification, no new
          privileges, a private temporary directory, strict filesystem protection with a
          single writable state path, restricted address families, and system-call filtering.
          Configuration moves to declarative TOML validated at startup, with secrets kept in
          environment files rather than TOML. What disappears is the interesting part: the
          per-service virtual environments and uvicorn entrypoints, the PYTHONPATH juggling,
          pip installs at boot, and the curl-based maintenance jobs.
        </p>
        <p>
          What stays Python is deliberate: vLLM, the training stack, the security ML stack,
          voice initially, and every third-party container. The migration moves the control
          plane, not the models.
        </p>
      </NoteSection>

      <NoteSection n="06" label="Cutover" title="A unit swap, not a data migration">
        <p>
          Implementation is bottom-up across seven phases: contracts and CI, shared types,
          leaf services, the engine, memory and storage, gateway route slices in dependency
          order, then infrastructure. Before every unit swap sits a shadow-test gate. The
          recorded corpus is replayed against the Rust binary on an alternate port and
          responses are diffed. Stateful services run against a database or graph snapshot,
          never the live graph file. Only stateless services mirror live traffic. Latency and
          memory are compared at twice the recorded concurrency, the candidate soaks for 72
          hours, and dependency failures are injected to compare timeout and retry behavior
          against Python.
        </p>
        <p>
          The gates are the same for every service: full contract parity or owner-approved
          diffs, zero policy divergences on an adversarial matrix, p99 no worse than Python,
          resident memory no worse after soak, identical timeout and retry behavior, a clean
          72-hour soak with no blocking in async, and a rehearsed rollback. Cutover itself
          changes one line in a systemd unit. The Python unit stays installed but masked, so
          rollback is always a unit swap, with a target under five minutes, because the first
          Rust phase is bug-for-bug compatible with existing schemas and JSON. The only
          irreversible step, deleting virtual environments, is deferred until every service
          has survived a soak.
        </p>
        <p>
          The first candidate is the capability sidecar: two routers, an internal auth header, no
          database, and an execution boundary where explicit types pay off. Its capture
          matrix includes allowed and denied commands, path traversal and symlink escapes for
          each filesystem verb, missing and wrong tokens, and malformed bodies. The Rust
          implementation then runs against those fixtures on a shadow port, the existing
          Python test suites run against both implementations, divergences are either fixed
          or documented as approved behavior changes, and the rollback drill is timed and
          recorded.
        </p>
        <p>
          The effort envelope is an estimate, not a measurement. At roughly 30,000 to 35,000
          production lines and a verified throughput of 100 to 200 lines per agent-day
          (code, compile, corpus test, review), the job is on the order of 1,500 to 2,500
          engineer-hours. Serial gates, shared types before services, review bandwidth, and
          soak time, bound the calendar to four to seven months elapsed, or two to three
          months with aggressive scope cuts. Parallel agents do not fix that: they address
          code production, and the estimate is dominated by verification and cutover.
        </p>
      </NoteSection>

      <NoteSection n="07" label="Limits" title="What remains unproven">
        <p>
          No production Rust code exists. The five redesign decisions are argued, not
          measured; their real cost will only appear during implementation. The audit was
          performed by LLM agents with spot verification, not exhaustive human reading of
          60,000 lines, so counts can be off by a few occurrences. It is one system, one
          team, one hardware set: the contract taxonomy should generalize, the numbers
          should not.
        </p>
        <p>
          Several open questions could still move the plan: which network address scheme is
          authoritative, whether a usable Rust binding for the graph database exists, whether
          known contract defects are preserved or fixed during migration, whether the staff
          service is in scope, and whether the LiteLLM container is eventually replaced or
          kept. No performance claim has been made, and the effort estimate carries wide
          error bars. The blueprint&apos;s value is narrower and checkable: it specifies the
          contracts, mappings, risks, and phases precisely enough that the first line of Rust
          has something exact to be wrong against.
        </p>
      </NoteSection>

      <div className="border border-ink/12 p-6">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50">
          Sources &amp; further reading
        </p>
        <ul className="space-y-2 font-mono text-[12px] text-ink/70">
          <li>
            XNCH Engineering, <span className="text-ink">Migrating a Two-Host Agentic Control Plane from Python to Rust</span>, research paper, December 2026.
          </li>
          <li>
            XNCH, <span className="text-ink">Rust Migration Blueprint</span>, internal audit and blueprint, December 12, 2026.
          </li>
          <li>
            <span className="text-ink">Rusting Volatility: Python to Rust forensics</span>, DOI 10.1016/j.fsidi.2026.302129.
          </li>
          <li>
            <span className="text-ink">Migrating Code At Scale With LLMs At Google</span>, DOI 10.1145/3696630.3728542.
          </li>
          <li>
            <span className="text-ink">GraphBit: Rust-engine agent DAGs</span>, arXiv:2605.13848; <span className="text-ink">Stop Means Stop / SOUNDGATE</span>, arXiv:2607.14166.
          </li>
        </ul>
      </div>
    </NoteShell>
  )
}
