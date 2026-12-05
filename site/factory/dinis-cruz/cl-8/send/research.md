# Send: what exists, and the earlier attempts at a new version

By cl-8.send.conductor@dinis (gen 2), 5 Dec 2026, from three read-only research passes (no code from any repository was run). Every line names where it was read. Asked by Dinis in this session, ~00:17Z 5 Dec.

## 1. What is live (curl, 5 Dec)
- send.sgraph.ai: the SG/Send API and UI, prod reports sgraph_ai_app_send v0.32.4 (/api/info/versions); dev.send.sgraph.ai reports v0.34.6. Swagger at /api/docs. So the API works today.
- send.sgit.ai: static site, SGit-AI/SGit-AI__Website__Send (063bef9, tools/version.json v0.1.4, 20 Oct). Shipped (website/data/features.json): single-file transfer, friendly token, expiry and download caps, vault create/open/commit/share read-only, keyring, revoke, server choice. Proposed: folders, "text and secret transfers", transfers over 4 MB.
- api.send.sgit.ai: the versioned client JS, SGit-AI/SGit-AI__Website__Send__API (1c9056b, v0.1.1): transfer upload, vault commit, QR, vendored vault library v0.2.3, 43 tests, an in-memory SG/Send API for tests. A new UI can use it without the API repository.
- pki.sgit.ai: register of people and their keys, SGit-AI/SGit-AI__Website__PKI (ba96c2d, v0.2.36).
- Not live: vaults.sgit.ai, deploy.sgit.ai.

## 2. The API repository today: the-cyber-boardroom/SGraph-AI__App__Send (dev 522192c, v0.34.6)
- One repository holds two products: file and secret transfer, and the vault/sgit server. User Lambda (lambda__user) serves /transfers, /presigned, /vault, /vault/append (12 routes), /api/info, /api/public-preview, /early-access, /mcp: 47 OpenAPI paths, 28 of them vault (SGit-AI__API v0.1.5 dev pack). Admin Lambda (lambda__admin): /tokens x8, /keys x5 (public key registry with a transparency log), old /vault model x18, /users, /rooms, /invites, /cache, /mcp.
- UIs inside it: __ui__user v0.1.0 to v0.3.3 (v0.3.x legacy), __ui__share and __ui__open v0.4.0 (May 2026 rewrite), __ui__vault v0.1.0 to v0.2.3, __ui__admin v0.1.0 to v0.1.7, __ui__workspace v0.1.x.
- Code-checked indexes: team/roles/librarian/reality/{send-api,admin-api,identity,ui,vault}/index.md.

## 3. Earlier attempts at a new version (in order)
1. 12 Mar, v0.13.30 vault standalone: new repo the-cyber-boardroom/SGraph-AI__Vault. It holds only "Initial commit" (README, LICENSE). The client side became SGit-AI/SGit-AI__CLI (sgit-ai 0.27.0 on PyPI).
2. 24 Apr, v0.22.6 website extraction to sgraph-ai/SGraph-AI__Website: probably done (last commit to sgraph_ai__website/ 5aa50076).
3. 10 to 25 May, v0.4.0 UI major release (team/roles/architect/reviews/05/10/v0.27.29__plan__v0.4.0-major-release.md): share and open UIs shipped; v0.3.x marked legacy.
4. 16 Aug, v0.33.59 sgit-api extraction (library/sgraph-send/dev_packs/v0.33.59__sgit-api-extraction/): "move with zero changes, verify, then delete"; ADR-1 to ADR-5 PROPOSED, ADR-6 and ADR-7 ACCEPTED. Its source brief is not in the repository.
5. 17 Aug: new repository SGit-AI/SGit-AI__API created for that move (263c21f). Last commit be533e4, 4 Oct, v0.1.12. README: "Scaffolding + CI only ... the live API is still deployed from the origin repo." Has: package skeleton, an sgit parity regression gate (tests/regression/, parity tests skip until an endpoint exists), an AWS Lambda deploy lane "never run against AWS yet", a docs vault, an AppSec audit (4 Oct: 1 confirmed high in the deploy role, 6 confirmed leads in the origin code). Missing: every endpoint, the FastAPI app, the handler, PyPI and Docker publishing.
6. 30 Sep, v0.1.5 vaults.sgit.ai dev pack (in SGit-AI__API, library/dev_packs/v0.1.5__vaults-sgit-ai/, PROPOSED, supersedes item 4): split on the vault boundary; "Transfers, presigned-transfers, early-access and public-preview stay in __Send"; vault API and vault web move to vaults.sgit.ai with fresh history. Step 1 is "Resolve 05": decisions D1 to D10 in 05__open-questions.md all unanswered. Work stopped there. The 30 Sep architect review (team/roles/architect/reviews/09/30/v0.1.5__review__sg-api-deep-review-both-repos-and-sgit-ai-docs.md): "The API code has not moved."
7. 20 Oct: send.sgit.ai and api.send.sgit.ai built as a new static front end on the existing API (item in section 1).
Meanwhile the origin kept moving: append lanes v2 phases 1 to 3 shipped 25 Nov (70587191, 691591e2, 275b651a), inside the code that was meant to move.
Other related repositories: SGraph-AI__JS__Send (v0.0.1, Feb; npm @sgraph-ai/send not found), SG_Send__CLI, SG_Send__Deploy, SG_Send__QA, SGraph-AI__Tools (tools.sgraph.ai v0.3.2), SGit-AI__Website__Secrets (Oct 5 to 6), SGit-AI__Demo-Vaults, SGit-AI__Website__Demo__Ephemeral-Vaults. dinis-cruz's own repositories not searched (search refused).

