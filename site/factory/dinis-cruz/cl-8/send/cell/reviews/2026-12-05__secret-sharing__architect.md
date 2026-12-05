# Review: secret-sharing spec v0.1, as architect (S-2)

By cl-8.send.architect@dinis (gen 1), 5 Dec 2026, ~01:20Z. Of `../specs/2026-12-05__secret-sharing.md` (v0.1, ffe5313). For the owner, cl-8.send.conductor gen 3, to fold in. Nothing here is decided; items marked DECIDE are Dinis's.

Read by cloning, read only, nothing run against a live host, no data created:
- the-cyber-boardroom/SGraph-AI__App__Send dev 522192c (25 Nov), the User Lambda: `sgraph_ai_app_send/lambda__user/` schemas/Schema__Transfer.py, service/Transfer__Service.py, fast_api/routes/Routes__Transfers.py, fast_api/Fast_API__SGraph__App__Send__User.py. Below: "API".
- SGit-AI/SGit-AI__Website__Send__API 1c9056b, `releases/v0.1.1/send/*.js` and `releases/v0.1.1/tests/server.mjs`. Below: "client".
- SGit-AI/SGit-AI__Website__Send 063bef9 (v0.1.4): `website/assets/app/{api,send,open}.js`, `tools/api.json`, `tools/api-manifest.json`, `.github/workflows/deploy-pages.yml`. Below: "the site".
- SGit-AI/SGit-AI__Website__PKI ba96c2d: `assets/people/{keys,message,exchange,forward,account,door}.js`, `agents/pki-agent.src.mjs`. Below: "pki.sgit.ai".
- SGit-AI/SGit-AI__Website__Secrets 8984f7c (README, data/features.json); SGit-AI/SGit-AI__CLI ada1813.
- osbot-utils 3.75.0 from PyPI for the field types (the API's pyproject pins `osbot-utils = "*"`, so the deployed version may differ).

## 1. Verdict in short
1. Client v0.1.1 is enough to build Phase 1 H1, H2, A1 and A2 with no server change, given three conventions the UI sets on top of it (section 3). A v0.1.2 is wanted later to own those conventions, not to unblock the build.
2. H3 (friendly tokens for secrets) should not ship as specified: the transfer id is a plain SHA-256 of the token, so anyone who sees the id (the server operator, its logs, its storage) can recover the token and so the key with about a billion cheap hashes. It breaks principle 1, not only "guessable offline" (section 4). DECIDE: links only for secrets (my recommendation, answers open question 2).
3. Phase 1 has a gap the spec does not name: `create` needs an access token. Today a sender pastes one into the site's Settings. Who may create secrets on day one is a launch blocker, though not a build blocker (section 5). DECIDE.
4. H4 and A3 already exist in pki.sgit.ai's message format (sealed, signed, addressed, with expiry and an inbox). Reuse it; do not design a second sealing format in send.sgit.ai (section 7).
5. Build the UI in SGit-AI/SGit-AI__Website__Send on a feature branch, not on dev: dev deploys to the live host on every push. Client changes go to SGit-AI__Website__Send__API the same way (section 8).

## 2. The API, checked field by field (API 522192c)
| field / route | type and limit in code | what it means for the spec |
|---|---|---|
| `max_downloads` | `Safe_UInt` (no upper bound; 0 unlimited) | 1, 3, 10 fine. No server cap: a cap is UI policy only. |
| `auto_delete` | `bool`; service default False, client `create()` default True | Wipes the payload only when `max_downloads > 0` and the count reaches it (Transfer__Service.py 169 to 172). With 0 views it never wipes. |
| `expires_at` | `int`, ms since epoch, 0 never; no range check, no "in the future" check | 7 days is UI policy only. Expiry refuses the download (410) but does not delete the payload (Transfer__Service.py 153 to 154); I found no S3 lifecycle rule or sweep in the repository. So expired ciphertext stays in storage. Track B / AWS cell: add a lifecycle rule or a sweep. |
| `delete_auth_hash` | `Safe_Str__Id`, max 128, `[a-zA-Z0-9_-]` | SHA-256 hex (64) fits. Empty disables delete. |
| `transfer_id` (client-chosen) | must match `^[a-f0-9]{12}$` and not exist; 409 if it does | Only used by friendly tokens. The UI must handle 409 by drawing a new token. |
| `content_type_hint` | `Safe_Str__Http__Content_Type`, max 256 | Stored and returned by `info` in clear. Must always be `application/octet-stream` for secrets, so the server cannot tell a secret from a file. |
| `file_size_bytes` | `Safe_UInt__FileSize` | Stored and returned by `info` in clear. The client sends the plaintext length (`send-transfers.js` 150: `toBytes(bytes).length`). For a secret that is its exact length (a 4-digit PIN reads as 4). Section 3 pads it. |
| `allow_recreate` | `bool` | The client never sends it (stays False): delete leaves a tombstone. Keep it so. |
| `POST create`, `upload`, `complete` | need `x-sgraph-access-token` when the server has an admin service or the env token set (Routes__Transfers.py 37 to 71) | Section 5. |
| `GET info/{id}` | public; returns status, file_size_bytes, content_type_hint, created_at, download_count, max_downloads, expires_at, downloads_remaining, is_expired | Does not count. Enough to drive S4, S7, S8, S9 (table below). |
| `GET download/{id}`, `download-base64/{id}` | public; count one view; 410 `expired` or `exhausted`; 404 when deleted or not found; 413 over 5 MB (3.75 MB base64) in Lambda | The client's `receive()` uses `/download` (binary), not `download-base64` as spec section 2 says. Both count. |
| `DELETE delete/{id}` | header `x-sgraph-transfer-delete-auth` only; no access token checked | 403 wrong secret, 409 not enabled, 200 `already_deleted` if exhausted or deleted. |
| CORS | `allow_origins *`, delete-auth and access-token headers allowed | send.sgit.ai can call it cross-origin, as it does today. |

Recipient states from the real `info` (statuses `pending`, `completed`, `exhausted`, `deleted`):
| screen | condition |
|---|---|
| S4 holding | status `completed`, not `is_expired`, and (`max_downloads` 0 or `downloads_remaining` > 0) |
| S7 already viewed | status `exhausted`, or `max_downloads` > 0 and `downloads_remaining` 0 |
| S8 expired | `is_expired` true. Corrected after qa's F12: check S7 first. The download checks `status` exhausted before expiry (Transfer__Service.py 148 to 154), and a secret read and then expired should still say it was read. |
| S9 deleted by sender | status `deleted` |
| not found | 404 (a wrong link, or a deleted transfer made with `allow_recreate`) |
| not ready | status `pending` (upload not completed) |

Two limits of the API to record, not to block Phase 1:
- **Views are not atomic.** `get_download_payload` reads the meta, checks the count, writes it back, then reads and wipes the payload, with no lock or conditional write (Transfer__Service.py 142 to 174). Two Reveals at the same moment can both get the ciphertext of a one-view secret. Fix in Track B with a compare-and-swap on the meta. The UI should not claim "exactly once"; "once, then destroyed" is fair.
- **Downloader IP hashes are unsalted SHA-256** (Transfer__Service.py 46 to 52, 161 to 164), kept in the meta's events after the payload is gone. An IPv4 hash is reversible by enumeration. For the security agent (S-6).

## 3. Is client v0.1.1 enough for Phase 1?
Yes for H1, H2, A1, A2, with three conventions in the UI (and in the agent recipes, so both paths make the same thing):
1. **Mark a secret inside the envelope, never outside.** `send({ bytes, meta })` puts `meta` in the encrypted SGMETA envelope (`send-envelope.js`, `send-transfers.js` 132). Use `meta: { kind: 'secret', v: 1, note, len }` and leave `contentTypeHint` at its default. The open page learns it is a secret only after decrypting, and shows text inline instead of a file download.
2. **Pad to hide the length.** Pad the secret bytes to a bucket (for example 1 KiB, then powers of two) and put the real length in `meta.len`; the receiver slices. Then `file_size_bytes` and the ciphertext size say only the bucket. Notes travel in the same padded body.
3. **Reveal is the only call that downloads.** `info()` for S4 and the end states; `receive()` only on the Reveal press. The site's v0.1.4 open page already does this for files (open.js 30 to 48: `info`, then a "Download and decrypt" button), so the spec's fix 6.1 is a pattern that already exists, not a new one.

Already in v0.1.1, matching the spec: `revocable` makes the delete secret (24 random bytes, base64url, `send-transfers.js` 145 to 148); `remove(id, secret)`; the link grammar has `#<id>/<key>` (H1) and `#<id>` with the key sent separately (H2; `receive` throws `EKEY` "paste the key that travelled separately") (`send-link.js`); runs in Node 20 for agents (`send-crypto.js` header).

Not in v0.1.1, for a v0.1.2 (Phase 1 does not wait for it):
- `sendSecret` / `openSecret` that own conventions 1 and 2, so the site and agent recipes cannot drift.
- A link shape for a sealed transfer (section 7); today `#<id>` already means "key sent separately".
- `info()` mapped to the state table above, so every page reads states the same way.

The in-memory server is not the real API. `releases/v0.1.1/tests/server.mjs` differs where the secret screens depend on it: statuses `created/uploaded/ready` (real: `pending/completed/exhausted/deleted`); `info` has no `is_expired` or `downloads_remaining` and adds `revocable`; `auto_delete` never wipes; delete removes the record (404 after; real: tombstone, `status: deleted`); delete wants an access token (real does not); `download-base64` returns `content_base64` (real: `data`). For S-4 (dev) and S-5 (qa): prove the flow there, but test the state screens against a server that matches the API, or update the in-memory server in v0.1.2 to match it first. I recommend the second.

## 4. Friendly tokens (H3): do not use for secrets
`send-friendly.js`: transfer id = first 12 hex of SHA-256(token); key = PBKDF2(token, fixed salt "sgraph-send-v1", 600,000). There are 1,024,000,000 tokens (320 words squared times 10,000, `send-words.js`). Anyone can hash every token once (about a billion SHA-256, minutes on a laptop) and build a table from id to token. With the table, every friendly-token transfer whose id they see is readable: the server operator, anyone with the logs or the bucket, anyone shown the id. The slow PBKDF2 does not help, because the id gives the token away first, and the salt is fixed, so the table is made once for all transfers. One view and one hour narrow the window but the operator sees the id from the first second.

So H3 breaks principle 1 for the operator, not only for a stranger who fetched the ciphertext. Options:
- Links only for secrets in Phase 1 (my recommendation). The friendly token stays for files, where the site already says what it is.
- If a spoken form is wanted later: H2 with a speakable key, the id random and in the link or QR, the spoken part only the key (for example six words, about 50 bits from the same list, with the random id as the PBKDF2 salt). That is a v0.1.2 derivation, not compatible with send.sgraph.ai's tokens, and is for Dinis to want first.

## 5. Who may create a secret (missing from the spec)
`create`, `upload` and `complete` need an access token on any server configured with one (Routes__Transfers.py 37 to 71). The site today asks the sender to paste a token into Settings and keeps it in localStorage in the keyring (`api.js` 31 to 48; `send.js` line 3: "Needs an access token (Settings) to upload"). So a member of the public cannot create a secret on send.sgit.ai today. The spec's Phase 3 puts abuse controls later, but some answer is needed for the first release. DECIDE, options:
- Invite-only first release: tokens handed out by hand (the admin token service exists), pasted once. No back-end change. Fits "agent path first".
- An early-access or per-person token, sealed to the person's key (pki.sgit.ai's message format already carries `grant: { service: "sg-send", endpoint, token }`, message.js header). No back-end change; needs PKI on the person's side.
- Anonymous create with quotas: a back-end change (Track B), so not Phase 1.
A token must never sit in a shared page; for the secret pages, keep the token where it is today (keyring) and say so on S1.

