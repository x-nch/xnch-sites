// Standalone verifier — run any time to re-prove the token on the shirt.
//   node verify.mjs                 verifies the imported ledger-000001
//   node verify.mjs <token-file>    verifies any token you pass
//
// Needs proof/public-jwk.json (JWK form) or proof/public.pem (PEM form).
// Publishing this public key at x-nch.com is what makes "VERIFY AT" true.

import { readFileSync, existsSync } from 'node:fs'
import { createPublicKey, createVerify, createHash } from 'node:crypto'

const HERE = new URL('./', import.meta.url)

function loadKey() {
  const jwk = new URL('./public-jwk.json', HERE)
  const pem = new URL('./public.pem', HERE)
  if (existsSync(jwk)) {
    const j = JSON.parse(readFileSync(jwk, 'utf8'))
    return { key: createPublicKey({ key: j, format: 'jwk' }), source: 'public-jwk.json', jwk: j }
  }
  if (existsSync(pem)) {
    return { key: createPublicKey(readFileSync(pem, 'utf8')), source: 'public.pem' }
  }
  return null
}

const arg = process.argv[2]
let token, meta = {}
if (arg) {
  const raw = readFileSync(arg, 'utf8').trim()
  try { token = JSON.parse(raw).token } catch { token = raw }
} else {
  const l = new URL('./ledger-000001.json', HERE)
  if (!existsSync(l)) {
    console.error('No ledger-000001.json. Run: node import.mjs <token-file>')
    process.exit(1)
  }
  meta = JSON.parse(readFileSync(l, 'utf8'))
  token = meta.token
}

const k = loadKey()
if (!k) {
  console.error('No public key found. Put your control plane\'s key at proof/public-jwk.json')
  console.error('  (JWK)  or  proof/public.pem  (PEM)')
  process.exit(1)
}

const [h, p, s] = token.split('.')
const header = JSON.parse(Buffer.from(h, 'base64url').toString())
const payload = JSON.parse(Buffer.from(p, 'base64url').toString())

let ok = false
try {
  ok = createVerify('SHA256').update(`${h}.${p}`).verify(k.key, Buffer.from(s, 'base64url'))
} catch (e) {
  console.error('Verification error:', e.message)
}

const thumb = k.jwk
  ? createHash('sha256').update(`${k.jwk.crv}${k.jwk.kty}${k.jwk.x}${k.jwk.y}`).digest('base64url')
  : 'n/a'

console.log('key       ', k.source)
console.log('alg       ', header.alg)
console.log('kid       ', header.kid ?? '(none in header)')
console.log('thumbprint', thumb)
// Prefer the normalised value written by import.mjs; fall back to the raw payload.
const shown = meta.ledger?.verdict ?? payload.verdict ?? payload.outcome ?? payload.result
console.log('verdict   ', shown ?? '(not found — check FIELD_MAP)')
console.log('issuer    ', header.iss ?? '(none)')
console.log()
console.log(ok ? '✓ SIGNATURE VALID' : '✗ SIGNATURE INVALID')
console.log()
console.log('token     ', token)

if (!ok && header.kid && thumb !== 'n/a' && header.kid !== thumb) {
  console.log('\nNote: header kid does not match this key\'s thumbprint.')
  console.log('Either the wrong key is loaded, or the kid was minted from a different one.')
}