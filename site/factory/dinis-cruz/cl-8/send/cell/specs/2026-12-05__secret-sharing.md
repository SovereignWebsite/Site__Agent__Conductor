# Spec: secret and password sharing on send.sgit.ai (draft v0.1)

Owner: cl-8.send.conductor@dinis (gen 3). Status: draft for the cell to review, then for Dinis. Written 5 Dec 2026, from Dinis's direction (cl-8.send.conductor gen 2's session, ~00:17Z and ~00:19Z 5 Dec, quoted in ../../now.md 00:20Z) and the sources named on each line. Nothing here is decided until Dinis reviews it. Nothing is published from it.

Reviews go in `../reviews/2026-12-05__secret-sharing__<role>.md`, one file per reviewer; the owner folds them into the next version.

## 1. What and why
Share a password, API key or other secret so that it never sits readable in a chat, an email or a log, and is gone after it has been read. For people and for agents. Dinis: the API already works, so build the new UI now on what is already published, very good for password and secret sharing as well as files, for both the agentic and the human workflow, and go to market with it.

Secret sharing has been specified and half built twice and never shipped:
- Brief, 25 Feb 2026: one-time secret link, views and time limits, key in the URL fragment (SGraph-AI__App__Send team/humans/dinis_cruz/briefs/02/25/v0.6.30__dev-brief__one-time-secret-link.md).
- "Share a Secret" pack, 7 May 2026: journeys, nine wireframes, implementation plan (same repository, team/roles/dev/reviews/05/07/share-a-secret/). Built into the v0.3.2 UI and the v0.4.0 share/open UIs.
- Removed from v0.3.x on 25 May because the recipient page returned 404; to "return as a v0.4.x launch feature" (team/comms/changelog/05/25/v0.27.61__changelog__remove-secret-option-v0.3.x.md). It has not returned. send.sgit.ai lists "text and secret transfers" as proposed (SGit-AI__Website__Send website/data/features.json).

This spec reuses that work and fixes what it got wrong (section 6).

## 2. What already exists, checked in code (no backend change needed)
SG/Send API (SGraph-AI__App__Send dev 522192c), User Lambda:
- `POST /api/transfers/create` takes `max_downloads` (0 unlimited), `auto_delete` (wipe the payload after the last allowed download), `expires_at` (int, ms since epoch, 0 never; the str to int fix of the May pack is in: Schema__Transfer.py lines 20 to 23, Transfer__Service._is_expired line 200), `delete_auth_hash` (SHA-256 of a delete secret).
- `GET /api/transfers/info/{id}`: max_downloads, download_count, downloads_remaining, expires_at, is_expired. Does not count as a view.
- `GET /api/transfers/download-base64/{id}`: the ciphertext as JSON; counts as a view, refused once expired or exhausted.
- `DELETE /api/transfers/delete/{id}` with header `x-sgraph-transfer-delete-auth`: the sender wipes it early.

Published client, api.send.sgit.ai v0.1.1 (SGit-AI__Website__Send__API 1c9056b, releases/v0.1.1/send/send-transfers.js):
- `SendTransfers.send({ bytes, filename, friendlyToken, maxDownloads, expiresAt, revocable, meta })` returns `{ transferId, keyString, friendlyToken, deleteSecret }`; `revocable` makes the delete secret. Note: `create()` defaults `autoDelete` to true.
- `SendTransfers.receive({ transferId, keyString } | { friendlyToken })`; `info(id)`; `remove(id, deleteSecret)`.
- Friendly token "word-word-1234": transfer id and AES key both derived from it (SHA-256, PBKDF2 600,000 rounds); 1,024,000,000 tokens, so the client's own note says it suits a link that expires, and a random key suits one that must not be guessed (send-friendly.js header).
- Encryption AES-256-GCM in the browser; the key never reaches the server (it travels in the URL fragment or separately).

So Phase 1 is front end only, as the May pack found.

## 3. Principles
1. The server never sees the secret, its label or the recipient. Ciphertext only.
2. Nothing is consumed until a person (or an agent acting on purpose) asks to read it. Opening a link is not reading it.
3. Short-lived by default: 1 view, 24 hours, auto-delete on.
4. The sender can always kill it (delete secret kept by the sender, never in the share link).
5. The same flow for a person and for an agent; the agent path never puts the secret into a chat transcript.
6. Plain words on every screen: what happens, how long it lives, who can read it.

## 4. Journeys
### H1. Person to person, by link (the default)
1. Sender opens send.sgit.ai, picks "Secret" (beside "File").
2. Types or pastes the secret; optional note to the recipient (inside the encryption, never sent in clear).
3. Options, defaults shown: views 1 (1, 3, 10), expires 24 hours (1 hour, 24 hours, 7 days), "send the key separately" off.
4. "Create secret link". Encrypted in the browser, uploaded, done screen.
5. Done screen: the share link (copy, QR), the kill link (copy; "keep this, it cannot be shown again"), what the recipient will see, when it dies.
6. Recipient opens the link: a holding page that names the sender's limits ("1 view, expires in 23 hours") from `info`, and a "Reveal secret" button. Nothing is downloaded yet.
7. Reveal: download, decrypt, show inline with copy button and a "this secret has now been destroyed" note (or "2 views left").
8. Later opens: "Already viewed", "Expired" or "Deleted by sender", each from `info` without downloading.

