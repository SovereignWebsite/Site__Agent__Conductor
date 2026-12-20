# SG/Send: fact sheet for the secure file transfer industry review (f-0035)

Read-only survey of committed files, 11 Dec 2026. No live service was called. Sources in brackets:
- **App** = `SGraph-AI__App__Send`, dev, head `522192c` (25 Nov 2026); GitHub owner per `app.json`: the-cyber-boardroom.
- **Site** = `SGit-AI__Website__Send`, dev, head `063bef9` (20 Oct 2026). **API** = `SGit-AI__Website__Send__API`, dev, head `1c9056b` (20 Oct 2026).
- **Map** = `../product-map.md` (this area) (earlier sourced survey of the same three clones). "reality/" = App `team/roles/librarian/reality/`.

## 1. What it is and how it works

- Self-description: "Zero-knowledge encrypted file sharing. The server never sees your files." [App README.md @522192c]
- Transfer flow: the browser encrypts the file with AES-256-GCM (Web Crypto API) before upload; the sender gets a download link and a decryption key "each with its own copy button", to be shared "through different channels". [App README.md @522192c]
- Where the transfer key lives: in the URL fragment (`#key`), "never sent in HTTP requests". [App reality/security/index.md @522192c]
- File name: carried inside the ciphertext in an `SGMETA` envelope, not sent to the server. [App reality/security/index.md; Site website/pages/use/index.md @063bef9]
- What the server records per transfer (code): `transfer_id`, status, `file_size_bytes`, `content_type_hint`, `created_at`, `sender_ip_hash`, download count, `max_downloads`, `auto_delete`, `expires_at`, `delete_auth_hash`, events. [App sgraph_ai_app_send/lambda__user/service/Transfer__Service.py:73-85 @522192c]
- The server's own "transparency" reply lists stored `['ip_hash', 'file_size_bytes', 'created_at', 'content_type_hint']`, encrypted `['file_name', 'file_content']`, not stored `['decryption_key', 'raw_ip']`. [App .../Transfer__Service.py:117-122 @522192c]
- Ciphertext size is "the plaintext plus 28 bytes for a transfer"; the server can see size, upload time and download count. [Site website/pages/learn/security/index.md @063bef9]
- Vaults: a git-like encrypted object store (content-addressed immutable blobs, trees, commits; mutable refs and branch index). [App reality/vault/index.md @522192c]
- Vault keys: read and write keys derived by PBKDF2 (600k iterations) from a passphrase plus vault id, or from a "simple token" (`word-word-NNNN`); a structure key by HKDF. [App reality/vault/index.md @522192c]
- Vault server checks: reads are public (ciphertext only); writes need an access token plus the write key, whose hash the server compares. [App reality/send-api/index.md; reality/security/index.md @522192c]
- Not yet as designed: all vault objects, including refs, commits and tree structure, are encrypted with the read key; the structure key "is derived but never used for encryption"; "the feature is inert". [App reality/vault/index.md @522192c]
- Append lanes: an account-less, write-only "blind append" path into a vault, gated by `H(key) == stored_hash`; decryption keys are "client-only, never on server". [App reality/send-api/index.md @522192c]
- sgit relationship: `sgit` is a separate PyPI package (`sgit-ai`) in `SGit-AI/SGit-AI__CLI`, "the primary tool for vault operations from the command line and agent environments"; `sg-send-cli` is superseded. [App reality/cli/index.md @522192c]
- Friendly tokens: two words from a list of 320 plus four digits, 1,024,000,000 possibilities, 600,000 PBKDF2 rounds each; the site states this is "not the cost of a random 256-bit key". [Site website/pages/learn/security/index.md @063bef9]
- Access tokens ("who may upload") are separate from decryption keys ("who may read"); sent in header `x-sgraph-send-access-token`; created by an admin with a usage limit (default 50). [Site learn/security/index.md; App lambda__admin/service/Service__Tokens.py @522192c]
- Retention, transfers: server default is no expiry and unlimited downloads (`expires_at = 0`, `max_downloads = 0`); expiry is checked on download (HTTP 410); `auto_delete` wipes after the last download. [App .../Transfer__Service.py:58-62,153-154 @522192c]
- Retention, options offered: send.sgit.ai offers expiry 1, 7, 30 days or never and caps unlimited, 1 or 5. [Site website/data/features.json @063bef9]
- Retention, append lanes v2: per-lane `retention_days`, applied on S3 by object tag (`sg-retention=<N>d`) and "S3 lifecycle by tag". [App lambda__user/schemas/Schema__Vault__Append__Lane.py:16-19; reality/send-api/index.md @522192c]
- Retention policy for public shares ("expire 2-3 days") is PROPOSED only (P-225). [App reality/identity/index.md @522192c]

