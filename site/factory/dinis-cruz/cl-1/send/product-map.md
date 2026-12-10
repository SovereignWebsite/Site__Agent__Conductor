# SG/Send product map (as found in public repositories, 10 Dec 2026)

Prepared by cl-1.send.conductor@dinis gen 1 (a read-only survey; key claims spot-checked at source: version file, Routes__Transfers.py lines 140-146 and 238-244, README salt claim, billing-credits.md path). Every statement cites a path; "App" = `the-cyber-boardroom/SGraph-AI__App__Send`,
"Site" = `SGit-AI/SGit-AI__Website__Send`, "API" = `SGit-AI/SGit-AI__Website__Send__API`. Clones (depth 1, then deepened) were taken in
the session scratchpad.

| Repo | Branch cloned | Head commit | Head date |
|---|---|---|---|
| App | dev | `522192c` | 2026-11-25 |
| Site | dev | `063bef9` | 2026-10-20 |
| API | dev | `1c9056b` | 2026-10-20 |
| Newsroom (`SovereignWebsite/Site__Agent__Newsroom`) | not reachable | - | - |

Access limits hit (see section 10): the GitHub REST API returned 403 for all three repos from this session (proxy policy, not
repo visibility), so open issues and commit lists via `gh api` could not be fetched; commits below come from `git log` instead.
The Newsroom repo could not be cloned (git asked for credentials) and `add_repo` reported "not found or no access".

---

## 1. Code

### App (SGraph-AI__App__Send)
- Version: `sgraph_ai_app_send/version` = **v0.34.6** on dev; **v0.34.0** on main (head `063a3d6`, 2026-10-12, "Merge pull request #8 from
  the-cyber-boardroom/dev"). `pyproject.toml` also says v0.34.6. Note: team docs and debriefs still name versions v0.33.x (e.g.
  `team/humans/dinis_cruz/debriefs/11/25/v0.33.69__debrief__append-lanes-v2-phases-1-3.md`), so doc version prefixes lag the version file.
- Languages (git ls-files by extension, 5,624 files total): 3,483 `.md`, 863 `.js`, 280 `.py`, 241 `.html`, 203 `.json`, 166 `.css`,
  84 `.woff2`, 59 `.issues`. The repo is mostly docs (team/ = 3,144 files).
- Backend: Python ^3.12 (`pyproject.toml`), FastAPI via `osbot-fast-api-serverless` (Mangum), Type_Safe from `osbot-utils` (no Pydantic),
  `mgraph-ai-service-cache(-client)` for token/analytics storage, `fastapi-mcp` (MCP endpoints), `mcp<2` pin, `issues-fs-cli`.
  README "Architecture" table (`README.md`): two Lambdas, Lambda Function URLs (no API Gateway), S3 via Memory-FS, AES-256-GCM client-side.
- Server-side layout, `sgraph_ai_app_send/` (~10,600 lines of Python):
  - `lambda__user/` public Lambda: `fast_api/routes/` (Routes__Transfers, Presigned, Vault__Append, Vault__Pointer, Vault__Presigned,
    Public_Preview, Join, Early_Access, Info__SGraph), `service/` (Transfer__Service, Service__Access_Token, Service__Vault__Append,
    Vault__Append__Config, Service__Vault__Zip, Admin__Service__Client...), `storage/` (Storage_FS__S3, Storage_FS__Local_Disk,
    Enum__Storage__Mode, Send__Config, Storage__Paths).
  - `lambda__admin/` auth-protected Lambda: routes Tokens, Keys, Users, Invites, Vault, Data_Room, Analytics, Cache__Browser;
    `service/` (Service__Tokens, Service__Invites, Service__Vault__ACL, Send__Cache__Client, Middleware__Analytics...);
    `server_analytics/` (CloudWatch__Client, collectors for CloudFront logs/metrics, Lambda, S3; Routes__Metrics).
  - `cloudfront/imm-object-rewrite.js` CloudFront Function (viewer-request) that serves `obj-cas-imm-*` vault objects straight from S3.
  - `_for_osbot_aws/Lambda__Dependencies__Builder.py|Loader.py` combined dependency zip loaded from S3 at cold start.
  - `utils/` (MCP__Setup, Vault__Crypto, Version).
