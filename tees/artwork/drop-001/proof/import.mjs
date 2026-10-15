// ROUTE A — import a verdict your system actually issued.
//
// Usage:
//   node import.mjs <file-with-token>          (a .jwt file, or a JSON with .token)
//   cat token.txt | node import.mjs -
//
// Then place your control plane's public key at proof/public-jwk.json, and run:
//   node verify.mjs
//
// The importer normalises your real payload into the shape build.mjs expects.
// Field names WILL differ between your ledger and mine — edit FIELD_MAP once.

import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { createPublicKey, createVerify } from 'node:crypto'

// --- FIELD MAP ----------------------------------------------------------------
// Left  = key in YOUR ledger payload.  Right = key the artwork expects.
// Set the left side to null to hardcode a value instead.
const FIELD_MAP = {
  ledger: 'decision_id',
  seat: 'control_seat',
  node: 'hardware',
  actor: 'requester',
  policy: 'policy_ref',
  intent: 'action',
  trigger: 'cause',
  signal: 'detail',
  path: 'fallback_path',
  verdict: 'outcome',
  state_version: 'ver',
  immutable: 'sealed',
  ts: 'at',
}

// Values your ledger may not carry, but the artwork still needs.
const OVERRIDES = {
  // e.g. immutable: () => true,
}

const pick = (payload, key) => {
  const mine = FIELD_MAP[key]
  if (!mine) return undefined
  const v = payload[mine]
  return v === undefined || v === null ? undefined : v
}

const arg = process.argv[2]
if (!arg) {
  console.error('usage: node import.mjs <token-file|->')
  process.exit(1)
}

let raw = arg === '-' ? readFileSync(0, 'utf8') : readFileSync(arg, 'utf8')
raw = raw.trim()

// Accept a bare JWT, or a JSON that contains one.
let token
try {
  const j = JSON.parse(raw)
  token = j.token ?? j.jwt ?? j.access_token ?? j.execution_token ?? j.verdict_token
  if (!token && Array.isArray(j)) token = j[0]?.token
} catch {
  token = raw
}
if (typeof token !== 'string' || token.split('.').length !== 3) {
  console.error('Could not find a three-part JWT.')
  console.error('Expected a bare token, or JSON with one of: token / jwt / access_token / execution_token / verdict_token')
  process.exit(1)
}

// --- Decode -------------------------------------------------------------------
const [h, p, s] = token.split('.')
const header = JSON.parse(Buffer.from(h, 'base64url').toString())
const payload = JSON.parse(Buffer.from(p, 'base64url').toString())

console.log('header ', JSON.stringify(header))
console.log('payload', JSON.stringify(payload, null, 2).slice(0, 1200))

// --- Verify against your public key, if we have it ---------------------------
const keyPath = new URL('./public-jwk.json', import.meta.url)
let verified = false
let public_key_jwk = null

if (existsSync(keyPath)) {
  public_key_jwk = JSON.parse(readFileSync(keyPath, 'utf8'))
  try {
    const key = createPublicKey({ key: public_key_jwk, format: 'jwk' })
    verified = createVerify('SHA256').update(`${h}.${p}`).verify(key, Buffer.from(s, 'base64url'))
    console.log(`\nverify against public-jwk.json: ${verified ? 'PASS' : 'FAIL'}`)
  } catch (e) {
    console.error('\npublic-jwk.json present but unusable:', e.message)
    console.error('If your key is PEM, convert it to JWK first, or convert JWK to PEM and use verify-pem.mjs')
  }
} else {
  console.log('\nNo proof/public-jwk.json yet — signature NOT verified.')
  console.log('Save your control plane\'s public key there (JWK form) and re-run verify.mjs.')
}

// --- Normalise ----------------------------------------------------------------
const ledger = {}
const missing = []
for (const key of Object.keys(FIELD_MAP)) {
  let v = pick(payload, key)
  if (v === undefined && OVERRIDES[key]) v = OVERRIDES[key](payload)
  if (v === undefined) missing.push(key)
  else ledger[key] = v
}

// Verdict normalisation — the artwork prints ALLOW / ABSTAIN / BLOCK.
if (ledger.verdict) ledger.verdict = String(ledger.verdict).toUpperCase()

if (missing.length) {
  console.warn('\nMissing from payload (artwork would print "undefined"):')
  console.warn('  ' + missing.join(', '))
  console.warn('Fix by editing FIELD_MAP in import.mjs, or add an OVERRIDES entry.')
  console.warn('\nNot writing ledger-000001.json — a shirt must not print "undefined".')
  process.exit(1)
}

if (!ledger.ledger) ledger.ledger = 'LEDGER-' + String(ledger.state_version ?? 1).padStart(6, '0')

const out = {
  minted_at: new Date().toISOString(),
  source: 'route-a: imported from running control plane',
  algorithm: header.alg,
  verified,
  kid: header.kid ?? null,
  ledger,
  public_key_jwk,
  token,
  truncated: token.slice(0, 46) + '...',
}

const dest = new URL('./ledger-000001.json', import.meta.url)
writeFileSync(dest, JSON.stringify(out, null, 2) + '\n')

console.log('\nwrote proof/ledger-000001.json')
console.log('verified  ', verified)
console.log('kid       ', header.kid)
console.log('verdict   ', ledger.verdict)
console.log('on-shirt  ', out.truncated)

if (!verified) {
  console.log('\n⚠  Signature NOT verified. Pattern 01 remains a layout proof.')
  console.log('   Do not print. Supply proof/public-jwk.json and re-run.')
} else {
  console.log('\n✓ Signed by your control plane and fully mapped. Pattern 01 is production-ready.')
}