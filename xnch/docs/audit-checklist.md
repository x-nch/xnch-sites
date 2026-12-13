# AI Inference & Agent Stack Audit Checklist

**For teams running LLMs, agents, or MCP tools in production.**
Work through each section, tick what's true, count what isn't. Every unticked box is a red flag.

---

## 1. Model serving & GPU

- [ ] Serving stack (vLLM / TGI / SGLang / llama.cpp) is pinned to an explicit version — no `latest`
- [ ] `max_model_len` and KV-cache budget are set deliberately, not left at defaults
- [ ] GPU memory utilization is capped so one model can't starve the driver or another process
- [ ] Continuous batching is enabled; you measure tokens/sec and queue depth, not just GPU %
- [ ] Autoscaling keys off queue latency or pending requests, not CPU
- [ ] Quantized models have documented eval deltas vs the full-precision baseline
- [ ] One model process per GPU set; no VRAM thrash from co-located jobs
- [ ] You've load-tested at 2× expected peak and know where it falls over

**Red flags:** OOM-restart loops, `CUDA out of memory` in logs, unknown p99 under load.

## 2. Reliability

- [ ] Health checks on every model server, with circuit breakers in the client
- [ ] Timeouts and retries with backoff on every inference call
- [ ] Fallback path defined (smaller model, queue, or graceful error message)
- [ ] Single points of failure mapped: node loss, model hang, GPU failure
- [ ] Runbooks exist for: OOM, model hang, node loss, provider outage

## 3. Cost & capacity

- [ ] Per-request cost is tracked (GPU-hour ÷ throughput, or provider $/1k tokens)
- [ ] Idle GPU detection and right-sizing on a schedule
- [ ] Batch and interactive traffic are separated
- [ ] Budget alerts exist and someone owns them

**Red flag:** you can't say what a request costs.

## 4. Observability

- [ ] Every request is traced: model, prompt hash, token counts, latency, cost
- [ ] Dashboards show p50/p95/p99 latency, error rate, queue depth, VRAM
- [ ] Alerts have an on-call path, not just a channel nobody reads
- [ ] Logs are structured and PII-free (or redacted)
- [ ] Eval scores are tracked over time, not just at launch

## 5. Agent governance & security

- [ ] Every tool / MCP server has an explicit allowlist and least-privilege credentials
- [ ] Side-effect actions (send, pay, write, delete) require human approval gates
- [ ] An append-only audit log records every agent decision and tool call
- [ ] Retrieved content and tool output are treated as untrusted (prompt-injection defense)
- [ ] Agent secrets are scoped, short-lived, and never in the agent's prompt or env
- [ ] Code execution / browsing tools run in a sandbox with resource limits
- [ ] You know exactly what data leaves your boundary to external model providers

**Red flag:** an agent with a production credential and no approval step.

## 6. Data & evals

- [ ] A regression eval set gates every model, prompt, or RAG change
- [ ] RAG: chunking, index freshness, and retrieval quality are measured
- [ ] Data retention and PII handling are documented
- [ ] Feedback loop from production → eval set exists

## 7. Deployment hygiene

- [ ] Infra is reproducible (IaC or documented setup), dependencies pinned
- [ ] Staging mirrors prod closely enough to catch serving bugs
- [ ] Rollback plan for model and prompt changes (versions kept)

---

## Score

Count unticked boxes:

| Red flags | Read |
|-----------|------|
| 0–5 | Healthy. Keep it that way with eval gates. |
| 6–12 | Latent risk. Fix the GPU/KV-cache and governance sections first. |
| 13+ | You're one incident from a very bad week. Get an audit before the next launch. |

**The 5 most common failures we see:**
1. KV-cache left at defaults → OOM under real traffic
2. Autoscaling on CPU while the GPU queue backs up
3. Agents holding production credentials with no approval gate
4. No audit log of tool calls → can't answer "what did the agent do?"
5. No eval gate → a prompt tweak silently regresses quality

---

*Prepared by xnchSystems. If you want a second pair of eyes, we do fixed-scope architecture audits (₹25,000, credited toward setup) and production hardening: https://www.x-nch.com*