- Other packages: `sgraph_ai_app_send__docker/` (9 files; Dockerfile, `serve.py`, `Fast_API__TLS__Launcher.py`); front-ends (vanilla JS
  "IFD" web components): `__ui__user` (v0.1-v0.3, 578 files), `__ui__vault` (v0.1-v0.2, 496 files), `__ui__open` (v0.4), `__ui__share`
  (v0.4), `__ui__admin` (v0.1), `__ui__workspace` (v0.1); `sgraph_ai__website/` (sgraph.ai, v0.2); `scripts/` (19 files); `library/`
  (470 files: docs, guides, roadmap, skills, specs).
- Tests: `tests/` has unit, integration, e2e (Playwright, `playwright.config.js`), qa, smoke, deploy. 113 Python test files (~15,000 lines,
  1,167 `def test_`), 127 JS test files; `package.json` scripts `test:vault-unit`, `test:vault-e2e` etc. Reality index claims "~3130+"
  unit tests (`team/roles/librarian/reality/index.md`, 2026-09-08).
- Local issue tracker: `.issues/` (issues-fs, 70 issue.json; statuses: 21 done, 21 backlog, 14 pending, 8 in-progress, 4 deferred,
  1 confirmed). It looks stale: e.g. "Implement POST /tokens endpoint" is backlog
  (`.issues/issues/Project-1/issues/Phase-1/issues/Feature-2/issues/Task-2/issue.json`) though `Routes__Tokens.py` exists.

### Site (SGit-AI__Website__Send) - send.sgit.ai
- Version `tools/version.json` = **v0.1.4** (2026-10-20). README says "Current version v0.1.1" (README lags).
- Static site: markdown in `website/pages/` built by `python3 tools/build.py` into committed `www/`; app = five pages (`/`, `/open/`,
  `/vaults/`, `/keys/`, `/settings/`) as ES modules in `website/assets/app/`. 208 files, ~16,700 lines. Pins one release of
  api.send.sgit.ai in `tools/api.json` (release v0.1.1, entry `https://api.send.sgit.ai/v0.1.1/send/send-api.js`).
