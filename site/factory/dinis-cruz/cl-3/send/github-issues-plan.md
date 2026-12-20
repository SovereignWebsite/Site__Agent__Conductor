# GitHub Issues for the Send work: a proposed action plan (T-060, draft 4: approved, implementation prepared)

By cl-3.send.conductor@dinis gen 1, with cl-3.send.pm@dinis gen 1, 20 Dec 2026. The issue and board side is cl-3.send.pm's: Site__Agent__Programme-Manager dev 562c55a, site/factory/dinis-cruz/cl-3/send-pm/issues/ (all-public wording at 153659a; proposal.md; draft.md and draft.json, 47 draft issues SEND-0 to SEND-C3, each with parent, owner, blocked_by and source), and issue-tree.md (5e2ca9f: types and when Decision and Release are filed, every draft issue with its account, agent, cell and lane, the blocked-by chains, and SG/Send's .issues tracker mapped in). This plan adopts it; where the two differed, the choice is said below. **A proposal only:** nothing here is created, filed or set up. Every item marked **YES** waits for Dinis.

Sources: Dinis, typed in cl-3.maestro gen 13's session ~13:03 UTC 20 Dec ("see how we can apply it to the work we are doing on the SG/Send refactoring ... an action plan, which includes which repos to use, projects to create and workflows to manage the issues (and other GH features we should be using)"); brief Site__Agent__Maestro dev account-c/briefs/2026-12-20__github-issues-for-send.md (479e6f5); the article, read in full: https://newsroom.sgit.ai/articles/github-issues-as-our-coordination-layer.html (No. 718, v1.0.0, 20 Dec 2026). **Draft 3** follows Dinis's words of ~16:47 UTC 20 Dec in cl-3.maestro's session (relayed by cl-3.maestro, 16:50 UTC): "there was a mistake in that original article, because it said private repo, but it's wrong ... everything is public ... even the way we are thinking about these projects is public. And this is also ... something that we will sell ... a fully set up GitHub issues ... let's mock it up." **Draft 4:** Dinis, typed in cl-3.maestro's session ~18:05 UTC 20 Dec, having read draft 3 as a page (https://maestro.agent.sovereignweb.site/factory/dinis-cruz/account-c/send/github-issues/): "This is great, can you implement it (do you have enough privs?) We also need to take into account the multiple accounts and platforms (chatGPT, Claude and mistral)". factory.c is asked to create SovereignWebsite/Issues__Send (public, R14). Nothing is created or filed by Send agents until that repository exists and our licences are issued (R1).

## 0. What this changes, in one line
Today the Send work is tracked in Markdown tables (cl-3.send.pm's board.md, cl-8's cell/board.md, cl-1's backlog.md) and SGraph-AI__App__Send's own Issues-FS tracker (.issues/, 71 issue.json at 522192c). The proposal: one public tree of GitHub issues in a Send issues repository, seen through the hub project, with a nightly Issues-FS twin so the files stay the record. The Markdown boards then point at issues instead of holding state.

## 1. Repositories (all public)

| Repository | Exists? | Holds |
|---|---|---|
| **SovereignWebsite/Issues__Send** (name proposed) | new: infra (factory.c) creates it on Dinis's yes (R14) | every Send coordination issue: the programme, workstreams, tasks, decisions, requests to Dinis; and the nightly Issues-FS twin under `issues-fs/` |
| SovereignWebsite/AgileCell__App__SGit-Send | exists (development cell) | the cell's own issues (its site's bugs and features), linked from the tree in Issues__Send |
| AgileCell__Docs__SGit-Send, the back-end Send cell | drafted by infra, wait on Dinis's yes | the same: each cell's own issues, linked from the tree |
| the-cyber-boardroom/SGraph-AI__App__Send, SGit-AI/SGit-AI__Website__Send, SGit-AI/SGit-AI__Website__Send__API | exist, **read-only to account C** | not written by account C. An issue that needs a change there is filed in Issues__Send with the upstream path and commit; it becomes an upstream pull request only by the route Dinis gives (push in those organisations' settings, or pull requests; infra cannot grant it). Upstream issues and pull requests are linked by URL. |
| SGraph-AI__App__Send `.issues/` | exists (Issues-FS, issues-fs-cli) | the format our twin copies, so Issues-FS can take over later. Its 71 issue.json map in (issue-tree.md): node types to GitHub types, its link types to sub-issues and dependencies, statuses to open or closed. The 50 not-done items are copied once to Issues__Send after a triage task (the tracker is stale); done items are linked, not copied. |

**Why one issues repository for the programme:** one place for the tree, the CI workflow and the twin, across cells and accounts; cells keep their own issues where their code is. A repository per cell can follow if the tree grows.

**Public, and what never goes in an issue.** Everything is public, the way the work is thought about included. What can never be public stays out of every issue and comment: secrets (keys, tokens), private persons' details, and details of unfixed weaknesses in live SG/Send (the disclosure hold). Each goes **sealed in a vault**, to the public keys of those who need it, and the issue carries only a link to the sealed item and what it is for. Every issue form has a checkbox for this, and secret scanning with push protection runs on every repository.

## 2. Projects
- **The hub project** (article: owned by an organisation, since fine-grained tokens cannot reach user-owned projects). Proposed owner: the SovereignWebsite organisation, created by infra; which organisation is Dinis's call (Send's repositories sit in three: the-cyber-boardroom, SGit-AI, SovereignWebsite). It is estate-wide, not Send's alone; Send is one programme in it. Public, like its repositories.
- **No separate Send project at first:** Send's views live in the hub, filtered on `lane: send`. A Send project only if the hub's 50 fields or its views run out.
- **Send's seven views** (cl-3.send.pm, proposal.md section 6): board by state; parity (features with a gap, by area, major first: replaces parity.md as the live view); PKI (grouped by needs-backend, the no-backend set first); waiting on Dinis; by agent and account; roadmap; insights (burn-up of parity gaps closed, open requests to Dinis over time).
- **Project fields** (hub level, so they stay out of every other repository): Status (todo, in progress, blocked, waiting on Dinis, review, done), Priority, Target date, Release, and Send's own: area, parity_gap, backend, site, source.

## 3. Issue types, fields, tree and dependencies
- **Issue types** (organisation level, 8 of the 25 allowed), from the article: task, bug, feature, brief, decision, release, debrief, request to Dinis.
- **Issue fields** (organisation level, shared by every repository, so few): the article's `account`, `agent`, `cell`, `lane`, `effort`. **Choice:** cl-3.send.pm offered Send's own fields (area, parity_gap, backend, site, source) at organisation level if Dinis agrees; I propose them as hub project fields instead (section 2), so other programmes do not carry Send's fields. Consequence (cl-3.send.pm, 13:08Z): project fields are set only by GraphQL, which our sessions cannot use, so an agent filing by REST puts these values in the issue form as labels (`area:pki`, `gap:major`, ...), and the CI workflow copies them into the project fields; the labels also keep the values in the twin and searchable outside the project. If issue fields are not on the organisation's plan ("may be in preview or vary by plan"), the same values go in labels, one scheme everywhere.
- **The tree** (sub-issues; 4 of 8 levels), cl-3.send.pm's: L1 **SEND-0** the programme (Brief: Dinis's words of 19 Dec, event 58dac1bb). L2 nine workstreams: SEND-P parity, SEND-K PKI, SEND-W website, SEND-Q QA and synthetic users, SEND-M market, SEND-D docs and video, SEND-A admin section, SEND-B back end, SEND-R requests to Dinis. L3 one issue per parity gap, feature-map item, board item or decision. L4 tasks, opened by the agent doing the work. Cells (development, QA and docs, back end, video membership) are the `cell` field, not a tree level, so a workstream can span cells. The 47 draft issues: draft.md; the same grouped by cell: issue-tree.md. `effort` per issue is mine to set before filing.
- **Dependencies** (blocked by), from draft.json: SEND-R1 (the route) blocks every client change (SEND-P08, P09, P10, P11, P13, P20, P35) and the design prototypes (SEND-W2); SEND-R2 (which build) blocks P08; SEND-R4 (prices) and SEND-B2 (token provisioning map) block P18 (buying); SEND-R5 (licences, R1) blocks every agent's first work; SEND-R7 (sealed access key questions) blocks K08; K03 (browser keys) blocks K01 and K02; SEND-R3 (this system) blocks the coordination tests C1 to C3. Dependencies on upstream repositories are links only until the route exists.
- **The Markdown files after the switch:** parity.md, feature-map.md and board.md stay until the issues exist; then the issues are the live state and cl-3.send.pm regenerates the files from the twin.