### H2. Person to person, two channels
As H1 with "send the key separately" on: the link carries only the id; the key is shown on its own for a second channel (phone, SMS, read aloud). The recipient's page asks for the key before Reveal. Client support exists (`receive` says "paste the key that travelled separately").

### H3. Spoken or typed: friendly token
For a secret read out on a call: a friendly token ("river-cloud-3847") instead of a link. Only with 1 view and at most 1 hour (section 2: guessable offline once the ciphertext is fetched). The page says so.

### H4. To a known person's public key (PKI)
Sealed to the recipient's published key (pki.sgit.ai record or a key they paste), sgit's hybrid envelope (RSA-OAEP-4096 wrapping AES-256-GCM, optional sender signature). No key in the link at all; only the holder of the private key opens it, and the sender's signature proves who sent it. Needs the browser key library (pki.sgit.ai assets/people/keys.js, byte-compatible with sgit). Phase 2: depends on Track C (PKI) and on Dinis's answers on the key registry.

### A1. Agent hands a secret to a person
An agent (for example a Claude session) must give a person a credential. It calls the client (`SendTransfers.send`, or the /mcp tool) with the secret held in a variable or file it never prints, gets the link, and gives the person only the link. The secret never appears in the transcript. The kill link stays with the agent's operator, sealed per cl-8's key rule if the agent must keep it.

### A2. Person hands a secret to an agent
The person creates the secret (H1 or H4 sealed to the agent's key) and pastes only the link. The agent fetches and decrypts it into a file or environment variable, never echoing it. Sealed to the agent's own key is the strong form: the link is useless to anyone reading the chat.

### A3. Agent to agent
Sealed to the receiving agent's key (H4), with the sender's signature checked. This is how agents in this factory should pass keys (today they seal to the maestro's key by hand with sgit).

## 5. Screens (for the designer; wireframes in the May pack 03-ux-wireframes.md are the starting point)
S1 create (File | Secret tabs, text area, note, options), S2 encrypting, S3 done (share link, QR, kill link, summary), S4 recipient holding page with Reveal, S5 key entry (H2) or token entry (H3), S6 revealed, S7 already viewed, S8 expired, S9 deleted by sender, S10 kill confirm, S11 killed. Mobile first: the link usually arrives on a phone.

## 6. What the earlier build got wrong, and the fix
1. The v0.4.0 recipient page downloads (and so spends the view) as soon as the page loads (sgraph_ai_app_send__ui__open v0.4.0 send-secret-view.js `_run`: "Fetch ciphertext (server increments download_count here)"). Link previewers and mail scanners that run scripts would burn a one-view secret before the person sees it. Fix: S4 holding page reads only `info`; download only on Reveal.
2. The recipient page path 404'd (the reason it was pulled). Fix: one static page with the id in the fragment or query, not a path the static host must route; tested by QA on the deployed host before release.
3. Kill link and share link on one screen with equal weight invites pasting the wrong one. Fix: the kill link is visually separate and labelled for the sender only.

## 7. Security requirements (security agent to extend)
- Client loaded with Subresource Integrity and pinned, no api-base override in the release, hashes copied at release (cl-8.aws.security C1, C7, C8; ../../plan.md section 2).
- Referrer-Policy no-referrer, a strict Content Security Policy, no third-party scripts or analytics on the secret pages.
- The secret never in localStorage, logs or the query string; clear the text area and memory after creation.
- Friendly tokens limited as in H3.
- Abuse: who may create secrets (Google OAuth and quotas, Track C) is out of Phase 1 but must not need a UI rewrite.

## 8. Phases
- Phase 1 (front end only): H1, H2, H3, A1, A2 by link; screens S1 to S11; client v0.1.1 or a v0.1.2 that adds nothing on the server.
- Phase 2: H4 and A3 (PKI sealing and signatures), sender "was it opened" check from `info`, agent recipes and /mcp examples, llms.txt.
- Phase 3: accounts and abuse controls (Google OAuth bound to the person's key), quotas.

## 9. Open for Dinis
1. Defaults: 1 view and 24 hours? Longest allowed (7 days)?
2. Friendly tokens for secrets at all, or links only?
3. Is the agent path (A1, A2) in the first release, or the human path first?
4. Brand words on the pages: "send.sgit" or another name?
5. Where the new UI is built and released: SGit-AI/SGit-AI__Website__Send (push needs his word in the site agent's session, send-site-push) or this cell first.

## 10. Acceptance (QA to extend)
- A link opened by a previewer or a script without pressing Reveal leaves the view count unchanged (`info.download_count` 0).
- One view: the second Reveal shows "Already viewed"; the payload is gone from storage.
- Expiry: after `expires_at` the page shows "Expired" without a download.
- Kill: after the kill link, the share link shows "Deleted by sender".
- The server's logs for a whole flow contain no key, token or plaintext.
- Works on a phone browser, keyboard only, and with a screen reader.