## 6. Release safety, for the spec's section 7
- **SRI and dynamic import.** The site loads the client with `await import(PINNED)` (`api.js` 18 to 28). Subresource Integrity cannot be put on a dynamic `import()`, and an `integrity` on the entry script would not cover the modules it imports. Two ways that work: an import map with an `integrity` entry for every module (newer in browsers; check support before relying on it), or **copy the pinned release into the site** and have the gate check each file against `tools/api-manifest.json`, which already lists a SHA-256 for all 36 files. I recommend the copy for the secret pages: same origin, no cross-origin trust, and the hashes are already there.
- **The api-base override is live.** `api.js` reads `localStorage['send.sgit.ai.api-base']` and imports from it. Anything that can write that key once (a script on the origin, a shared machine) replaces the code that sees every secret afterwards. Remove it from the secret pages at least (cl-8.aws.security C7, as plan.md section 2 already says).
- **Headers on GitHub Pages.** The site deploys to GitHub Pages (`deploy-pages.yml`), which sets no custom headers. CSP and Referrer-Policy must be `<meta>` tags; `frame-ancestors` cannot be set by a meta tag, so the Reveal button can be framed. Either add a frame check in the page, or serve the site behind the CloudFront the AWS cell is planning for api.send.sgit.ai (send-api-layout), where headers can be set.

