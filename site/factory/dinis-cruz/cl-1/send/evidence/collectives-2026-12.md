# SG/Send since 13 Oct 2026: how many agents did the work

Evidence from git history and committed docs only. Repositories: SGraph-AI__App__Send (the app), SGit-AI__Website__Send (send.sgit.ai), SGit-AI__Website__Send__API (api.send.sgit.ai). Machine-readable version: `collectives-2026-12.json` (same folder).

| # | Deliverable | Commits | Files | Committing sessions | Sessions incl. doc-stated | Peak parallel | Start (UTC) | Finish (UTC) |
|---|---|---|---|---|---|---|---|---|
| 1 | send.sgit.ai v0.1.0 to v0.1.4, api.send.sgit.ai v0.1.0 to v0.1.1 | 9 | 403 | 1 | 1 | 1 | 2026-10-20 14:02:33 | 2026-10-20 22:25:36 |
| 2 | Vault web parity with sgit-ai 0.21, work after 13 Oct | 3 | 20 | 2 | 3 | 2 | 2026-11-25 01:34:49 | 2026-11-25 01:46:33 |
| 3 | Big vault open / bulk tree load | 3 | 16 | 1 | 1 | 1 | 2026-10-23 16:39:56 | 2026-10-24 00:20:41 |
| 4 | Append lanes v2, Phases 1 to 3 (dev.send.sgraph.ai) | 18 | 38 | 1 | 2 | 2 | 2026-11-25 01:28:26 | 2026-11-25 21:22:41 |
| 5 | App releases v0.34.1 to v0.34.6 (dev only) | 6 | 2 | CI | n/a | n/a | 2026-10-18 15:58:47 | 2026-11-25 21:24:26 |
| 6 | Librarian daily runs (added) | 20 | unknown | 11 | 11 | 1 | 2026-10-13 09:12:52 | 2026-10-23 09:11:15 |