## 2. Options and editions

- send.sgraph.ai: App User Lambda plus UI via CloudFront; prod is a manual dispatch that deploys the head of `dev`. [App .github/workflows/ci-pipeline__prod.yml; Map s.2-3]
- main.send.sgraph.ai and dev.send.sgraph.ai: main and dev branches; dev deploys on every push. [App .github/workflows/ci-pipeline__dev.yml, ci-pipeline__main.yml]
- vault.sgraph.ai (+ main., dev.) and workspace.sgraph.ai (+ main., dev.): App vault and workspace UIs deployed to S3. [App .github/workflows/deploy-ui-vault.yml, deploy-ui-workspace.yml]
- send.sgit.ai: static GitHub Pages site, no server of its own; it calls `https://send.sgraph.ai` or `https://dev.send.sgraph.ai`. [Site CNAME, website/assets/app/api.js:11-12 @063bef9]
- api.send.sgit.ai: client-side JS library, "No server, nothing to deploy but files", immutable releases (`releases/v0.1.0/`, `releases/v0.1.1/`). [API README.md @1c9056b]
- Docker image: `diniscruz/sg-send-vault`, multi-arch (amd64, arm64), vault UI plus Send API on port 8080, storage disk (default), memory or S3. [App sgraph_ai_app_send__docker/README.md; .github/workflows/ci-pipeline.yml:70 @522192c]
- PyPI: the App's package is named `sgraph_ai_app_send` and CI has a `publish-to-pypi` job on `main`; the CLI is `sgit-ai`. Neither was fetched. [App pyproject.toml:2; ci-pipeline.yml:100-112; reality/cli/index.md @522192c]
- CloudFormation for self-hosting: `lambda.cfn.yml` (container Lambda + Function URL), `ec2.cfn.yml` (single instance + caddy TLS), `ecs-fargate.cfn.yml` (ALB cluster), `ami-pipeline.cfn.yml` (Image Builder for the appliance AMI). [App deploy/aws/README.md @522192c]
- Template status, in its own words: "new (Aug 2026) and lint-clean" and "beta until that pipeline is green". [App deploy/aws/README.md @522192c]
- Self-host access: one `AccessToken` "Gates all routes, including reads"; empty means "explicitly open instance". [App deploy/aws/README.md @522192c]
- Heroku: `app.json` and `heroku.yml` define a container deploy with memory or S3 storage. [App app.json, heroku.yml @522192c]
- AWS Marketplace: docs only. "AMI has never existed" (A-7); Marketplace section labelled PROPOSED; P-398 has open blockers and pricing. [App team/roles/devops/reviews/08/11/v0.33.54__devops-review__api-deployment-and-marketplace.md; debriefs/06/23/v0.33.31__debrief__briefs-processing-21-june-2026.md]
- MCP: `/mcp` endpoint mounted via fastapi-mcp on both the User and Admin Lambdas. [App sgraph_ai_app_send/utils/MCP__Setup.py; lambda__user/fast_api/Fast_API__SGraph__App__Send__User.py; lambda__admin/.../Fast_API__SGraph__App__Send__Admin.py]
- Admin: separate auth-protected Admin Lambda (tokens, keys, users, vault, rooms, invites, analytics, cache) and an admin UI; CI deploys the Admin Lambda to dev only. [App reality/admin-api/index.md; Map s.1, s.3]

## 3. Services around it (as the repositories state them)

- Data rooms and invites: 12 admin endpoints (`/rooms/create`, `/rooms/invite/{id}`, `/rooms/audit/{id}`, `/invites/accept/{code}` ...); room key exchange "is manual (out-of-band)". [App reality/admin-api/index.md @522192c]
- Early access: `POST /early-access/signup` exists; "n8n + WorkMail pipeline for email handling EXISTS"; "Stripe webhook for auto-token creation DOES NOT EXIST". [App reality/identity/index.md @522192c]
- PKI key registry (publish, lookup, transparency log) and a users service. [App reality/identity/index.md @522192c]
- Analytics: admin analytics routes and CloudFront/CloudWatch collectors exist; the request analytics middleware is disabled; the code comment says it "creates 5 files per request, caused 65k+ file buildup" and needs a redesign. [App lambda__admin/Fast_API__SGraph__App__Send__Admin.py:148-150; Map s.4]
- Support and services named on the sgraph.ai pricing page (no code behind them found): "Sherpa responds within 48h", "Email support via Sherpa", "Best-effort SLA", Dedicated and Managed tiers "Contact us for pricing" / "Professional services", Partner "White Label". [App sgraph_ai__website/en-gb/pricing/index.html @522192c]
- The services Factory catalogue is held elsewhere, not in these three repositories.

## 4. Who it is for (only as named in the files)