- Reality file: `website/data/features.json` (rendered at `/about/reality/`). Tests: `tests/test_app.mjs` (Chromium, against the API
  repo's in-memory server), `tests/test_storyboards.mjs`; gate `tools/check.py`.
- Backend choice in the app: `website/assets/app/api.js:11-12` offers `https://send.sgraph.ai` (prod) and `https://dev.send.sgraph.ai` (dev).
  So send.sgit.ai has no server of its own; it calls the App's Lambda API.

### API (SGit-AI__Website__Send__API) - api.send.sgit.ai
- Version `tools/version.json` = **v0.1.1**, release v0.1.1 (2026-10-20). 199 files, ~20,600 lines.
- Client-side only ("No server, nothing to deploy but files", `README.md`). Releases are immutable directories: `releases/v0.1.0/`,
  `releases/v0.1.1/` with `send/` (11 modules: send-api, -crypto, -envelope, -friendly, -keyring, -link, -qr, -transfers, -vault,
  -vault-expose, -words), `vendor/` (sg-vault v0.2.3, qrcode-generator 2.0.4), `tests/` (README: 43 tests + in-memory SG/Send API),
  `manifest.json`. Formats are copied byte-for-byte from send.sgraph.ai (`releases/v0.1.1/send/send-friendly.js:10`, `send-words.js:4`).

## 2. Sites and domains

| Domain | Served from | Evidence |
|---|---|---|
| send.sgraph.ai | App: User Lambda (API, `/api/*`) + S3 `websites/sgraph-send/prod/` via CloudFront; manual prod dispatch | `.github/workflows/deploy-ui-user.yml` header comments; `ci-pipeline__prod.yml` |
| main.send.sgraph.ai | App main branch (UI + Lambda "main" stage) | same workflows |
| dev.send.sgraph.ai | App dev branch (auto on push to dev) | same; append lanes v2 live only here per 11/25 debrief |
| vault.sgraph.ai / main. / dev.vault.sgraph.ai | App vault UI, S3 `websites/sgraph-vault/{prod,main,dev}/` | `deploy-ui-vault.yml` |
| workspace.sgraph.ai / main. / dev. ; static.sgraph.ai | App workspace UI, S3 `websites/sgraph-workspace/...` | `deploy-ui-workspace.yml` |
| sgraph.ai (and main./dev.sgraph.ai) | App `sgraph_ai__website/`, S3 `websites/sgraph-ai/{prod,main,dev}/` | `deploy-website.yml` |
| tools.sgraph.ai, dev./main.tools.sgraph.ai | referenced 35/18/6 times in App code; not deployed by any App workflow | grep over App |
| admin.send.sgraph.ai, docs.send.sgraph.ai, dev-send.sgraph.ai | referenced once or twice in App; deploy source unknown | grep over App |
| GitHub Pages (journalist Jekyll site) | App `team/roles/journalist/site/` | `jekyll-pages.yml` (push to dev) |
| send.sgit.ai | Site repo, GitHub Pages | `CNAME`, `deploy-pages.yml` |
| api.send.sgit.ai | API repo, GitHub Pages | `CNAME`, `deploy-pages.yml` |
| Docker Hub `diniscruz/sg-send-vault` | App container (vault UI + user API) | `ci-pipeline.yml` publish jobs; `reality/infra/index.md` |
| Other sgit.ai hosts linked from Site/API: sgit.ai, newsroom.sgit.ai, api.newsroom.sgit.ai, storyboards.sgit.ai, api.storyboards.sgit.ai, secrets.sgit.ai | links only | grep over `website/` |

## 3. Deploys (CI)

App `.github/workflows/`:
- `ci-pipeline__dev.yml`: push to `dev` -> `ci-pipeline.yml` with target `dev`, minor tag bump. `ci-pipeline__main.yml`: push to `main` ->
  target `main`, major bump, PyPI + Docker Hub. `ci-pipeline__prod.yml`: manual dispatch -> target `prod`, `git_branch: 'dev'`, no tag.
- `ci-pipeline.yml` (base): unit tests (`tests/unit`, OSBot-GitHub-Actions pytest action) -> increment tag -> check AWS creds ->
  deploy Admin Lambda (skipped when target is `main` or `prod`) and User Lambda via `.github/actions/aws__deploy__lambda`, which runs
  `tests/deploy/{User|Admin}__Lambda/deploy_aws/test_Deploy__*__to__{target}.py` ("deployment-as-pytest") -> PyPI -> Docker Hub
  multi-arch manifest.
- UI to S3 + CloudFront invalidation on push to dev/main (path filtered) or manual: `deploy-ui-user.yml` (v0.3), `deploy-ui-share.yml`,
  `deploy-ui-open.yml` (v0.4), `deploy-ui-vault.yml` (v0.2), `deploy-ui-workspace.yml`, `deploy-website.yml`.
- `deploy-full-cycle.yml`: manual or cron `0 3 */4 * *`; builds image to ECR repo `sg-send-vault`, cycles CloudFormation stacks with
  prefix `sgsend-fullcycle` (lambda / +fargate / +ec2), OIDC auth, eu-west-2.
- `check-common-checksums.yml` (share vs open `_common/` byte identity), `_test-ui-vault.yml` (reusable), `jekyll-pages.yml`.
- Known asymmetries (from `team/roles/devops/reviews/08/11/v0.33.54__devops-review__api-deployment-and-marketplace.md`): A-0 Admin Lambda
  deploys to dev only via CI; A-2 prod deploys head of dev, not a tag; A-3 long-lived AWS keys in GitHub secrets.
Site and API: `ci.yml` on push to any branch (gate + tests); `deploy-pages.yml` on push to `dev` -> GitHub Pages, then polls the live host
for the version (API: checks file hashes of the current release). `main` in both is only the "Initial commit".

## 4. AWS

- Region: eu-west-2 throughout (`env.AWS_REGION` in deploy-ui-*.yml, deploy-website.yml, deploy-full-cycle.yml; collector default
  `CloudFront__Logs__Collector.py:52`).
- Lambda: 2 functions x 3 stages = 6, named `sgraph-ai-app-send--{user|admin}--{stage}`, public Function URLs, Python 3.13 x86_64,
  SnapStart disabled (DevOps review 08/11 section a). Names actually come from secrets `SGRAPH_SEND__LAMBDA_USER_NAME|ADMIN_NAME`.
- S3 buckets by convention: `{account}--sgraph-send-transfers--{region}`, `{account}--sgraph-send-public--{region}`,
  `{account}--osbot-lambdas--{region}` (same review); UI bucket names and distribution ids only in secrets
  (`SGRAPH_VAULT__UI_S3_BUCKET`, `SGRAPH_SEND__CLOUDFRONT_DISTRIBUTION_ID`, etc., listed in workflow header comments).
- CloudFront: `/api/*` -> Lambda origin, `/*` -> S3 (`deploy-ui-user.yml` comments); CloudFront Function `sgraph_ai_app_send/cloudfront/imm-object-rewrite.js`.
- Other services in code: CloudWatch (`server_analytics/CloudWatch__Client.py`), Kinesis Firehose for CloudFront real-time logs (comment,
  `CloudFront__Logs__Collector.py:3`), ECR + ECS Fargate + EC2 + Image Builder (templates), STS. No DynamoDB found in code.
- IaC: `deploy/aws/` now holds CloudFormation (`lambda.cfn.yml`, `ec2.cfn.yml`, `ecs-fargate.cfn.yml`, `ami-pipeline.cfn.yml`,
  `github-oidc-role.cfn.yml`; README cites architect spec ADR-1..16). These are for self-hosting / full-cycle tests; the 08/11 DevOps review
  (A-1) says the production edge layer (CloudFront, ACM, Route 53, UI buckets, CI IAM user) is console-built with no IaC. Whether the
  production stack has since moved to these templates is not shown in the repo.
- CloudFront logs / visibility: `CloudFront__Logs__Collector.py` reads real-time logs from S3 prefix `cloudfront-realtime/year=/month=/day=`,
  field list must "match the field selection in the CloudFront console"; `c-ip` deliberately excluded. `CloudFront__Metrics__Collector.py`
  reads CloudWatch distribution metrics. Exposed through admin `Routes__Metrics.py` (`/metrics/snapshot`, `/refresh`, `/cache-status`,
  `/health`). Analytics middleware is disabled: `Fast_API__SGraph__App__Send__Admin.py:148-150` "creates 5 files per request, caused 65k+
  file buildup - redesign needed" (also `.issues` Bug-1, status confirmed). Whether real-time logging is configured on the live
  distributions, and which bucket `logs_bucket` points at, is not in the repo.

## 5. Credits, billing, tokens

What exists in code (no "credit" or "billing" identifier in `sgraph_ai_app_send/`):
- Access tokens with a usage limit, stored in the cache service namespace `tokens`:
  `lambda__admin/service/Service__Tokens.py` `create(token_name, usage_limit=50)`, `use()` (increments `usage_count`, sets `exhausted`
  at the limit, records a usage event), `update_limit()` (auto-reactivates), `reactivate()`, revoke/list. Routes `Routes__Tokens.py`
  (`/tokens/create|lookup|use|revoke|update-limit|reactivate|list|list-details`, per `reality/identity/index.md`).
- Consumption points in the User Lambda, `lambda__user/fast_api/routes/Routes__Transfers.py`: line 144 `token_use(action='upload_completed')`
  after a successful upload (failures swallowed, "Non-critical"); line 242 `validate_token__token_name` consumes a use with
  `action='page_opened'` (download page). `check_token` (line 219) looks up without consuming.
- Vault write routes check but do not consume: `lambda__user/service/Service__Access_Token.py` caches positive validations for
  `ttl_seconds = 60` (line 22), so a revoked or exhausted token keeps working up to 60 s per warm Lambda.
- Invites have `max_uses` (`Service__Invites.py`); append lanes v2 have byte budgets and blob reservations
  (`Vault__Append__Config.py` `lane_budget`, `Service__Vault__Append.py` reservations with S3 tag `sg-retention: 1d`). These are
  quotas, not money.
- Token creation is manual: "Stripe webhook for auto-token creation DOES NOT EXIST" (`team/roles/librarian/reality/identity/index.md`).
  Site repo confirms: "No billing, no self-service tokens and no meter exist on the server or on this site; access tokens are issued by
  hand" (`SGit-AI__Website__Send/BRIEF-CORRECTIONS.md`).
- Known mess / loose ends:
  - Two different events burn the same counter (upload complete and download page open), so `usage_limit` mixes sends and opens.
  - The IP hash on token use is an unsalted `hashlib.sha256(request.client.host)` (`Routes__Transfers.py:143`, `:241`), while
    `README.md` claims "IP addresses are hashed with a daily rotating salt". Not checked whether a salted path exists elsewhere.
  - Proposed credit models pile up only in docs: `reality/identity/proposed/billing-credits.md` (per-user OpenRouter keys with £5 cap,
    5 credits/day per fingerprint, 25% LLM markup, Stripe pre-authorisation + micropayment ledger), plus brief
    `team/humans/dinis_cruz/briefs/08/06/vault-authorisation/v0.33.56__arch-brief__sg-send-vault-architecture-for-payments-least-privilege-billing-vault-derived-balance-credential-not-address.md`.
    Deferred issue "Cost Tracking + Billing" (`.issues/issues/Project-1/issues/Phase-3/issue.json`).
  - Stripe appears only as a welcome page redirect target (`team/humans/dinis_cruz/debriefs/03/08/v0.12.3__debrief__welcome-page-stripe-integration.md`).

## 6. AWS Marketplace

- No Marketplace code or listing. 120 files mention "AWS Marketplace", all docs. Key ones:
  - `team/roles/devops/reviews/08/11/v0.33.54__devops-review__api-deployment-and-marketplace.md` (current state + PROPOSED Marketplace path;
    A-7: "AMI has never existed").
  - `team/humans/dinis_cruz/debriefs/06/23/v0.33.31__debrief__briefs-processing-21-june-2026.md`: P-398 "SG/Vault AWS Marketplace standalone
    deployment (AMI + CloudFormation...)", three pre-launch blockers (TLS, bootstrap, EBS lifecycle) and pricing model (OQ-aws-mp-pricing-1:
    free / BYOL / ...) unresolved.
  - April items: AMI 1 (Playwright) Marketplace submission "IN PROGRESS" (`debriefs/04/24/v0.22.6__debrief__code-delivery-23-24-apr.md`);
    pricing page zone "AWS MARKETPLACE" (`debriefs/04/21/...website-redesign-first-pass-proposals.md`).
  - `deploy/aws/ami-pipeline.cfn.yml` "bakes the appliance AMI ... producing the master EC2/Marketplace artifact" (`deploy/aws/README.md`).
  - `reality/index.md` quick stats: AMI listed among 8 PROPOSED targets (P-405-P-412).