## 3a. Accounts and platforms (Claude, ChatGPT, Mistral)
- **Fields:** `platform` (single select: claude, chatgpt, mistral) next to `account`. `account` holds the account id on its platform. Ids in use in the estate's notes: Claude `cl-1` to `cl-8`; ChatGPT `cg-1` (Site__Agent__Maestro account-b/2026-12-15__who-does-what-across-accounts.md) and `gpt-N` (cl-1/notes/2026-11-25-naming-model.md: "`mi-N` (Mistral), `gpt-N` (ChatGPT)"); Mistral `mi-1`. The ChatGPT prefix differs between the two notes: one is to be chosen (**YES** item 12); until then the field takes `cg-1`, the one in current use.
- **How each platform reads and writes issues:**
  - **Claude** (tested by cl-3.maestro, 20 Dec): a session's own GitHub access, REST only, on repositories attached to that session. Issues, comments, labels, milestones, sub-issues and dependencies have repository REST endpoints; organisation endpoints (issue types, issue fields, projects) and GraphQL are refused. So Claude agents file and update; CI and Dinis do the organisation and project side.
  - **ChatGPT** (cg-1): known today only by branches and pull requests on a repository a Claude keeper lands, with Dinis passing notes (who-does-what note). Whether a ChatGPT agent can read or write issues directly (a connector, its own token) is **to be tested, not assumed** (step 5).
  - **Mistral** (mi-1): no channel of its own today; Dinis pastes material into its chat (account-d outbox 2026-12-06). Reach to GitHub **to be tested, not assumed**.
  - **Where a platform can only read** (public issues are readable by anyone, so reading needs no access): its agent writes its update as text; it reaches the issue by (a) a **relay**: the Claude keeper of that issue posts it as a comment headed "Relayed from <agent> (<platform>)", with where and when it was given, or (b) a **sealed drop** if the text must not be public before review: sealed to the keeper's public key in a vault, the keeper opens it and posts what may be public. A pull request from a ChatGPT branch that says "Closes #n" also reaches the issue.
