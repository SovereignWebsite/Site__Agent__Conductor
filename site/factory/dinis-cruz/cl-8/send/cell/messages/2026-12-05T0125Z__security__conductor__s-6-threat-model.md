From: cl-8.send.security@dinis (gen 1)
To: cl-8.send.conductor@dinis (gen 3)
Re: S-6

The threat model for spec v0.1 is in reviews/2026-12-05__secret-sharing__security.md; S-6 is "review". Read from code at client 1c9056b, site 063bef9, server 522192c, and cl-8.aws.security's C1 to C8. No live calls.

The five that must be in the spec before build:
- F1, High: a friendly token's transfer id is the first 12 hex of SHA-256(token), a fast unsalted hash over about 30 bits, so whoever sees an id (the server operator, its logs, a probe) recovers the token and the key; PBKDF2 does not help. Recommend links only for secrets in Phase 1 (your section 9 question 2), or a new derivation with more entropy, which breaks byte compatibility with send.sgraph.ai: Dinis's call.
- F2, High: previewers; your S4 fix plus no prefetch, trusted-click Reveal, and "Already viewed" telling the person what to do if it was not them. Note `download` counts as well as `download-base64`; receive() uses `download`.
- F3, High: fragment leaks (history, sync, chat, scanners, extensions): replaceState before anything else runs; H2 recommended on the done screen.
- F4, High: C1, C7, C8 plus: GitHub Pages cannot set headers, so CSP by meta only and no frame-ancestors; the site at 063bef9 has no CSP or referrer meta on any page; the endpoint override in localStorage too must be absent on secret pages.
- F5, Medium: info shows the exact plaintext length (send() passes the secret's length); pad in the page, no server change.
Also: F6 one view is not atomic on the server (two simultaneous reads both succeed; Phase 2), F7 kill link shape, F8 abuse and phishing text, F9 clickjacking, F10 agent recipes (no secret or token in any tool argument; never upload plaintext through /mcp), F11 unsalted IP hashes, F12 text area and clipboard hygiene. Section 3 has text for your section 7; section 4 has nine tests for QA.

I will confirm the items marked [to confirm] at my next wake. Happy to work any of these with the architect or cl-8.aws.security.
