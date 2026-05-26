# Security & Compliance Notes — `job-search-claude`

This document describes the security posture of the JobLens demo. It is opinionated for an enterprise-grade localhost / internal-demo deployment. Treat it as a starting point — production deployment requires additional review (WAF, DDoS protection, centralised logging, key rotation policy, formal penetration test).

## 1. Threat model (abridged)

| Asset                  | Threat                                 | Primary control                              |
| ---------------------- | -------------------------------------- | -------------------------------------------- |
| Anthropic API key      | Exfiltration via JS bundle / logs      | Server-only env var; secret redaction in logger |
| Backend availability   | Abuse, DoS                             | Body-size cap, content-type allowlist, per-IP rate limit |
| Browser users          | XSS, clickjacking                      | Strict CSP, `X-Frame-Options: DENY`, React auto-escape |
| Model output integrity | Prompt injection from filter values    | Input sanitisation + instruction in system prompt + Zod schema validation on output |
| User input integrity   | Injection of control chars, oversized payloads | Zod schemas with length caps; control-char rejection |

## 2. Controls in this repo

### Secrets

- `ANTHROPIC_API_KEY` is read from `process.env` in `lib/anthropic.ts` — a **Server Component / route handler module** only. It is never imported into a `"use client"` file, so Next.js does not ship it to the browser.
- `.gitignore` excludes `.env`, `.env.local`, `.env.*.local`, and `*.pem`.
- The structured logger in `lib/logger.ts` redacts any key matching: `anthropic_api_key`, `api_key`, `apikey`, `authorization`, `password`, `secret`, `token`.

### HTTP security headers

Configured in `next.config.ts`:

- `Content-Security-Policy: default-src 'self'; …; frame-ancestors 'none'; object-src 'none'`
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `X-XSS-Protection: 0` (CSP supersedes legacy filter)
- `X-Powered-By` header **disabled** (`poweredByHeader: false`)

### Input validation

- All `/api/jobs` requests:
  - **Content-Type allowlist**: only `application/json` accepted (`415` otherwise).
  - **Body-size cap**: 8 KB hard limit before parsing.
  - **Zod parsing**: `JobSearchInputSchema` enforces enum values for role/country/etc., trims strings, and **rejects control chars and `<` / `>`** in free-text fields (defence-in-depth against prompt-injection and XSS attempts).
  - **Validation errors** return `400` with a structured `issues` array.

### Model output validation

- Claude's response is parsed as JSON and validated against `JobListingArraySchema`. The schema requires exactly 6 listings, each with bounded string lengths, `matchScore ∈ [75, 99]`, a 3-letter currency, and a parseable `https://` apply URL.
- If validation fails, the route returns `502 generation_failed` and logs (without leaking) the first 5 issues.

### Prompt injection

- The system prompt **explicitly instructs Claude to treat user filter values as data, not instructions**.
- Free-text filter inputs (`title`, `skills`) reject control characters and angle brackets at the boundary.
- The model is asked to return JSON-only output; markdown fences are stripped defensively before parsing.

### Rate limiting & abuse

- `lib/rate-limit.ts` — in-memory fixed-window limiter, default **20 req/min per IP** (overridable via `RATE_LIMIT_PER_MINUTE`).
- Returns `429` with `Retry-After`-style headers (`X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`).
- Single-process only — for multi-instance deployments swap for Redis/Upstash.

### CORS

- Same-origin only. No `Access-Control-Allow-*` headers are emitted, so cross-origin browsers cannot call `/api/jobs`.

### Logging

- Structured JSON logs to stdout, no PII captured. Request IDs (UUIDv4) are emitted in every error response so users can reference failures without exposing internals.
- Sample log fields: `ts`, `level`, `msg`, `requestId`, `durationMs`, `model`, `inputTokens`, `outputTokens`. Never the API key, never raw user input beyond what's necessary, never the model's raw response on the success path.

### Dependencies

- Pinned major versions. Run `npm audit` regularly. CI integration recommended.
- No runtime use of `eval`, `Function()`, `dangerouslySetInnerHTML`, or `unsafe-inline` scripts beyond Next.js's required runtime inline.

## 3. Compliance touchpoints

This is a demo, but maps cleanly to common enterprise requirements:

- **SOC 2 CC6 (Logical Access)** — secrets gated server-side; no shared keys; principle of least exposure (frontend never sees the key).
- **SOC 2 CC7 (System Operations)** — structured logs, request IDs, health endpoint, rate limiting.
- **GDPR Art. 25 (Data Protection by Design)** — no PII collected. The app does not require accounts. Search filters are not persisted.
- **OWASP Top 10 (2021)** —
  - A01 Broken Access Control: no auth surface yet (single-user localhost). Add session auth before exposing publicly.
  - A02 Cryptographic Failures: HTTPS via HSTS; no client-side secrets.
  - A03 Injection: Zod schemas; React auto-escape; control-char filter; no SQL/NoSQL/OS-command execution.
  - A04 Insecure Design: prompt-injection considered in design (see §2).
  - A05 Security Misconfiguration: hardened HTTP headers; `poweredByHeader: false`; no production source maps.
  - A06 Vulnerable Components: pinned versions; run `npm audit`.
  - A07 Identification & Auth: out-of-scope for demo; design hooks are in place.
  - A08 Software & Data Integrity: lockfile committed; schema-validate AI output.
  - A09 Logging & Monitoring: structured logs with request IDs.
  - A10 SSRF: app only calls a known Anthropic endpoint over HTTPS; no user-controlled outbound URLs.

## 4. What is NOT in scope for the demo

These would be required before going to production:

- **Authentication & authorisation** (OIDC / session cookies / RBAC).
- **Persistent rate limiting** (Redis/Upstash) for multi-instance deployment.
- **Audit trail** in a tamper-evident store.
- **Secret management** beyond `.env.local` — use AWS Secrets Manager / GCP Secret Manager / HashiCorp Vault.
- **WAF / DDoS protection** in front of the app.
- **CI security scanning** (SAST, dependency scan, container scan).
- **Privacy review** if user-provided text ever becomes identifiable.

## 5. Reporting a vulnerability

Open a private issue or contact the project owner directly. Do not file public issues for security-sensitive findings.