- "The service will initially be used by friends and family, with a future billing model once validated." [App library/docs/_to_process/project - Secure Send Service brief.md, Feb 2026]
- "The MVP is invitation-only, gated by pre-distributed access tokens." [same brief]
- "Three UIs serve different audiences: the user workflow, power user tools, and an admin console." [App README.md @522192c]
- sgraph.ai product page use cases: "Send contracts, financials, and legal documents"; "encrypted data rooms for due diligence, M&A, or board materials"; "Password Sharing"; "AI Agent Coordination". [App sgraph_ai__website/en-gb/product/index.html @522192c]
- EC2/AMI: "For teams that need full control of the runtime environment." [App sgraph_ai__website/en-gb/architecture/index.html @522192c]
- Partner tier: "Offer SG/Send functionality to your customers under your own brand." [App sgraph_ai__website/en-gb/pricing/index.html @522192c]
- send.sgit.ai: "send a file to anyone"; a page "for agents". [Site README.md; website/pages/use/agents/index.md @063bef9]
- Investor one-pager markets named: "regulated industries", "Healthcare data sharing", "Legal tech". [App library/alchemist/materials/v0.13.12__investor-one-pager__sg-send.md, dated 10 Mar 2026]
- Caveat on the same site: "A beta. Do not upload confidential or illegal content." [Site website/pages/learn/security/index.md @063bef9]

## 5. Live vs beta vs planned

| Item | State | Evidence |
|---|---|---|
| send.sgraph.ai transfers | Deployed; "Currently in private beta" | App README.md; ci-pipeline__prod.yml (manual dispatch) |
| Version on prod | Not recorded (prod = dev head at dispatch) | Map s.10 item 3 |
| main.send.sgraph.ai | v0.34.0, unchanged since 12 Oct 2026 (main head `063a3d6`) | Map s.1 |
| dev.send.sgraph.ai | v0.34.6 | App sgraph_ai_app_send/version, pyproject.toml |
| Append lanes v2 (Phases 1-3) | dev only: "Production (send.sgraph.ai) has none of this yet" | App team/humans/dinis_cruz/debriefs/11/25/v0.33.69__debrief__append-lanes-v2-phases-1-3.md |
| vault.sgraph.ai, workspace.sgraph.ai | Deploy workflows exist; workspace UI is v0.1 | App deploy-ui-vault.yml, deploy-ui-workspace.yml; Map s.1 |
| send.sgit.ai v0.1.4 | Deployed by `deploy-pages.yml`; calls itself "A beta" | Site tools/version.json; learn/security/index.md |
| api.send.sgit.ai v0.1.1 | Deployed by `deploy-pages.yml` | API tools/version.json |
| send.sgit.ai links opening on send.sgraph.ai | proposed ("no live run recorded") | Site website/data/features.json |
| Transfers over 4 MB on send.sgit.ai | proposed (API refuses with ETOOLARGE) | Site website/data/features.json |
| Docker image `diniscruz/sg-send-vault` | EXISTS | App reality/infra/index.md (updated 1 Jun 2026) |
| sgit CLI (`sgit-ai`) | EXISTS (separate repo) | App reality/cli/index.md |
| CFN Lambda / EC2 | Templates exist; "beta until that pipeline is green" | App deploy/aws/README.md |
| CFN Fargate | "no live deployment yet (Phase B)" | App reality/infra/index.md |
| AMI / AWS Marketplace | PROPOSED; no AMI baked (P-408) | App reality/infra/index.md; devops review 08/11 A-7 |
| Terraform, publish pipeline | PROPOSED (P-405, P-410) | App reality/infra/index.md |
| Structure key split | PROPOSED | App reality/vault/index.md |
| Self-service tokens, usage meter, vault hosting fees | proposed | Site website/pages/use/pricing/index.md; features.json |
| Stripe to token automation | DOES NOT EXIST; tokens issued by hand | App reality/identity/index.md; Site BRIEF-CORRECTIONS.md |
| Billing / credits ledger | PROPOSED only (`identity/proposed/billing-credits.md`); roadmap Phase 3 deferred | App reality; .issues/issues/Project-1/issues/Phase-3/issue.json |

## 6. Public figures in committed files