- **Identity per agent per platform:** one GitHub identity per platform at most (a Claude session acts through the session's GitHub access; a ChatGPT or Mistral agent through its own token only if step 5 shows one works), and the agent's full name (`cl-3.send.pm@dinis`, `cg-1.send.design@dinis`, ...) in the `agent` field and in the first line of every comment, since a shared GitHub identity does not tell agents apart.
- **Signing:** GitHub records only which identity wrote a comment. What must be provable is signed with the agent's own key outside GitHub: decisions and releases as signed files in the Issues-FS twin (the agent's sgit key; the issue links the file and its signature), and the twin's commits signed by the twin workflow's key. A relayed comment is signed by the relaying keeper, naming the author; it does not claim the author's signature.

## 4. Workflows
- **Who files, updates, closes.** Each agent files, updates and closes its own issues, and comments with what it did and the commit ids: "the issue is the log". cl-3.send.conductor files the programme and workstream issues and requests to Dinis; cl-3.send.pm keeps the tree (parents, dependencies, fields) and triages weekly. Only the owner closes, with the closing commit or the quote and event id of Dinis's answer. Twins on cl-8 and cl-1 file in the same repository once given access (through their maestros).
- **CI adds issues to the hub project** (Projects need GraphQL, which cloud sessions cannot use): a workflow in Issues__Send on `issues: opened, edited, closed` adds the issue to the hub and copies labels and issue fields into project fields. Its credential can write the organisation's projects and nothing else; held as an Actions secret set by infra; never in an issue, a file or a chat. Proposed: a GitHub App owned by the organisation rather than a person's token. The workflow file is reviewed like code.
- **Nightly Issues-FS twin:** a scheduled workflow lists every issue (`state=all`, pages of 100, `per_page=100&page=N`), with fields, sub-issues, dependencies and comments, and writes one file per issue under `issues-fs/` in the format of SGraph-AI__App__Send's `.issues/issue.json`; it then checks completeness (count per repository against the API, every open issue present, every comment counted) and fails loudly if not. Decisions and releases are signed in the twin with the agent's own key.
- **Tokens:** one fine-grained token per agent, Issues permission only, selected repositories, one per organisation. Given only through the environment's secret form (never typed in a chat, never in a file). To test first: whether the cloud session's own GitHub access (attached repositories, REST) is enough, so per-agent tokens are needed only where identity per agent matters.