Row 2 counts the verification session (row 4's session, which committed the review in 70587191) as committing; the independent reviewer is stated in a doc only.

## 1. send.sgit.ai and api.send.sgit.ai (20 Oct)

- One session built both sites: the same Claude-Session trailer value appears on all 9 agent commits in both repositories. The two repositories also share one `claude/wonderful-ride-*` branch name. It alternated between them (api 07e13c8 14:02:33, site 8924dc5 14:03:20, api 93b63af 14:29:06, site a7cc030 14:29:13). Nothing ran in parallel.
- Roles (SGit-AI__Website__Send/team/README.md): project-lead (Dinis Cruz) and build-agent ("a Claude session per task").
- Files: site 206 (diff 84836bd..063bef9, +16,267 lines), API 197 (70e513e..1c9056b, +20,195 lines). The site has 46 .html files and the API 29.
- Tags: site v0.1.0, v0.1.2, v0.1.3, v0.1.4 (no v0.1.1 tag found); API v0.1.0, v0.1.1.
- Failures fixed in the same session:
  - API 1c9056b: "/api/health is a 404 there and the health route is /api/info/health".
  - Site 442533c: "v0.1.1 landed with the gate red on one line".
- Reviews: none independent. BRIEF-CORRECTIONS.md records the agent's own corrections to the brief.

## 2. Vault web parity, after 13 Oct

- The parity work itself is dated 12 Oct (2a56cc71, 40b99cdd, 8ef4299f), before the window. After 13 Oct, the same session made three commits on 25 Nov:
  - da276b68: final review before dev.
  - eeccda00: independent review fixes.
  - 4c364daf: CI pinned to ubuntu-24.04.
- Stall: "The branch sat unmerged for a month while sgit-ai moved from 0.21.0 to 0.27.0" (team/comms/changelog/11/25/v0.33.69__changelog__final-review-before-dev.md).
- CI failure: "The first push of this branch to dev (da276b6) failed CI at the test gates ... so nothing was deployed" (same file).
- Reviews:
  - An independent review by "another Claude session, same day". It made no commits; the maker fixed and recorded its findings (same changelog).
  - A verification by the append-lanes session (team/roles/dev/reviews/11/25/v0.33.69__code-review__dev-agent-fixes-verification.md).
- Caught by reviewers:
  - "Diverged Push drops the published commits" (confirmed, critical).
  - "A merge could read an unloaded folder as deleted and push a tree without it" (confirmed, data loss).
  - The verifier, after the fixes: "One High remains: a merge can still delete folders that stayed unloaded without being reported as failed (reproduced)".
- Hand-over: the 11/25 debrief says Concern A "is still open on that agent's side".
- Parallel: the maker's commits interleave on dev with the append-lanes session's commits between 01:28 and 01:46 on 25 Nov.

## 3. Big vault open (23 to 24 Oct)

- One session made 32ed1ccf, 04173c1f and e76c0180 ("review pass on bulk loading", its own review).
- Debrief result: "204 requests, 24 s", down from 7,843 requests (team/humans/dinis_cruz/debriefs/10/23/v0.33.69__debrief__big-vault-open-bulk-tree-load.md).
- Later reviews caught:
  - The cold-Lambda boto3 race: "Server batch_read fanned out to 16 threads with the S3 client still unbuilt". This was the maker's own second pass, a month later.
  - Independent review finding 8: "A concurrent loadAllSubTrees could return a walk over the tree a pull had replaced".
- Not merged to dev until 25 Nov.

## 4. Append lanes v2, Phases 1 to 3 (25 Nov)

- One committing session made 13 non-merge commits and 5 merges from 01:28 to 21:22 UTC.
- The roles are written as separate documents: architect review, AppSec review (AS-1 to AS-16), dev plan, try-it briefs and debrief. That is 20,020 words across 9 documents (wc -w).
- The AppSec review ran "in the review session" and was "re-checked by the planning session", so at least one other session was involved. It made no commits.
- Lane users' feedback came in from outside: c615d0a4 "lane users' feedback", 54138d52 "agents' field notes".
- Caught by reviewers:
  - AS-2 (High) "Blob budget is checked when the URL is issued; outstanding URLs are unbounded". Shipped as a lane budget that counts outstanding upload URLs.
  - AS-4 "configure has no schema". Shipped as "configure refuses unknown fields with 400".
  - CI: "CI caught a production risk the local suite could not".
- Failure: Phase 3's CI run 769 failed before deploying. It was fixed by b206c4d5 ("CI run 770 is green and deployed").
- Live check: 19/19 (team/humans/dinis_cruz/debriefs/11/25/v0.33.69__debrief__append-lanes-v2-phases-1-3.md).
- Hand-overs: 2 try-it briefs to lane users and the debrief to Dinis. The debrief's "Not done" table passes items to DevOps, the vault web team, the sgit team and Villager.

## 5. App releases

- Version tags, from the version file and git tags:
  - v0.34.1 (da293d4f, 18 Oct)
  - v0.34.2 (53a0d77b)
  - v0.34.3 (8b396f6a)
  - v0.34.4 (e878d4e1)
  - v0.34.5 (63834965)
  - v0.34.6 (522192cd, 25 Nov 21:24)
- All are GitHub Actions bumps on dev. v0.34.0 (063a3d67, 12 Oct) is on main, which has not moved since.
- Production does not have the append-lanes work: "Production (send.sgraph.ai) has none of this yet" (11/25 debrief).

## 6. Librarian daily runs (added)

- 20 commits by 11 sessions, one a day from 13 to 23 Oct, on claude/_librarian__daily_review.
- Seven runs re-processed the same 26 Aug to 7 Sep briefs, each numbering from doc 981: 3fe16ad9, 832fe3c6, 493b7843, 6f2edcc3, f253aae2, b16b29e0, 88bde20e.
- Six commits resolve merge conflicts in the reality index.
- Three runs were quiet holds.
- This is repeated work across scheduled sessions, not parallel work.

## Other activity seen, not counted as a deliverable

- claude/vault-key-readonly-review-*: one merge commit (7377ed5d, 28 Oct), no other content.
- claude/sg-api-vault-map-*: three commits on 27 Nov with `Agent: cl-6.conductor@SGSend.dinis`. This is a map and plan that is not merged to dev.

## Method and limits

- Clones were deepened with `git fetch --shallow-since=2026-10-01` for all branches. Further deepening of the librarian branch failed ("error in object: unshallow"). So commits on the shallow boundary (for example 2a56cc71 and the librarian runs) show every file in the tree, and their file counts are not usable. Those counts are "unknown" or left out.
- Commits are counted with `git log` per commit list. Merges are included where they belong to the deliverable's branch. GitHub Actions version bumps are counted only in row 5.
- Files are distinct paths from `git show --name-only` over the deliverable's non-merge commits. For the website repositories they come from `git diff --stat` between the initial commit and dev.
- Sessions are distinct `Claude-Session:` trailer values, counted only and never printed. "Sessions incl. doc-stated" adds sessions that a committed doc says took part but that made no commits.
- Peak parallel is the largest number of sessions with interleaved commits in the same window.
- Roles come from the docs' role headers, not from separate agents. In row 4, one session wrote the architect, dev and comms documents.
- Unknown: sub-agents, compactions, tokens and cost. No committed doc states them.
- The `account` field says "unknown": the repositories do not show which account ran these sessions. The rows were compiled by cl-1.send.conductor (account A) on 10 Dec 2026. The only `Agent:` trailer seen since 13 Oct is on the unmerged 27 Nov map branch.
- No API calls, issues or pushes were made. The only network calls were git fetch.