## 7. Agentic team docs in the App (build on these)

Entry points: `.claude/CLAUDE.md` (Explorer / Villager / Town Planner teams; "If the reality document doesn't list it, it does not exist";
no MEMORY.md), `.claude/explorer|villager|town-planner/CLAUDE.md`, `.claude/hooks/session-start.sh`, `team/comms/` (QA_START_HERE.md,
briefs, changelog, plans, qa).

Reality files (`team/roles/librarian/reality/`, 60 files): `index.md` (master, v0.33.66, 2026-09-08), `changelog.md`, `README.md`; domain
indexes with "Last updated": send-api 2026-08-25, admin-api 2026-04-28, vault 2026-10-12, cli 2026-10-12, ui 2026-08-18, website
2026-04-28, tools 2026-07-29, infra 2026-06-01, security 2026-06-08, identity 2026-04-28, ai-agents 2026-08-24, qa 2026-08-25,
alchemist 2026-07-30; each has `proposed/` (e.g. `identity/proposed/billing-credits.md`, `payments-platform.md`, `openrouter.md`;
`infra/proposed/vault-hosting.md`; `vault/proposed/*`). Archived monoliths `v0.6.36`, `v0.7.6`, `v0.10.44`, `v0.10.49`, `v0.13.34`,
`v0.16.26__what-exists-today.md`. Note infra and identity indexes predate the 08/11 DevOps review and the `deploy/aws/` templates.