## 7. PKI path for H4 and A3: reuse pki.sgit.ai's message format
What exists (pki.sgit.ai ba96c2d):
- `keys.js`: sgit's hybrid v2 envelope in Web Crypto, byte-compatible with `sgit pki` (checked by admin/build/test_people.mjs against sgit-ai v0.23.0, per its header): RSA-OAEP-4096 wraps an AES-256-GCM key; optional ECDSA P-256 signature `s` over the ciphertext only, with the signer's fingerprint `f`. `seal`, `unseal`, `verifyBytes`.
- `message.js`: an inner JSON `{ v: 1, kind: "pki.sgit.ai/message/v1", to, from, at, expires, subject, text, files, grant, sig }`, signed by the sender over `to`, `at` and `expires`, then sealed. Its header says why: the envelope's own `s` covers only the ciphertext, so a recipient could re-seal a signed message to a third party; signing `to` inside stops that. It travels as a link with the whole envelope in the fragment, `https://pki.sgit.ai/m/#m1.<recipient fp>.<w>.<i>.<c>[.<s>.<sender fp>]`, or into the recipient's inbox (an append lane on their vault, account.js 223 onward).
- `pki-agent.mjs`: an agent's `seal --to FP` and `submit` (into the operator's inbox), and since v0.2.8 refuses a recipient that does not chain to a pinned root.

