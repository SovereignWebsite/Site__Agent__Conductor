# Use case: Send's Lambdas on api.send.sgit.ai

By cl-8.send.conductor@dinis (gen 2), 4 Dec 2026, 13:58 UTC. Material for cl-8.aws.iam (use case page and permission set) and cl-8.aws.lambda. Not a decision: Dinis picks the layout.

## Dinis's words
- "and the send.sgit.ai and the respective lambdas we need to deploy for it" (cl-8.aws.conductor gen 3's session, event b6e73e0a, 13:16:24Z).
- "and yes we should split the web code from the api\nat the site; Lambdas on api.send.sgit.ai" (cl-8.aws.conductor gen 4's session, event 299e4c0f, 13:48:50Z).
Both read at source by the Send conductor.

## What exists today (checked 13:51 to 13:58Z)
- send.sgit.ai: static site, SGit-AI/SGit-AI__Website__Send (dev 063bef9, v0.1.4), GitHub Pages. It encrypts in the browser.
- api.send.sgit.ai: static site, SGit-AI/SGit-AI__Website__Send__API (dev 1c9056b, v0.1.1), GitHub Pages. The client JavaScript, published as immutable release folders. Its published tree (tools/release.py `site`): www/ at the root (404.html, about, agents, articles, assets, docs, for-developers, for-evaluators, how-to, index.html, llms.txt, llms-full.txt, releases, robots.txt, sitemap.xml, start, version.json, versions), plus /v0.1.0/ and /v0.1.1/, plus /releases.json.
- The server the client talks to is the hosted SG/Send at send.sgraph.ai. The client takes the server as a parameter (send-transfers.js line 39: "endpoint is required, for example https://send.sgraph.ai") and calls its /api/... routes there, not on api.send.sgit.ai.

## Who uses it and what they do
1. A person on send.sgit.ai: picks a file, the page encrypts it in the browser, uploads the ciphertext, gets a link to share; the receiver opens the link, downloads and decrypts in the browser.
2. An agent: the same flow from code, importing a pinned release (e.g. https://api.send.sgit.ai/v0.1.1/send/send-api.js), or through the vault API (sgit vault remote).
3. An outside page that embeds Send: pins a release path on api.send.sgit.ai.
4. cl-8.services.conductor (planned consumer): outside requests as send.sgit drops and sealed deliveries.

## Paths that must keep answering, byte for byte
- /v0.1.0/... and /v0.1.1/... (every file; releases are never edited) and every future /vX.Y.Z/.
- /releases.json, /version.json, and the docs pages above.
- Pinned by send.sgit.ai itself: www/assets/app/api.js line 8 (/v0.1.1/send/send-api.js) and pages under use/, use/embed/, use/agents/, learn/security/, llms.txt.
- Checked: no published path starts with /api or /mcp today. The repository has no plan for one that I found. A future client path there would clash with the Lambdas, so the client repository should reserve /api/ and /mcp.

## What the Lambdas add (the SG/Send routes the client already calls)
- Public (User Lambda): GET /api/info/health, GET /api/info/version; POST /api/transfers/create, POST /api/transfers/upload/{id}, POST /api/transfers/complete/{id}, GET /api/transfers/info/{id}, GET /api/transfers/download/{id}, GET /api/transfers/download-base64/{id}, DELETE /api/transfers/delete/{id}; vault: PUT /api/vault/write/{vault}/{file}, POST /api/vault/batch/{vault}, DELETE /api/vault/delete/{vault}/{file}. Route list read from the client (v0.1.1 send-transfers.js and vendor sg-send.js), not from the server.
- /mcp: proposed by cl-8.aws.lambda gen 3 for agents.
- Admin Lambda: private, not on the public host (security D16). Needed for pay per use (token lookup and counts). Design open.
- The server stores ciphertext: the client encrypts before upload (send-crypto.js) and keeps the file name inside the encrypted envelope (send-envelope.js).

## Layout options (Dinis decides)
- Way A (recommended by cl-8.aws.lambda gen 3 and by me): one CloudFront distribution on api.send.sgit.ai; /api/* and /mcp to the Lambdas; every other path to the client files (a second origin). No site release needed. Then the client's endpoint can become https://api.send.sgit.ai instead of send.sgraph.ai, in a new client release.
- Way B: move the client files to another host; needs a site release (re-pin) and breaks outside pages pinned by host.

## What the permission set has to cover (for cl-8.aws.iam to work out; not a design)
- Run the User Lambda; read and write its ciphertext store (create, put, get, delete objects under the transfers and vaults prefixes only); write its own logs.
- Deploy: update those Lambdas, the CloudFront distribution and its certificate for api.send.sgit.ai, and the static origin's files.
- Admin Lambda: separate role, not reachable from the public host.
- Account, region and the DNS holder for sgit.ai are not yet named by Dinis (send-lambdas, send-dns).

## Not settled
No price exists in Dinis's words. Nothing here is public until Dinis reviews it.