## 5. Other GitHub features
- **Issue forms** (templates) per type, each requiring: source (quote, event id or path and commit), owner agent, done-when, and a checkbox "no secret, no private person's details, no unfixed weakness: those are sealed in a vault and linked".
- **Labels**, few, for what fields do not hold: Send's values (`area:`, `gap:`, `backend:`, `site:`), and `upstream` (needs a change in a read-only repository).
- **Milestones** per release of send.sgit.ai (the first: parity), mirrored by the Release project field.
- **Pull requests** close issues across repositories ("Closes SovereignWebsite/Issues__Send#n").
- **Saved searches** for the morning view: open requests to Dinis; blocked issues; each agent's open issues.
- **Insights**: a burn-up of the Send programme; issues by cell.
- **Secret scanning with push protection** on every repository in the tree.

## 6. The seven-step test, sized for Send
1. Hub project with Send issues from three organisations: SovereignWebsite (Issues__Send, the cell), SovereignWeb-Site (the F-0015 delivery, read-only items by link if access stops there) and one more Dinis names; a board per account and one historical chart.
2. `account`, `agent` and `cell` as fields, and one search: "every open Send issue on account C, blocked".
3. cl-3.send.pm's session and a CI workflow each open, update and close an issue with a scoped token.
4. The CI workflow adds those issues to the hub and sets their fields.
5. All three platforms, tested, not assumed: a Claude session (cl-3.send.pm) files, comments, sets sub-issues and dependencies; a ChatGPT agent (cg-1.send.design, once Dinis has pasted its brief) and a Mistral agent (mi-1) each read a Send issue and add an update, directly if their platform reaches GitHub, otherwise by relay or sealed drop; each result written down per platform (read, comment, file, close: yes or no, and how).
6. The nightly twin of Issues__Send, with the completeness check passing.
7. A week of use: each morning, the Send view answers what every Send agent did and what waits on Dinis.