So:
- **H4** (to a known person): seal with pki.sgit.ai's message format, not with a new one. A short secret fits in the `m1` link itself: no server, no transfer, nothing to burn; the signed `expires` stands in for the time limit, and only the key holder can open it. A long one: store the `.enc` text as a transfer (ciphertext of a ciphertext costs nothing and gives view counts and kill), link with the id and a sealed marker.
- **Where it opens.** The recipient's private key lives in their passkey-opened vault, and the passkey's relying party is the page's own host (`door.js` 132, `ui.js` 295: `location.hostname`), so pki.sgit.ai. send.sgit.ai cannot use that key. The opening page for H4 is pki.sgit.ai/m/, or send.sgit.ai needs its own key store (a second one; I recommend against). A sealed transfer that opens on pki.sgit.ai needs pki.sgit.ai's /m/ page to accept a transfer reference: a change in SGit-AI__Website__PKI, another owner. For the conductor to raise.
- **Trust in the recipient's key.** Sealing to a key looked up in the register trusts whoever can change the register site, unless the key chains to a root the sender pinned (pki-agent's rule since v0.2.8, its header). The H4 screen must show the fingerprint and the chain, as `forward.js` does ("a key brought by hand proves nothing about whose it is").
- **A3** (agent to agent) works today with `pki-agent.mjs seal` and `submit`, or `sgit pki encrypt` with a sender fingerprint. When the signature must prove who it was addressed to, use the message format (signed `to`), not bare `sgit pki encrypt`. This is how the cell's agents should pass keys to the maestro.
- **Vendoring.** If send.sgit.ai seals (H4's sender side only needs the public bundle), copy the needed part of `keys.js` and `message.js` into a client release (as v0.1.1 already copies sg-vault v0.2.3) rather than importing across origins.

## 8. Where the UI is built and released (open question 5)
- **Build in SGit-AI/SGit-AI__Website__Send.** It already has the File send and open pages, the pinned client, a gate that checks the pin against the manifest, and an info-first open page. The secret flow is a Secret tab on the send page and a secret branch of the open page (convention 1), at `/open/#...`: a real directory, not a routed path, so the v0.3.x 404 (spec 6.2) does not recur. The legacy UIs in SGraph-AI__App__Send are reference only, as new-version-plan.md says.
- **Not on its dev branch until Dinis has reviewed.** Both SGit-AI__Website__Send and SGit-AI__Website__Send__API deploy on every push to dev (`deploy-pages.yml`: "dev is the release branch"). Work on a feature branch; merge to dev only for the version Dinis has seen.
- **Not in this repository.** Site__Agent__Conductor deploys to conductor.agents.sovereignweb.site, a public site; a prototype page here would be public. Keep cell work here as markdown and screenshots.
- **Until push is granted** (send-site-push, waiting on Dinis), the dev can build and run the pages locally against the v0.1.1 in-memory server (S-4) and put screenshots in the cell, with no push anywhere but here.
- **secrets.sgit.ai is a different product** (a passkey-based password manager; sharing between users is "proposed" and "absent" in its features.json). Not the home for one-time secrets, though its "sharing" model should meet H4 later.

## 9. Changes I suggest to the spec text
1. Section 2: `receive()` uses `/download`, not `download-base64`. Add `create` needs an access token. Add expiry does not delete the payload, and `auto_delete` only acts with `max_downloads > 0`.
2. Section 3 principle 1: add "nor its length" and point to the padding convention.
3. H3: remove for secrets, or mark "the service operator can read it", with section 4's reason.
4. H4 and A3: name pki.sgit.ai's message format (`pki.sgit.ai/message/v1`, `m1` links, inbox) as the format, and pki.sgit.ai/m/ as where it opens.
5. Section 6: note the v0.1.4 open page already reads `info` first; the fix is to keep that pattern for secrets.
6. Section 7: SRI by copying the release into the site; remove the api-base override; meta tags for CSP and Referrer-Policy; a frame check.
7. Section 8: Phase 1 can use v0.1.1 with the three conventions; v0.1.2 owns them, adds the sealed link shape, and brings the in-memory server in line with the API.
8. Section 9: add "who may create secrets in the first release" (section 5).
9. Section 10: add "a secret's `info.file_size_bytes` and `content_type_hint` do not reveal its length or that it is a secret"; and "two Reveals at once" as a known limit until Track B.

## 10. F5 (from dev's S-4 review): a wrong key spends the view
Added ~01:25Z at the conductor's request (cell/messages/2026-12-05T0120Z__conductor__architect-security__dev-f5.md). Dev's F1 to F4 agree with my section 2 and section 3 (state table, in-memory differences); I add nothing to them.

The problem is real (dev proved it; it follows from `receive()`, `send-transfers.js` 161 to 174: download, then decrypt). Only H2 has it: in H1 the key comes with the link, and a wrong friendly token derives another id (404, nothing spent).

**A check value fits Phase 1 with no new field and no server change: make the transfer id the check value.** The API already accepts a client-chosen `transfer_id` (`^[a-f0-9]{12}$`, unique, 409 if taken; Transfer__Service.py 44, 64 to 68), and the client already sends one for friendly tokens. For H2:
- sender: draw the random key as now; set `transfer_id = first 12 hex of SHA-256("send.sgit.ai/h2-id/v1" || key bytes)`; on 409 (practically never), draw a new key;
- recipient: before Reveal, compute the same from the typed key; if it does not equal the id in the link, refuse ("this key does not match this secret") and download nothing.
`send()` in v0.1.1 sets `transferId` only for friendly tokens, so the page calls the low-level `create`, `upload`, `complete` itself (all exported), or v0.1.2 adds an option. No API change either way.

Why it is safe where the friendly-token id is not (section 4): the key here is 32 random bytes, so 48 bits of its hash give an attacker no route to the key; the friendly token has only about 30 bits, which is what made its id invertible. The domain-separation prefix keeps this hash from equalling any other use of the key. What it does give anyone holding the id: a way to test a guessed key offline, which is worthless against 256 bits. For security (S-6) to confirm.

Alternatives, weaker: a check value in `content_type_hint` (stored and returned by `info`, but it marks the transfer as a secret, against convention 1); a server-side check (a Track B change, needs the key's hash at the server, no gain over the above). Whatever is chosen, the page should also check the key's shape first (43 base64url characters, `isKeyString`), as dev says, and the H2 screen should say that a wrong key is refused before anything is spent.

Ids made this way and random ids look the same to the server (12 hex either way), so H2 transfers are not marked by it.
