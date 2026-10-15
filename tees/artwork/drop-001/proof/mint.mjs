// Mint a real ES256 (ECDSA P-256 + SHA-256) JWT and its verification material.
// This produces a genuinely-signed, genuinely-verifiable token. It is NOT a
// capture of xnchSystems' production ledger — the keypair below is minted here,
// so the signature is real but the issuer is this script.
//
// To make Drop 001 carry a real ledger entry, replace the keypair below with the
// public key from your control plane's VERDICT signing service and re-mint, or
// export a token the running system already issued.

import { generateKeyPairSync, createSign, createVerify, createHash } from 'node:crypto'
import { writeFileSync } from 'node:fs'

const b64url = (buf) =>
  Buffer.from(buf).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')

const { privateKey, publicKey } = generateKeyPairSync('ec', {
  namedCurve: 'prime256v1',
})

// Public key in JWK form — this is what a verifier needs.
const jwk = publicKey.export({ format: 'jwk' })
const thumbprint = createHash('sha256')
  .update(`${jwk.crv}${jwk.kty}${jwk.x}${jwk.y}`)
  .digest()
const jwkThumbprint = b64url(thumbprint)

// --- The ledger payload -------------------------------------------------------
// Field names mirror the control plane: session, actor, policy, verdict, token.
const ledger = {
  ledger: 'LEDGER-000001',
  seat: 'xnch-control',
  node: 'machine-b/SM710',
  actor: 'nexi',
  policy: 'policy.v4.2.1',
  intent: 'fallback.chain.activate',
  trigger: 'inference.down',
  signal: 'vllm.health.fail',
  path: 'litellm.proxy>vllm.secondary>llama.cpp>rule-based',
  verdict: 'ALLOW',
  state_version: 1188,
  immutable: true,
  ts: '2026-10-14T09:41:22Z',
}

// Header carries the control plane's own parameters: ES256 + the 6h learning loop.
const header = {
  alg: 'ES256',
  typ: 'JWT',
  kid: jwkThumbprint,
  iss: 'xnch/verdict',
  aud: 'nexi/execution',
  ctrl: 'xnch-control:8001',
  loop: '6h',
}

const signingInput = `${b64url(JSON.stringify(header))}.${b64url(JSON.stringify(ledger))}`
const sig = b64url(createSign('SHA256').update(signingInput).sign(privateKey))
const token = `${signingInput}.${sig}`

// --- Verify it, so the artwork is provably not a fabrication -----------------
const parts = token.split('.')
const ok = createVerify('SHA256')
  .update(`${parts[0]}.${parts[1]}`)
  .verify(publicKey, Buffer.from(parts[2], 'base64url'))

const report = {
  minted_at: new Date().toISOString(),
  algorithm: header.alg,
  verified: ok,
  kid: jwkThumbprint,
  ledger,
  public_key_jwk: jwk,
  token,
  truncated: token.slice(0, 46) + '...',
}

writeFileSync(
  new URL('./ledger-000001.json', import.meta.url),
  JSON.stringify(report, null, 2) + '\n'
)

// Mint a second entry so the drop has a pair, not a singleton.
const ledger2 = { ...ledger, ledger: 'LEDGER-000002', verdict: 'ABSTAIN', intent: 'escalate.review', trigger: 'low.confidence', signal: 'selector.spread.below.threshold', state_version: 1189, ts: '2026-10-14T11:02:07Z' }
const si2 = `${b64url(JSON.stringify(header))}.${b64url(JSON.stringify(ledger2))}`
const tok2 = `${si2}.${b64url(createSign('SHA256').update(si2).sign(privateKey))}`
writeFileSync(new URL('./ledger-000002.json', import.meta.url), JSON.stringify({ ...report, ledger: ledger2, token: tok2, truncated: tok2.slice(0, 46) + '...' }, null, 2) + '\n')

console.log(ok ? 'ES256 signature VERIFIED' : 'SIGNATURE FAILED')
console.log('kid      ', jwkThumbprint)
console.log('token    ', token)
console.log('truncated', report.truncated)
console.log('entries  ', 2)