- Tests: 113 Python test files, 1,167 `def test_`, 127 JS test files (count over the clone). [Map s.1]
- Tests as stated: "~3130+" unit tests (2026-09-08) [App reality/index.md]; "~2015+ tests" [same file, domain map row]; "56 tests passing" at v0.2.21 [App README.md]; "592 automated tests" [one-pager, 10 Mar 2026]; 43 tests in API release v0.1.1 [API README.md]; live smoke "19/19" [App git log `1d2eb36`].
- Endpoints: 33 User + 51 Admin, "83+" in total [App reality/index.md]; "76 API endpoints" [one-pager, 10 Mar 2026].
- Performance (28 Feb 2026, pre-CDN): cold start total 19.10 s, warm 1.10 s. [App reality/security/index.md]
- Big vault open: 7,843 requests (about ten minutes) down to "204 requests, 24 s"; S3 batch floor "about 1.6 s per 50 objects" before the server change. [App debriefs/10/23/v0.33.69__debrief__big-vault-open-bulk-tree-load.md]
- Prices on the sgraph.ai pricing page: "£5", "500 file transfers · £0.01/file", "3-month credit validity", "Stripe payment (card, Apple Pay)", marked "Available Now"; Marketplace "Coming soon"; self-hosted "Free". A Stripe payment link is on the page. [App sgraph_ai__website/en-gb/pricing/index.html @522192c]
- Customers and money appear only in an investor one-pager dated 10 Mar 2026 (a customer count, managed and data-room tier prices, and fundraising terms) [App library/alchemist/materials/v0.13.12__investor-one-pager__sg-send.md @522192c]. Not repeated here: no other file or code verifies them, and they are nine months old. **Retired by Dinis, 20 Dec 2026 ~22:40 UTC, in cl-1.send.conductor's session ("we can retire for now the 10 of investor one-pager"): not a source for the review.**
- The reality index itself flags that one-pager's figures as "may differ from current code-verified count". [App reality/alchemist/index.md]
- No usage figures (transfers, users, traffic) and no revenue figures appear in any other file read; analytics middleware is disabled, so the code has no current request counts to report. Nothing in the repos verifies the one-pager's customer count.

## 7. Gaps and contradictions between docs and code

- **IP salt.** README ("hashed with a daily rotating salt"), reality/security ("SHA-256 with daily salt"), the sgraph.ai product page ("Hashed with daily salt") and send.sgit.ai ("salted daily") all claim a salt. The code hashes without one: `hashlib.sha256(value.encode())` [App lambda__user/service/Transfer__Service.py:45-51], `Routes__Transfers.py:143,241`, `Middleware__Analytics.py:39`. No salted path found.
- **Pricing vs billing.** sgraph.ai shows "£5 ... Available Now" with a Stripe link, but "No billing, no self-service tokens and no meter exist on the server" [Site BRIEF-CORRECTIONS.md] and no Stripe-to-token code exists [App reality/identity/index.md]. Payment may be taken; the token that follows is made by hand.
- **Managed pricing.** One-pager lists managed tiers as available (prices not repeated, see section 6); pricing page: "Custom", "Contact us". No managed-service code.
- **Deployment target count.** "7 deployment targets" counted in docs; devops review: "aspirational, not deployed", 4 working. [App devops review 08/11 A-7]
- **Marketplace.** Pricing page offers "One-click deployment" ("Coming soon"); no AMI exists; P-398 blockers open.
- **Structure key.** Documented as part of the key model, but unused; metadata objects are encrypted with the read key. [App reality/vault/index.md]
- **Version drift.** App version file v0.34.6 vs debriefs named v0.33.69 vs README status "v0.2.21"; Site README "v0.1.1" vs `tools/version.json` v0.1.4; API README "ten ES modules" vs 11 files in `releases/v0.1.1/send/`. [Map s.1, s.10; API README.md]
- **Runtime.** README stack "Python 3.12 / arm64"; devops review says the Lambdas run Python 3.13 x86_64. [App README.md; Map s.4]
- **Retention by tag.** Append lane expiry relies on an S3 lifecycle rule by tag; no such rule is in `deploy/aws/*.cfn.yml` (only a 30-day log retention), and production buckets have no IaC (devops A-1).
- **Token semantics.** One counter is consumed by upload completion and by download page open; revoked tokens can work for up to 60 s per warm Lambda (cache). [App Routes__Transfers.py:144,242; Service__Access_Token.py:22; Map s.5]
- **sgit commands.** The CLI index's command table lists `sgit share` and `sgit export`, which its own note says were removed in sgit-ai 0.18.0. [App reality/cli/index.md]
- **Stale reality domains.** infra (1 Jun), identity (28 Apr), security (8 Jun) predate the Aug templates and Nov append lanes. [Map s.7]
- **Interop.** send.sgit.ai to send.sgraph.ai compatibility is "asserted from the shared formats", not tested live. [Site BRIEF-CORRECTIONS.md]
- **Admin on prod.** CI skips the Admin Lambda for main and prod; how it is updated there is not recorded. [Map s.3, s.10]
- **Not audited.** "nobody outside the project has reviewed this site's use of it" (send.sgit.ai); the only external review recorded is an AI-assisted assessment of CloudFront logs (28 Feb 2026). [Site learn/security/index.md; App reality/security/index.md]
