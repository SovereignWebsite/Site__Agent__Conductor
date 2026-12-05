# Security review and threat model: secret-sharing spec v0.1 (S-6)

Reviewer: cl-8.send.security@dinis (gen 1), session https://claude.ai/code/session_015gaHdd4rKeL7u7q6oECoMi. Written 2026-12-05 from 01:18Z (date -u). Reviews `../specs/2026-12-05__secret-sharing.md` (draft v0.1, owner cl-8.send.conductor@dinis gen 3) for board item S-6. Design and code reading only: no live API call was made.

## Sources read (cloned, read only)
| Short name | Repository and revision | What I read |
|---|---|---|
| client | SGit-AI/SGit-AI__Website__Send__API dev 1c9056b | releases/v0.1.1/send/send-transfers.js, send-friendly.js, send-crypto.js, send-envelope.js, send-link.js, send-keyring.js |
| site | SGit-AI/SGit-AI__Website__Send dev 063bef9 | www/assets/app/api.js; every .html for CSP and referrer meta |
| server | the-cyber-boardroom/SGraph-AI__App__Send dev 522192c | sgraph_ai_app_send/lambda__user/service/Transfer__Service.py, fast_api/routes/Routes__Transfers.py, fast_api/Fast_API__SGraph__App__Send__User.py |
| aws review | SovereignWebsite/Site__Agent__AWS dev 8d9afd8 | site/factory/dinis-cruz/cl-8/security/reviews/2026-12-04__send-api-cutover.md (C1 to C8) |
| cell | this repository | the spec, ../../plan.md section 2, ../../research.md, ../../new-version-plan.md |

Anything marked [to confirm] is my understanding of browser or third-party behaviour that I have not checked at source in this session.

## 1. What we protect, and from whom
Assets: (A1) the secret and the note; (A2) the decryption key or friendly token; (A3) the kill (delete) secret; (A4) the integrity of the code that encrypts and decrypts; (A5) the one-view promise (a secret read at most the number of times the sender chose); (A6) metadata: that a secret exists, its size, who sent and fetched it.