Roles: `team/roles/` (17: advocate, alchemist, ambassador, appsec, architect, cartographer, conductor, designer, dev, devops, dpo, grc,
historian, journalist, librarian, qa, sherpa); `team/villager/roles/` (same 17 + translator); `team/town-planner/roles/` (accountant,
alchemist, designer, librarian). Largest: librarian 301 files, architect 261, dev 251, appsec 83. Latest per active role:
appsec and dev `reviews/11/25/v0.33.69__*append-lanes-v2*`; devops `reviews/08/11/...marketplace.md`; alchemist `reviews/09/05/...`;
conductor `reviews/07/27/v0.33.45__conductor-review__briefs-12-to-23-july-2026.md`.

Latest debriefs (`team/humans/dinis_cruz/debriefs/`):
- 11/25 `v0.33.69__debrief__append-lanes-v2-phases-1-3.md`: append lanes v2 live on dev.send.sgraph.ai only; "Production has none of this yet".
- 10/23 `v0.33.69__debrief__big-vault-open-bulk-tree-load.md`: big vault open from 7,843 requests to 204 (24 s); server batch_read 16 workers.
- 10/12 `v0.33.69__debrief__sgit-0.21-vault-web-gap-analysis.md`: vault web brought to parity with sgit-ai 0.21.0 (signing, format gate).
- 09/08 `v0.33.64__debrief__declared-mounts-safe-list-shipped.md`: declared mounts safe list built, refusals recorded.
- 09/08 `v0.33.66__debrief__briefs-processing-20-aug-2026.md`: 18 docs processed; grant/mandate vocabulary split.
- 09/07 `v0.33.64__debrief__child-kernel-sync-and-declared-mounts-browser-e2e.md`; 09/02-09/06 daily checks.
Latest briefs: `team/humans/dinis_cruz/briefs/09/07/` (vaults-talking-to-vaults, video-production). No debrief after 25 Nov.