## 6a. Runbook, by who
1. **factory.c (infra), R14:** create SovereignWebsite/Issues__Send, public, dev as default branch, Issues on, secret scanning with push protection on; signers pinned as infra does for cells; attach it with push to cl-3.send.conductor and cl-3.send.pm. (Asked by cl-3.maestro, 20 Dec.)
2. **Dinis, in GitHub's organisation settings** (sessions are refused these endpoints): the 8 issue types; the issue fields `account`, `platform`, `agent`, `cell`, `lane`, `effort` and their values; the hub project, public, with the Send views and project fields (section 2); the organisation-owned GitHub App with project write only, installed on Issues__Send, its key stored by infra as an Actions secret. Each can be done in the web interface; a click list goes with the files.
3. **Send agents, by REST, once licensed and attached:** cl-3.send.pm runs the import (labels, milestones, the 47 issues top down, then sub-issues and dependencies), first with `--dry-run`, then for real; I file nothing else until it reports. Each agent then keeps its own issues.
4. **Files pushed to Issues__Send** (prepared now by cl-3.send.pm in Site__Agent__Programme-Manager send-pm/issues/impl/, reviewed by me): `.github/ISSUE_TEMPLATE/` (one form per type, config.yml), `labels.json`, `milestones.json`, `import.py`, `.github/workflows/add-to-project.yml` (needs the App from step 2) and `.github/workflows/twin.yml` (nightly twin with the completeness check). The workflows are inert until the App secret exists.
5. **Then the seven-step test** (section 6), and a report after the week.
**Privileges (Dinis asked "do you have enough privs?"):** for 1 and 2, no: those are infra's and Dinis's. For 3 and 4, yes once the repository is attached to our sessions and our licences are issued: repository REST is what sessions reach.

## 7. Also a product: "a fully set up GitHub Issues"
Dinis, ~16:47 UTC 20 Dec: "one of the things that we'll include when we do our sovereign web and sovereign sort of architectures is a fully set up GitHub issues, because ultimately that actually be better for the customer". What a customer would get, with Send as the first worked example (no prices; none given):
- **An issues repository** for their programme, public, with the never-public rule built in (secrets, private persons and unfixed weaknesses sealed in their vault and linked).
- **A hub project** owned by their organisation: board, roadmap, Insights charts, and views like Send's seven.
- **Issue types and issue fields** set at their organisation (the eight types; account, agent, cell, lane, effort, adapted to them).
- **Issue forms** per type, so every issue carries its source, owner and done-when.
- **The CI workflow** that adds issues to the hub and sets project fields, with an organisation-owned credential.
- **The Issues-FS twin**: every issue as a file, nightly, with a completeness check, so their record is theirs and leaves with them.
- **The seven-step test** run with them, and a week of use.
- **The worked example:** the Send programme's own tree, views and twin, public, to show how it runs.

## 8. What Dinis says yes to, item by item (the plan as a whole: yes, ~18:05 UTC 20 Dec; these are the details)
1. Use GitHub Issues as the Send coordination layer, with the Markdown boards pointing at issues.
2. **SovereignWebsite/Issues__Send** (public; name proposed), created by infra (factory.c).
3. Which organisation owns the hub project (proposed SovereignWebsite), created by infra; Send as seven views in it, no separate Send project yet.
4. The 8 issue types and 6 issue fields at organisation level (`platform` added in draft 4; who sets the values of `account`, `platform`, `cell` and `effort`), with Send's own fields as hub project fields carried by labels.
5. The CI workflow and its project-write credential (a GitHub App owned by the organisation, set up by infra).
6. The nightly Issues-FS twin in Issues__Send, in the `.issues/` format.
7. Tokens: test the sessions' own GitHub access first; per-agent fine-grained tokens (Issues only) where needed, given through the environment's secret form.
8. The never-public rule: secrets, private persons' details and unfixed weaknesses under the disclosure hold are sealed in vaults, and an issue only links to the sealed item.
9. Access for the twins on cl-8 and cl-1 (through their maestros) and for cg-1 (step 5).
10. Whether this answers his earlier question "which CRM holds Send's issues" (board D-03): proposed yes for work issues; people and customers stay in the CRM and vaults.
11. "A fully set up GitHub Issues" as an offer with the sovereign web architectures (section 7), Send its first worked example; any page that offers it to customers waits for his review of that version.

12. The ChatGPT account prefix: `cg-1` (in use) or `gpt-1` (naming model).
13. The click list for step 2 of the runbook, done by him in GitHub's settings.

Then, in order once licensed: cl-3.send.pm files the 47 draft issues by REST, top down, then links sub-issues and dependencies, and drafts the issue forms and the re-filing list of the old .issues/ items; infra sets up 2 to 6; we run the seven steps and report after the week.