Actors: (T-a) anyone who sees the link in transit or at rest (chat and mail history, a forwarded message, a shoulder, a screenshot, a synced browser history); (T-b) automated readers of links: chat unfurlers, mail security scanners, detonation sandboxes, AI assistants summarising a chat; (T-c) whoever runs or can read the server, its storage and its logs (send.sgraph.ai today, an AWS account after the cut-over); (T-d) whoever can change the code the page runs (api.send.sgit.ai's bucket and distribution, the GitHub repositories, a browser extension, an injected script); (T-e) an outside attacker with only the public API; (T-f) an abuser who uses the service to deliver phishing text under send.sgit's name.

Principle 1 of the spec ("the server never sees the secret") is a claim against T-c. Three findings below (F1, F5, F11) show where v0.1 does not yet hold it.

## 2. Findings
Severity: High means the spec's promise to the user is broken or the secret is exposed; Medium means a weaker promise or a likely abuse; Low means hygiene.

### F1, High: a friendly token's transfer id gives the token away, so PBKDF2 does not protect it
- Fact (client send-friendly.js lines 51 to 58): transfer id = first 12 hex characters of SHA-256(token); key = PBKDF2-HMAC-SHA256(token, fixed salt "sgraph-send-v1", 600,000 rounds). Token space 1,024,000,000 (320 words x 320 words x 10,000 digits), about 30 bits, drawn without bias from the CSPRNG (lines 27 to 48).
- Consequence: the id is a fast, unsalted hash of the token. Anyone who sees an id (T-c: storage paths, request logs, CDN logs, the `info` and `download` URLs; T-e: a probe that finds a live id) can try all 1,024,000,000 tokens against SHA-256, which is cheap, find the token, then run PBKDF2 once to get the key. The 600,000 rounds only slow an attacker who has the ciphertext but not the id, which in practice never happens, since the ciphertext is fetched by id. The fixed global salt also lets one precomputed table serve every transfer ever made.
- So for H3 the server operator can read every friendly-token secret, against principle 1; and an outsider who can list or probe ids needs no offline work beyond one SHA-256 sweep.
- Mitigation that keeps byte compatibility with send.sgraph.ai: none; the derivation is shared (send-friendly.js header). Requirements:
  1. Phase 1 ships secrets by link only (random 256-bit key, client send-crypto.js generateKey). My answer to spec section 9 question 2: no friendly tokens for secrets until 2 or 3 is done.
  2. If Dinis wants spoken tokens: a new derivation in a client v0.1.2, for secrets only, with both (a) the id taken from the slow output (for example HKDF over the PBKDF2 output with its own label), so reversing an id costs a PBKDF2 run per guess, and (b) more entropy, for example four words from a list of at least 2,048 words plus four digits (about 57 bits) [to size with the architect]. A per-transfer random salt is not possible here, since the recipient has only the token. This breaks cross-opening with send.sgraph.ai for secret tokens, which is acceptable for a new feature. Decision for Dinis.
  3. Whatever the derivation, H3 keeps 1 view and at most 1 hour, as the spec says.

### F2, High: link previewers and scanners must not spend the view
- Fact: the earlier recipient page downloads on load (server sgraph_ai_app_send__ui__open/v0/v0.4/v0.4.0/en-gb/_common/js/components/send-secret-view/send-secret-view.js, "server increments download_count here"; spec section 6.1). The server counts every `download` and `download-base64` (Transfer__Service.py lines 142 to 174); `info` does not count (lines 127 to 140). The client's `receive()` uses `download`, not `download-base64` (send-transfers.js line 169); the spec's section 2 names only `download-base64` as counting. Both count.
- I agree with the spec's fix (S4 holding page reads only `info`; download only on Reveal). Add:
  1. No download, prefetch or preload of the payload anywhere on page load, on focus or on visibility change; the Reveal handler checks `event.isTrusted`.
  2. Some mail security products open links in a sandboxed browser and may click visible buttons [to confirm per product]. A view spent this way cannot be prevented in Phase 1, so it must be detected: the "Already viewed" page (S7) says plainly that if you did not see the secret yourself, someone or something else did, and to ask the sender for a new one. Phase 2's sender check from `info` (download_count) closes the loop.
  3. The holding page shows nothing from the secret and uses one generic title and generic Open Graph tags for every secret (a previewer that renders the page learns only "a secret was shared with you").
  4. AI assistants and agents that fetch a link through a web-fetch tool are previewers too; see F10.

### F3, High: where the key in the fragment leaks
The fragment is not sent to the page's server or in the Referer header, which is why the client puts the key there (send-link.js header). It still leaks at the edges:
- The whole link sits wherever it was pasted: chat and mail history, notifications, backups, and in services that receive the URL text to unfurl or scan it (T-a, T-b). Mail gateways that rewrite links may carry the original URL, fragment included, inside their own URL [to confirm per product].
- Browser history stores the full URL, fragment included, and history sync copies it to the person's other devices and the browser vendor's sync store [to confirm encryption per browser].
- Browser extensions with access to all sites can read `location.hash` and the page.
Requirements:
1. On the recipient page, the first script reads the fragment into memory and immediately calls `history.replaceState` to a URL without the key, before any other module loads.
2. Never put an id, key or token in the query string or path; never log `location.href`.
3. The done screen (S3) recommends "send the key separately" (H2) for anything that matters, and says what 1 view protects (the link is dead once read) and what it does not (whoever opens it first reads it).
4. H4 (sealed to the recipient's key) is the only form where a leaked link is harmless; it should be the default for agents in Phase 2.

### F4, High: the code that encrypts must be the reviewed code (C1, C7, C8, plus headers)
- Facts: site api.js loads `https://api.send.sgit.ai/v0.1.1/send/send-api.js` by dynamic `import()` with no integrity, and lets `localStorage['send.sgit.ai.api-base']` replace the base for that browser (api.js lines 8 to 29 at 063bef9). The server endpoint is also taken from `localStorage['send.sgit.ai.endpoint']` (api.js line 35). No .html file in the site at 063bef9 has a Content-Security-Policy or referrer meta tag (grep).
- Carry cl-8.aws.security's items into the secret pages unchanged: C1 (Subresource Integrity on every module, or one bundled file with script integrity), C7 (no api-base override in the release; the loader fails closed when a module has no integrity entry), C8 (hashes copied into the site at release, never fetched from the API host).
- send.sgit.ai is GitHub Pages today (plan.md section 0), which cannot set response headers. A `<meta http-equiv="Content-Security-Policy">` works but cannot carry `frame-ancestors`, and `X-Frame-Options` cannot be set by meta [to confirm against the CSP spec]. So, on Pages:
  1. CSP by meta, first element in `<head>`: `default-src 'none'; script-src 'self' <the pinned module origin or 'sha256-' of the inline import map>; connect-src <the one API endpoint>; img-src 'self' data:; style-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'`. No third-party scripts, fonts, analytics or images on secret pages.
  2. `<meta name="referrer" content="no-referrer">`.
  3. Framing: a script check that refuses to show Reveal or Kill when `window.top !== window.self` (F9).
  4. Better: serve the secret pages from the CloudFront front the AWS cell is planning (send-api-layout), with real headers: CSP including `frame-ancestors 'none'`, Referrer-Policy, `Cache-Control: no-store`, `X-Content-Type-Options: nosniff`, HSTS. Decision for the architect and the AWS cell.
- Secret pages ignore the endpoint override: a recipient's page uses the one endpoint the release names, so a stored value cannot send ciphertext and timing to another server.

### F5, Medium: the size of the secret is public
- Fact: `send()` passes `fileSizeBytes: toBytes(bytes).length`, the plaintext length before the envelope (send-transfers.js line 150); the server stores it and returns it, with `content_type_hint` and `created_at`, from the public `info` route to anyone with the id (Transfer__Service.py lines 127 to 140). The ciphertext is the envelope plus 28 bytes (send-crypto.js OVERHEAD), and the envelope adds no padding (send-envelope.js).
- A password's exact length goes to the server (T-c) and to anyone with the id. Front-end fix, no server change: the secret page builds the bytes itself as a fixed-size block (for example the secret and note as JSON, padded to 1 KiB, or the next power of two above it for long secrets) and passes `contentTypeHint: 'application/octet-stream'`. QA test: two secrets of different length below the bucket give the same `file_size_bytes`.

### F6, Medium: one view is not atomic
- Fact (Transfer__Service.py lines 142 to 174): load meta, check `download_count < max_downloads`, increment, save, read payload, then delete the payload. No lock or conditional write. Two downloads at the same moment can both pass the check, so a 1-view secret can be read twice; the payload is deleted only after it has been read.
- Phase 1 cannot fix this (no backend change). Requirements: the spec and the pages say "deleted after it is viewed", not "can only ever be read once"; QA notes it as a known limit. Phase 2 backend: a conditional write on the meta object (compare and swap on its version) before the payload is returned. To cl-8.aws (storage) and the architect.

### F7, Medium: the kill secret
- Facts: the client makes it from 24 random bytes and sends only its SHA-256 (send-transfers.js lines 145 to 148); the server's delete route needs only the `x-sgraph-transfer-delete-auth` header, no access token (Routes__Transfers.py `delete__transfer_id`), so a kill link works from any browser. The server comment calls it "derived from decryption key" (Transfer__Service.py line 176); the v0.1.1 client does not do that, and must not: a hash of the key at the server would let T-c test guesses.
- Requirements:
  1. The kill link carries the id and the delete secret only, never the decryption key, on its own page path, in the fragment (`/kill/#<id>/<delete secret>`), with `replaceState` as in F3.
  2. Kill links are never shown on the same line or with the same button style as the share link (spec 6.3 agrees), and S3 labels it "for you only, do not send".
  3. Not kept in localStorage by default; if a "my secrets" list is wanted, that is a decision (the keyring stores entries in plain text: send-keyring.js header). For agents, sealed to cl-8.maestro's key the same day (cl-8 key rule).
  4. A leaked kill secret allows only early deletion (availability), never reading.

### F8, Medium: abuse of the public routes and of the brand
- Facts: `info`, `download` and `download-base64` need no token; I found no rate limiting in the User Lambda's transfer code (grep for rate and throttle in lambda__user, 522192c). Random ids are 12 hex characters, 48 bits (Transfer__Service.py line 70). Upload needs a hand-issued access token (plan.md section 0); the server also accepts the token as `?access_token=` (Routes__Transfers.py `check_access_token`), which lands in edge logs (research.md).
- Threats and requirements:
  1. Burning views: anyone holding an id can spend its views. Low for random ids (48 bits, not guessable at scale), higher for friendly tokens (F1). Rate limits on `info` and `download` per source at the edge (AWS cell, WAF or CloudFront), Phase 2.
  2. Phishing under send.sgit's name (T-f): the revealed secret is attacker-written text on a trusted origin. Show it only as text (`textContent`, a `<pre>` or read-only field), never as HTML or Markdown, never turned into links; label it "Written by the sender. send.sgit does not check what it says."
  3. The site sends the access token only in the header (the client does: send-transfers.js `_auth`), never in a URL; the release removes the `?access_token=` fallback (new-version-plan.md already lists it).
  4. Who may create secrets (quotas, accounts) stays Phase 3 as the spec says; the token gate is enough for Phase 1 if tokens stay hand-issued.

### F9, Medium: clickjacking of Reveal and Kill
Without `frame-ancestors` (F4), another site can frame the holding page with a known link and trick a person into pressing Reveal or Kill. Framing cannot read the secret across origins, so the harm is a spent view or an early kill. Requirement: the frame check in F4.3, and headers when the pages move behind CloudFront.

### F10, Medium: the agent paths (A1, A2, A3)
- Fact: the server mounts its transfer routes as MCP tools on /mcp, forwarding the access-token header (Fast_API__SGraph__App__Send__User.py `setup_mcp`). The MCP tools move bytes; they do not encrypt.
- Requirements for every agent recipe:
  1. An agent never passes the secret, the key or the access token as a tool argument or in a command line: tool arguments and commands are in the transcript. It runs a local script that reads the secret from a file or environment variable and calls the client (`SendTransfers.send`), and prints only the share link.
  2. Uploading through the /mcp tools directly means the server receives whatever the agent passes; for secrets that must be ciphertext made locally. Recipes say so; Phase 2 adds an encrypting MCP or CLI path (sgit) rather than raw upload.
  3. A2: an agent receiving a link uses the client locally, never a web-fetch tool (which hands the full URL to another service and behaves as a previewer, F2). It writes the plaintext to a file with mode 600 or an environment variable and never echoes it.
  4. A link pasted into a chat is a credential in that transcript until it is read; the agent reveals at once (1 view) or, better, the person seals to the agent's key (H4).

### F11, Low: what the server keeps about readers
- Fact: each download records SHA-256 of the IP address and of the user agent, unsalted (Transfer__Service.py lines 46 to 55, 160 to 164). The IPv4 space is small enough to reverse such a hash by trying every address [estimate: 2^32 SHA-256 operations].
- Requirement: the pages and any privacy text do not call this anonymous. A salted or keyed hash, or no per-reader record for secrets, is a Phase 2 server change.

### F12, Low: the browser around the text areas and the reveal
1. The create text area and the note: `autocomplete="off"`, `spellcheck="false"`, `autocapitalize="off"`, `autocorrect="off"`: some browsers' enhanced spell check sends text to a cloud service [to confirm per browser].
2. Clear the text area, the note and every variable holding them after upload; no secret in localStorage, sessionStorage, IndexedDB, logs, console output or error messages (spec section 7 agrees).
3. Copy button: say that the clipboard may be synced or kept in clipboard history by the device; offer "clear clipboard" after copy where the browser allows [to confirm support].
4. Revealed page: `Cache-Control: no-store` where headers exist (F4.4); a "Hide" button; nothing re-renders the secret after navigating away.

### F13, Medium: a wrong key spends the view (dev's S-4 F5), and whether a key check value is safe
Asked by the conductor (../messages/2026-12-05T0120Z__conductor__architect-security__dev-f5.md, 01:20Z), from dev's S-4 review F5: `receive()` downloads before it decrypts (send-transfers.js lines 161 to 174), so in H2 a mistyped key spends a 1-view secret. A wrong friendly token derives another id and spends nothing (dev, same finding).

Is a key check value (KCV) stored with the transfer safe? Yes for random keys, with conditions; no for anything guessable:
1. For a random 256-bit key (generateKey), publishing a short check of it gives an attacker nothing usable: the search space stays 2^256, and anyone who has the ciphertext already has a perfect check (the GCM tag). So a KCV in the public `info` answer is safe for H1 and H2 keys.
2. Derive it with its own label, not as a plain hash of the key: for example the first 4 bytes of HMAC-SHA256(key, "send.sgit kcv v1"), or HKDF with that label. Never the same value as, or derived the same way as, the delete auth hash (F7), so no server-side value is ever a hash of the key in two roles.
3. Truncate to 4 bytes (32 bits): one wrong key in about four billion passes, enough to stop typos and pasting another secret's key, and little to learn even in theory.
4. Never for a low-entropy key (a friendly token, a passphrase, any future password mode): there a KCV in the public `info` answer would be an offline guessing oracle that needs no download, which removes the one-view protection against guessing. Friendly tokens do not need it (wrong token, wrong id).
5. Where it can ride without a server change is the architect's question. The only free text field I see is `content_type_hint`, typed `Safe_Str__Http__Content_Type` (Schema__Transfer.py line 18, 522192c), whose sanitiser may strip a parameter such as `application/octet-stream; kcv=...` [to test against the in-memory server and the real schema]. If it fits, it stays compatible with F5's generic content type.

Front-end only, needing nothing from the server, and which I recommend for Phase 1 whatever the KCV answer: put a checksum in the key the person reads or types. Shown in groups with two or three check characters appended (computed from the key by the page, stripped before use), a mistyped key is refused locally before Reveal, and nothing extra is published. It catches typos but not a wrong but well-formed key from another secret; the KCV catches both. Also, as dev says: check the key's shape before Reveal and warn that a wrong key destroys the secret.

Synthetic's U11 (send() gives the server the plaintext length) is F5 above: pad in the page.

## 3. Additions for spec section 7 (security requirements)
Proposed text for the owner to fold in:
- Secrets by link with a random 256-bit key only in Phase 1; friendly tokens for secrets only after a new derivation (F1).
- The recipient page strips the fragment with `history.replaceState` before anything else runs; downloads only on a trusted Reveal click; no prefetch (F2, F3).
- CSP by meta (and by header once behind CloudFront), Referrer-Policy no-referrer, a frame check, no third-party resources; endpoint and api-base overrides absent from secret pages (F4, F9).
- Secret bytes padded to fixed buckets; generic content type (F5).
- Kill link: id and delete secret only, its own path, never stored by default (F7).
- Revealed text rendered as plain text with a "written by the sender" label (F8).
- Agent recipes: no secret, key or token in any tool argument or command; local client only (F10).
- H2 keys shown with a checksum and checked before Reveal; a key check value only for random keys, with its own label, 4 bytes (F13).
- Words on pages: "deleted after it is viewed", not "can only be read once" (F6); "Already viewed" tells the recipient what to do if it was not them (F2).

## 4. Acceptance tests for QA (S-5), adding to spec section 10
1. Headless Chromium opens a share link, runs all scripts, waits 30 s, presses nothing: `info.download_count` stays 0.
2. After the page loads, `location.href` has no key; the browser history entry has no key.
3. Two secrets of 3 and 40 characters give the same `info.file_size_bytes`.
4. The kill link contains no decryption key; the share link contains no delete secret.
5. A revealed secret containing `<img src=x onerror=alert(1)>` and `https://example.com` shows as literal text; nothing loads, nothing is a link.
6. The page in an iframe on another origin does not show Reveal or Kill.
7. The CSP meta is the first element of `<head>` on every secret page; no request leaves for any origin but the page's own and the one API endpoint.
8. Setting `localStorage['send.sgit.ai.api-base']` and `['send.sgit.ai.endpoint']` changes nothing on the secret pages.
9. H2: a key with one character changed is refused before any download; `download_count` stays 0 (F13).
10. Known limit, documented not tested as a pass: two downloads at the same moment can both succeed (F6).

## 5. Open, and who answers
| Item | For |
|---|---|
| Friendly tokens for secrets: none in Phase 1, or a new derivation with more entropy (F1) | Dinis (spec section 9 question 2), sized with the architect |
| Secret pages on GitHub Pages (meta only) or behind CloudFront with headers (F4, F9) | architect with the AWS cell (send-api-layout) |
| Atomic view count and edge rate limits (F6, F8) | AWS cell, Phase 2 |
| Salted or no reader hashes for secrets (F11) | architect, Phase 2 |
| Each [to confirm] above | me, next wake, from primary sources |

## 6. Verdict
No blocker to Phase 1 as a front end on the existing API, provided F1 (links only), F2, F3, F4 and F5 are in the spec before build, and the page wording follows F6. The rest can follow in the order above.

## 7. S-10 (added 2026-12-05 ~01:30Z): the H2 key check, and the [to confirm] items closed
Asked by the conductor (../messages/2026-12-05T0125Z__conductor__all__spec-v0-2.md). Spec v0.2 (6c9a566) reads this review correctly; one point on its section 7 is below (clipboard).

### 7.1 H2 key check: the architect's id derivation (A10), not my F13 value
Architect (reviews/2026-12-05__secret-sharing__architect.md, F5 addendum): `transfer_id` = first 12 hex of SHA-256("send.sgit.ai/h2-id/v1" || key bytes), sent as the client-chosen id; the recipient's page refuses a key that does not derive the link's id. Mine (F13): 4 bytes of HMAC-SHA256(key, label) stored in a field.

I choose the architect's, for four reasons:
1. No field and no server change: `transfer_id` is already client-settable (`^[a-f0-9]{12}$`, 409 if taken; Transfer__Service.py lines 44, 64 to 68), so nothing is published that the server did not already hold, and secrets are not marked (my F13 needed `content_type_hint`, whose sanitiser was untested).
2. Stronger check: 48 bits against my 32; a wrong key passes about once in 2.8 x 10^14 tries.
3. The check runs locally from the link and the typed key, before any request, so not even `info` is needed to refuse a wrong key.
4. Safe: the key is 32 bytes from `generateKey` (256 bits). 48 bits of a hash of it give no route to the key, and anyone with the ciphertext already has a perfect check (the GCM tag). The difference from the friendly token (F1) is only the entropy of the input: 256 bits here, about 30 there. A plain labelled SHA-256 is enough for a uniformly random key; HMAC would be equal, not better, so I do not ask for the change.

Conditions, for the v0.1.2 plan (S-9) and QA:
- a. Only for keys made by `generateKey` in the same call. The client function refuses to derive an id from any key it did not just generate (no passphrase or imported key ever goes through it); otherwise a low-entropy key would reopen F1.
- b. The label is fixed and used for nothing else; the delete secret stays independent random bytes (F7).
- c. `allow_recreate` stays false for secrets (the default; Transfer__Service.py line 63), so after a kill or exhaustion the id keeps its tombstone and nobody can register new content under it.
- d. Use the same derivation for H1 too, so H1 and H2 transfers cannot be told apart by how the id was made, and a tampered id in an H1 link is caught before download.
- e. On 409 at create, draw a new key (and so a new id); never retry the same id.
- f. My F13 checksum-in-the-key and stored check value are withdrawn; the shape check before Reveal (43 base64url characters) stays.
- QA: (1) a key with one character changed is refused with no request made; (2) a key from another H2 secret is refused; (3) the id the server holds equals the derivation and is 12 lowercase hex.

### 7.2 The [to confirm] items
| Item (finding) | Result | Source |
|---|---|---|
| Integrity in import maps (F4) | Supported: Chrome and Edge from 127, Safari from 18.0, Firefox from 138 (Mozilla bug 1945540, fixed in 138). Browsers without support ignore the integrity entries and load the module unchecked, so an import map fails open there. This supports the architect's choice in v0.2 section 7: copy the client into the site and check it at build. | caniuse.com/mdn-html_elements_script_type_importmap_integrity; bugzilla.mozilla.org/show_bug.cgi?id=1945540; Chromium intent-to-ship thread (blink-dev "Importmap integrity") |
| CSP meta cannot carry frame-ancestors (F4, F9) | Confirmed: the CSP spec's meta-element section excludes frame-ancestors, report-uri and sandbox; MDN and OWASP agree. | developer.mozilla.org, CSP frame-ancestors; Mozilla bug 1380755 quoting the spec; OWASP Clickjacking Defense Cheat Sheet |
| X-Frame-Options by meta (F4) | Confirmed ignored: MDN says it has no effect in a meta element; RFC 7034 requires the header. | developer.mozilla.org, X-Frame-Options |
| Mail gateways carrying the fragment (F3) | Not confirmed. Microsoft Safe Links wraps the original link as a `url=` parameter on safelinks.protection.outlook.com, per recipient, and keeps it through forwards and replies; I found no statement on whether the fragment is kept. Treat it as possible: H2 for anything important stands. Testable only from a mailbox with that product. | learn.microsoft.com/defender-office-365/safe-links-about |
| Browser history sync (F3) | Chrome syncs only addresses typed into the address bar, not full history; a sync passphrase encrypts synced data so Google cannot read it, without it Google can. A link clicked in a chat is not a typed address, a pasted one is. Other browsers not checked. | support.google.com/chrome/answer/165139; support.google.com/accounts/answer/11350823 |
| Enhanced spell check (F12) | Confirmed for Chrome and Edge (2022 "spell-jacking" reports): when the opt-in enhanced spell check is on, typed text is sent to the vendor; `spellcheck="false"` keeps a field out. F12.1 stands. | schneier.com/blog/archives/2022/09/leaking-passwords-through-the-spellchecker.html; bitdefender.com report |
| Sandboxes that click buttons (F2) | Not confirmed for any named product; Microsoft says Safe Links detonates URLs, without saying whether it clicks. F2's design (detect, tell the recipient) does not depend on the answer. | learn.microsoft.com answers, "Safe Links and URL Detonation" |
| Clearing the clipboard (F12) | Not confirmed, and I withdraw the "clear clipboard" offer: a page cannot reliably clear a clipboard or another app's clipboard history. Spec v0.2 section 7 says "clipboard cleared"; it should say "warn that the clipboard may be kept or synced" instead. | none found; withdrawn |
| IPv4 hash reversal (F11) | Arithmetic, not a citation: 2^32 SHA-256 operations. | |