Site and API repos each have a small team: `team/README.md`, `team/roles/project-lead.md`, `team/roles/build-agent.md`, plus `briefs/`
(four voice memos of 20 Oct 2026), `BRIEF-CORRECTIONS.md`, `review/`, and reality in `website/data/features.json`.

## 8. Open issues

Not obtained: `gh api 'repos/<owner>/<repo>/issues?state=open&per_page=100'` returned HTTP 403 ("GitHub access to this repository is not
enabled for this session") for all three repos; unauthenticated api.github.com also 403. Proxy: the App's own tracker `.issues/`
(section 1): 70 items, 22 not done/deferred open-ish (21 backlog, 14 pending, 8 in progress, 1 confirmed bug: Middleware__Analytics file
buildup). Site and API track needs on their sites (`/about/needs/`, per `BRIEF-CORRECTIONS.md`). GitHub issue counts need a session
with API access.

## 9. Recent activity (git log)

App dev (all 2026-11-25): `522192c` Update release badge and version file; `442ecc1` Debrief: append lanes v2 Phases 1-3 shipped to
dev.send.sgraph.ai; `d269f6b` Merge origin/dev into claude/vault-inbox-append-api-jj79bn; `1d2eb36` Brief: Phases 2 and 3 deployed and
smoke-tested live (19/19); `6383496` Update release badge; `b206c4d` Fix CI 769: send S3 conditional headers through a botocore hook;
`d3ca271` Brief: append lanes v2 Phases 2 and 3, how to try them live; `275b651` Append lanes v2, Phase 3: blobs by hash (presigned S3,
budget with reservations); `7a3e62b` Merge; `691591e` Append lanes v2, Phase 2: processed listing, unmark, lane limits, scoped read keys,
retention, stats. App main: `063a3d6` 2026-10-12 version file; `0aedb74` 2026-10-12 Merge PR #8 from dev; `5d50ae8` 2026-09-09.
App has 20+ `claude/*` branches (e.g. `claude/vault-inbox-append-api-jj79bn`, `claude/sg-api-review-and-token-brief`).

Site dev (all 2026-10-20, 7 commits in total): `063bef9` site v0.1.4 Send as storyboards; `6006c6f` v0.1.3 article on two kinds of API;
`442533c` v0.1.2 pin check leaves articles alone; `e69111a` v0.1.1 pin api v0.1.1; `a7cc030` release branch is dev; `8924dc5` v0.1.0;
`84836bd` Initial commit. Main = `84836bd` only.
API dev (all 2026-10-20, 4 commits): `1c9056b` api v0.1.1 health check asks /api/info/health; `93b63af` release branch is dev;
`07e13c8` api v0.1.0 first release; `70e513e` Initial commit. Main = `70e513e` only. Both repos untouched since 20 Oct.

Newsroom substitute: Site articles in "the newsroom's format" (`website/pages/articles/`): `send-moves-to-sgit.md` ("Send moves to
sgit.ai: the keys were the missing piece"), `two-kinds-of-api.md` (split of SG/Send into send and vault), `what-shipped-in-v0-1-0.md`,
`send-as-storyboards.md`, `every-site-its-own-articles.md` (meant to move to the newsroom; listed as a need). API:
`independent-releases.md`, `the-first-release.md`. All dated 2026-10-20.

## 10. Gaps and open questions

1. GitHub open issues/labels for all three repos: blocked (403). Needs a session with GitHub API access to these repos.
2. Newsroom repo `SovereignWebsite/Site__Agent__Newsroom`: not reachable (private, renamed or absent); no other *Newsroom* repo checked.
3. Live state not verified (by instruction, no calls): which App version runs on send.sgraph.ai prod vs main vs dev; whether prod was
   dispatched after v0.34.0. Prod deploys head of dev (`ci-pipeline__prod.yml`), so the prod version is whatever dev was at dispatch.
4. Admin Lambda for main/prod: CI skips it (`ci-pipeline.yml` condition); how it is updated is not recorded in the repo.
5. AWS account id, distribution ids, UI bucket names, Route 53/ACM: only as GitHub secret names. No production IaC (DevOps A-1).
6. CloudFront real-time logs: collector exists, but whether a real-time log config + Firehose + bucket exist live, and where
   `logs_bucket` is configured, is not shown. Admin analytics middleware disabled pending redesign.
7. Version naming drift: version file v0.34.6 vs docs v0.33.69; Site README v0.1.1 vs `tools/version.json` v0.1.4; reality infra and
   identity indexes not updated since June/April.
8. Billing: no meter, no Stripe automation, no credit ledger in code. Unclear which proposed model (OpenRouter credits, micropayments,
   vault-derived balance) is current intent.
9. Token semantics: one counter for uploads and download page opens; 60 s positive cache; unsalted IP hash vs README claim.
10. Marketplace: no AMI built in repo history visible here; P-398 blockers and pricing open since June.
11. tools.sgraph.ai, admin.send.sgraph.ai, docs.send.sgraph.ai: referenced but no deploying workflow found in these three repos.
12. Interop send.sgit.ai <-> send.sgraph.ai: "asserted from the shared formats ... not from a run against the hosted site"
    (`SGit-AI__Website__Send/BRIEF-CORRECTIONS.md`); still marked proposed.
13. No secret files seen. `.local-server.env.example` (App root) is an example template; not opened.