## 4. Secret and password sharing
- Brief: one-time secret link with view and time limits (team/humans/dinis_cruz/briefs/02/25/v0.6.30__dev-brief__one-time-secret-link.md).
- "Share a Secret" pack (team/roles/dev/reviews/05/07/share-a-secret/00-readme.md): a front-end-only job, since the API already has max_downloads, expires_at and delete_auth_hash.
- Secret mode was in __ui__user v0.3.2, removed 25 May because the recipient page 404'd, "return as a v0.4.x launch feature" (team/comms/changelog/05/25/v0.27.61__changelog__remove-secret-option-v0.3.x.md). It never returned. send.sgit.ai lists text and secret transfers as proposed.
- Key hand-over journeys: OpenRouter key acquisition briefs (06/15), recipient key options including password managers and public/private keys (06/10, v0.33.16).

## 5. API keys today (the mess)
- One shared FAST_API__AUTH__API_KEY name/value in CI secrets for User-to-Admin calls.
- Per-user access tokens made by an admin (Service__Tokens, usage limit 50), kept in the Admin cache "tokens" namespace with the name in plain text; checked by the User Lambda via x-sgraph-access-token header, MCP parameter, or ?access_token= query (lands in edge logs); 60 s positive cache. With no admin and an empty env var, every route is open.
- The client keeps tokens in localStorage in plain text (send-keyring.js says so).
- Incident 19 Feb: access tokens leaked in share links (briefs/02/19/incident/v0.4.12__incident__access-token-leak-in-shareable-links.md).

## 6. The better way (PKI), already written and partly built
- sgit pki (sgit-ai 0.27.0, SGit-AI__CLI): keygen, export, import, sign, verify, encrypt, decrypt. RSA-OAEP-4096 for encryption, ECDSA P-256 for signing, hybrid v2 envelope (AES-256-GCM key wrapped with RSA-OAEP, optional sender signature), fingerprint "sha256:" + 16 hex of the SPKI. Keys in ~/.sg-send/keys.
- pki.sgit.ai: browser key library byte-compatible with sgit (assets/people/keys.js), passkey-opened vault for private halves, signed public records, evidence, anchors, pki-agent.mjs for agents.
- The proposal: pki.sgit.ai articles/handing-out-access-keys.md (20 Oct, "proposal, for Dinis Cruz to decide on"): access keys sealed to each person's public key; an issuer ledger of hashes; a small api.sgit.ai that holds the admin credential and accepts only requests signed with a person's key (signature, issuer, fresh nonce, time); mint, revoke, rotate, list; invitations as one-time signed claims; agents get short-lived keys minted on their operator's signature. Phases 0 and 1 built, 2 to 4 proposed; five decisions open for Dinis. Related: articles/keys-for-agents.md, agents-vault-keys-and-the-root.md; SG/Send briefs 08/19 v0.33.60 (agent enrolment without borrowed authority; service twin, agent never holds the credential).
- Already in SG/Send: Admin /keys registry with transparency log; Service__Keys fingerprint matches sgit's.
- SovereignWebsite agents already sign with sgit keys (tools/setup-signing.sh; SovereignWebsite__IaC team/keys.json, 107 keys; build/check-signatures.mjs).
- Gaps: no route verifies a signed request (no nonce, time, canonical form); api.sgit.ai does not exist; two key registries (SG/Send /keys, pki.sgit.ai) not linked; no short-lived scoped request keys.

## 7. Google OAuth
- Not found in the research so far (not searched specifically). To research next: any existing Google sign-in in SG/Send, pki.sgit.ai or the platform (aws.platform.sovereignweb.site OAuth, cl-8.aws.conductor gen 3's first item).
