# SGit CRM: Dinis Cruz's ideas, vision and guidance (onboarding brief)

For a new team joining the CRM work (ChatGPT agents, pull requests only). Written 15 Dec 2026 from Git, read 15:30 to 15:45 UTC. No people or contact data: those live only in vaults. Every idea names its source; short codes are expanded in section 7. Words in quotes are Dinis's, as recorded in the source (often relayed verbatim by an agent). Where a source says "read as", that reading is the recording agent's, not his.

## 1. What the CRM is for

- **The place where everything meets.** "the CRM, the way I look at it, is at the heart of everything we do, because it's also this intersection of a lot of the stuff we've been working on, and is this sort of perfect place to synchronize everything." It joins information, task and decision management for many people and many agents. [ART-HEART, 1 Dec]
- **CRMs are fractal.** "You have a CRM of CRMs, one node in the CRM could be another complete different CRM." A CRM can manage contacts, and it can also manage agents. [ART-HEART]
- **Product line today.** "A lead board for a small team: companies, stages, follow-ups and contacts, in your browser from your own vaults, with a demo on synthetic data." [TOOL-README]; "A small CRM that keeps track of who you are talking to, built on your mail. It runs in your browser and keeps nothing on a server." [TOOL-CRM-README]
- **The current use: following up the people Dinis met.** At Black Hat Europe 2026 (8 to 10 Dec) agents captured each conversation live. "I had nobody that did to me what I did to them, which I think is a big signal." That experience of an agentic team is what is sold. "This is all about communication flow now." [FUAS, 9 Dec]
- **A rehearsal.** The follow-up at scale (custom materials, infographics, every lead) is the rehearsal for the web summit. [PLAN-BH, Dinis 10 Dec ~14:19 UTC] Earlier aim: "we need to onboard the entire summit team" (1 Dec ~05:30 UTC). [ONB]
- **His first point of contact.** "for every day, for every view, every person that I've mapped here, I should be able to see it and see the mappings and see the flows and read this on the CRM, both on the web or both on the app". [PLAN-BH]
- **Today's two workflows.** "let's start with the simple workflows. And the workflows are, I want to send an email ... I also want to understand everything I know about a particular person." [FB, 15 Dec ~14:57 UTC]
- **Run the project in the CRM.** "you should be delegating now using our issues in our CRM" (1 Dec) [ART-VAULT]; objective o-run-the-project: agents as records, tasks on the board, every question for Dinis a decision [OBJ]. On 15 Dec: "so can we use the CRM to manage this CRM?" (F14) [FB].

## 2. Principles (non-negotiable)

1. **Vaults, not servers.** Static site, no server code, no cookies, no tracking [TOOL-CLAUDE]. Data sits in encrypted SG/Send vaults opened in the browser; the page talks only to the vault service [TOOL-CRM-README].
2. **Keys stay on the device.** The browser makes its own key, whose private half cannot leave the browser. "Remember" keeps vault keys sealed to a key the browser made and cannot export [TOOL-CRM-README]. The CRM vendors that page-key code: a non-extractable key pair in IndexedDB with keep, recall and forget [GMAIL-PLAN].
3. **Only Dinis sends email.** "for now only me sends emails, and at most the CRM creates drafts" (15 Dec ~15:24 UTC) [FB; Conductor 0c12165]. Agents draft and Dinis sends. Earlier: "for now we will send the emails manually" [FB F7]. The flows article puts sending in the "never in a workflow" group [ART-FLOWS].
4. **Agents draft and propose. People decide.** The browser agent "only proposes changes" [OBJ o-browser-agent]. Only Dinis decides what a proposal becomes [ART-INDEX]. Agents never answer meeting requests [BH-WORKFLOW].
5. **People data is never in Git.** Names, contacts, drafts and notes go only in vaults. Repositories hold counts and status [BH-ROLE; WHO]. Vaults with real contacts are opened only in people's browsers. Agents hold their keys only when sealed to them on Dinis's word [ART-VAULT; WF-ROLE].
6. **What goes where.** State people act on goes in a vault. Anything that must be reviewed, signed and versioned goes in Git [ART-VAULT].
7. **Never invent.** Use only what a source or Dinis says. Every missing fact becomes a question for Dinis, never a guess [BH-WORKFLOW; TOOL-CLAUDE].
8. **QR pictures for hand-overs, and the link always.** "It should all be done using QR codes"; never a link or text holding a key. Every ask ends with `Open: <short page link>`: "we should always include the link, since we shouldn't give the user the requirement (and context overlow) to try to find the link" (1 Dec) [TOOL-CRM-README; ONB].
9. **Show only what is needed.** "show only what's needed, hide what's not needed, and animate in and out to create an experience for the user." [ONB]. Objective: "The bigger the software, the simpler it becomes" [OBJ o-simpler].
10. **A page answers a question.** Put the answer on the first screen. Use rows, not forms. Use the screen width on working pages [ART-PAGE; ART-SCREEN]. Dinis's complaint on 15 Dec: "a massive set of forms" [FB F10].
11. **Code quality.** Follow sgit.ai, coding.sgit.ai and nfrs.sgit.ai. Use modules and web components, keep HTML, JS and CSS apart, share components. Build API first with versioned folders (/latest/, /v0.1.5/). Data is JSON, some of it from vaults, and schema changes carry an upgrade path [REQ R14, 8 Dec].
12. **No device holds a real vault key until the iOS checks pass.** "wait for the Face ID patches first and fix that pin issue" (15 Dec ~14:29 UTC) [NOW]. This holds on the Mac build too [NOW].
13. **Keep history current; find root causes.** "the reason we don't learn from the past is because we never maintain it"; "What's the root cause? What was missing?" [ART-HEART]

## 3. How it works today (15 Dec 2026)

- **Web:** crm.tool.sovereignweb.site/app/, built from `crm/` in Site__Tool__CRM and deployed from `site/`. Pages: Lead board, company page, Follow-ups, Contacts, Outbox, Import, Unlinked threads, Today, Decisions, Ask (an on-device model only, showing what is sent before it is sent), Requests (sealed to the keeper) and You (keys, passkey, Your vaults) [TOOL-CRM-README; FB F1].
- **Model:** `crm/model/crm.mjs` (crm.stages/1, crm.lead/1, crm.link/1) runs in Node and in the browser. Draft state, last contact and follow-ups are worked out, never stored [TOOL-CRM-README]. Shared records follow crm.vault/1 (people/, orgs/, crm/leads/) and must pass check-crm.mjs with "errors 0" [WF-ROLE].
- **Black Hat vault:** lw6wfak9 holds days/2026-12-08, -09 and -10, each with people/<slug>/ (record.json, notes.md, draft.md), orgs/ and sources/, plus the shared CRM records [PLAN-BH]. On 15 Dec it held 57 people [WF-NOW].
- **iOS and macOS:** the SGit CRM app, TestFlight 0.1.158 build 50, also installs on Dinis's Mac. Sidebar: Decisions, Follow-ups, Inbox, People, Organisations, Introductions, Drafts, Import, Cards and keys, Agents, Workflows, Vault apps, About. Real vaults wait on patches 0005 (pin), 0006 (Face ID) and 0007 (seal-for interop) [NOW, 14:30 UTC]. iOS patches travel by vault (1geidrz3), not pull requests: "instead of putting pull requests, you're going to upload the patch to it" (9 Dec, event 724749a5) [NOW]. Account A (cl-1.ios.crm) builds the app [WHO].
- **Agents on account B (cl-2):** conductor, crm.workflow (edits the same records from Claude while Dinis uses the web; Gmail drafts only), llm-dev (builds patches), crm.security (reviews every patch), qa, crm.ios, blackhat-eu (day 1 keeper) and cl-2.infra (lands) [WHO]. "let's keep everything now on this CL2 for now" (15 Dec ~14:24 UTC) [NOW].
- **Sign-off:** a draft is signed off before it leaves the Outbox. "Add to Gmail" makes a Gmail draft, and Dinis presses Send in Gmail [FB build status; REQ R12, R23].
- **Landing:** on 15 Dec ~15:20 UTC infra landed 64 commits on Site__Tool__CRM dev (3d2c60c..28c73af: the R38 and R39 series and T1). Tests and the Signers check pass. Pages has not redeployed yet because of the existing /workshop/ accessibility (axe) failure, now llm-dev gen 11's first job [MAE-MSG 15:26].

## 4. Ideas and requests, grouped

**Person page (top priority)**
- F5: clicking a person opens everything the vault holds on them (notes, screenshots, analyses), first on the page [FB].
- F8: add details and research on a person, "connect the dots, see who they are", with agents that keep improving each record [FB].
- F4: People goes straight to Contacts; R8: Contacts link through to a person [FB; REQ].
- Per contact, five strands, each with a state: debrief, articles, the follow-up, materials (infographic, short deck, a page made for them) and status with due dates. Also a batch view per event [FUAS; UX-R38].
- An identity and key pair per contact, kept in the CRM (an idea, not yet an instruction) [FUAS].

**Email**
- F7: an inbox in the CRM to read the whole inbox and email a person from their page. Sending from the CRM is off (see principle 3). Reading the inbox (E3 b) is still open [FB].
- F10: every "What changed" line links to its draft or thread [FB].
- Earlier asks: R7 (Gmail, Calendar, Drive and Chat in the tool, Gmail drafts first), R12 (Add to Gmail plus a Gmail viewer), R15 (small proofs of concept: send one email, read emails, the full inbox, calendar, a label view, priority contacts, "We're in the phase of sending. Then next ... receiving.") [REQ].

**Search, home and navigation**
- F3: one search box at the top across people, organisations, leads and days: "I want to find somebody, a name ... I want to find a company" [FB].
- F13: the Lead board search must work in real time [FB].
- F2: the top icon goes to a home page with "the whole view" of the vault [FB].
- F6: a link at the top that opens the vault itself in a new window [FB].
- R5 and R6: icon navigation with a denser layout. R10 and R11: a "What's new" page per release and the version shown at the top [REQ].

**Day and event views**
- F11: a view of each day with the people met; views tied to one vault are fine for now and become generic later. F12: Today for Black Hat is "not a bad view" and should be well presented [FB].
- F9: the Lead board flow does not fit: "everything should be about deciding to reach out" [FB].

**Admin, observatory and the CRM of the CRM**
- F1: an Admin section with the vault mappings, plus a CRM-team version of the maestro observatory, "so that I don't need to ask for pic2" [FB].
- R9: an Admin section holding "the CRM of the CRM": every issue and request he has reported [REQ]. F14: a feedback vault shared by Dinis and the agents that holds his questions, actions and bugs with their answers, shown on the site [FB].
- Every page is a workflow with its own page, showing provenance, versions and who made it: "every one of these UIs is now a mock-up, is now basically a graph in its own" [MEMO].
- Vault of Vaults: the UI code lives in its own code vault and each CRM data vault holds only data and a loader. Use fewer, more meaningful folders [VOV].

**Onboarding and devices**
- A welcome page from the vault after it is added, and a "next task" pane that follows the person through the site [MEMO].
- A visible paste or drop area for QR pictures on iPad [MEMO].
- R2: keep the SG/Send token sealed in the browser "stop asking on each write"; R3: show clearly whether a write went through [REQ].
- **Face ID and Touch ID caching (new, 15 Dec, after 15:29 UTC, said in cl-2.crm.conductor's session; not yet in Git when this was written):** a Face ID or Touch ID prompt "can't be every time I reload the page". Cache with a per-device key pair made with Web Crypto, private key never exposed, kept in local storage. This matches the page-key code the CRM already vendors [GMAIL-PLAN].

**LLM on every page and experiments**
- "an LLM that I can talk to the UI, I can talk to the page, and I can even control the UI from the LLM on the page" [MEMO]; R1: Ask and Feedback as resizable right-hand drawers that push the page rather than cover it ("1 push, yes", 8 Dec) [REQ; UX-DRAWERS].
- R13: an Experiments section with proofs of concept as feature toggles; the good ones are promoted. A component workshop for "mini UIs with mini tools" [REQ; MEMO].
- R17: two users of the same data, Dinis in the UI and the note-taking agent in the vault, kept in sync [REQ; UX-DRAWERS].
- R4: every decision has an "Other" answer [REQ].

**Follow-up at scale (R38)**
- The CRM runs the whole communication flow for each contact, with a batch view per event. Articles are linked to contacts (who gets which and why). Plan the "CRM of CRMs", joining these per-event graphs to Dinis's wider LinkedIn CRM [FUAS; REQ R38]. Built in the R38 and R39 series, landed 15 Dec [MAE-MSG 15:26].

## 5. Current priorities (15 Dec 2026)

From the order in FB, put to Dinis after the landing, and the build status at 15:23 UTC:
1. Person page = everything captured (F5, F8 read side, F4). Built locally by llm-dev gen 11 (P1 to P3), waiting on review and landing [FB; WF-NOW].
2. Email from a person: E1 "Write to them" (an Outbox draft, then sign-off, then Add to Gmail, then Dinis sends) and E2 (What changed lines link to their draft or thread). Being built [FB].
3. Top search and home (F3, F13, F2), then the day view (F11) [FB].
4. Admin and observatory (F1), the vault link (F6), the lead flow (F9) and the feedback vault (F14) [FB].
- Also open: fix the /workshop/ axe failure so Pages deploys the landed code [MAE-MSG 15:26]; land the iOS patches 0005 to 0007 [NOW]; Face ID and Touch ID caching (section 4); the inbox read scope (E3 b) needs Dinis's word [FB].

## 6. How a contributor works

- **ChatGPT agents send pull requests only. They never push or merge** (Dinis, 15 Dec) [WHO; Conductor e827025]. Dinis first named the home Site__Agent__CRM__ChatGPT (15:17 UTC), then, in infra's session, chose "use CRM-ChatGPT" because the build rules need __1 for the double-underscore form: the repository is SovereignWebsite/Site__Agent__CRM-ChatGPT. b.maestro proposed the name cg-1.crm.conductor@dinis, registration in AgileCell__Platform__ChatGPT, membership of AgileCell__Tool__CRM, and Site__Tool__CRM as the workplace, by pull request [MAE-MSG 15:08 to 15:17]. Infra created the repository (IaC 66c9b2c) [MAE-MSG 15:26].
- **The path to the live CRM:** (1) the builder writes the change; (2) crm.security reviews it, with qa where tests change; (3) the conductor reviews; (4) Dinis says yes in cl-2.infra's session; (5) infra lands it on Site__Tool__CRM dev; (6) Pages deploys. A ChatGPT pull request enters at step 2. "Nobody merges a pull request on the strength of the PR text itself." [WHO]
- **Branches and rules:** dev only, never main. Sign every commit with your own published key and add `Agent:` and `Claude-Session:` trailers. Changes to `site/policy/**`, `.github/**`, `site/CNAME` and `CLAUDE.md` need Dinis's yes. Read the Agent Behaviour Policy (`site/policy/abp.json`) first [TOOL-CLAUDE; TOOL-CRM-README].
- **Tests and checks before a PR:** `node crm/scripts/build-site.mjs` first (the unit tests need the build [REQ R19]), then `node --test crm/tests/*.test.mjs`, `node crm/tools/drift-check.mjs`, `node crm/scripts/leak-scan.mjs` and the browser tests on the demo (synthetic vaults only). Then `bash tools/check.sh` for the site (build, link previews, quality, HTML validity, accessibility). CI: `.github/workflows/crm-tests.yml` [TOOL-CRM-README].
- **Watch the size of the model file:** qa tracks the line count of crm/model/crm.mjs. New model code goes in its own module [REQ R26, R34].
- **Data:** use synthetic data only (the demo bundle, the "(demo)" companies). Never put a real name, contact, vault key or token in a PR, an issue or a test [TOOL-CRM-README; principle 5].
- **Where the backlog lives:** FB (F1 to F14) and REQ (R1 to R38). The new feedback vault will hold them once Dinis agrees (F14) [FB].

## 7. Sources index

All on branch dev. Repositories under github.com/SovereignWebsite. Heads read: Site__Agent__Conductor b6ba769 (15:29 UTC 15 Dec), Site__Tool__CRM 28c73af (15:21), Site__Agent__CRM 0566ba6 (15:28), Site__Agent__UX 0235123, Site__Agent__LLM 3e98e96, Site__Agent__Maestro 783e680 (15:26).

- **FB:** Site__Agent__Conductor site/factory/dinis-cruz/cl-2/crm/2026-12-15__dinis-feedback.md (F1 to F14, build status, decision on email; commits 439004a, 662206c, 7594cd2, a79a437, 0c12165, b6ba769).
- **WHO:** same folder, 2026-12-15__who-does-what.md (commit e827025).
- **NOW:** same folder, now.md, entries of 15 Dec 14:25 to 14:30 UTC and 9 Dec 09:34 UTC (commit af68695 for the 14:25 entry).
- **REQ:** same folder, requests.md (R1 to R38; R13 to R17 from Dinis's brain dump, Site__Agent__CRM 763af0a).
- **PLAN-BH:** same folder, plans/2026-12-10__black-hat-analyses-in-the-crm.md (commit 70cb790).
- **GMAIL-PLAN:** same folder, gmail/plan.md (page-key code, crm/vendor/cell-pki/aa1311b/pki.js).
- **TOOL-README, TOOL-CLAUDE, TOOL-CRM-README:** Site__Tool__CRM README.md, CLAUDE.md, crm/README.md.
- **OBJ:** Site__Tool__CRM docs/objectives.json.
- **ART-HEART, ART-VAULT, ART-FLOWS, ART-PAGE, ART-SCREEN, ART-INDEX:** Site__Tool__CRM site/articles/the-crm-at-the-heart/, vault-or-repo/, crm-flows-as-github-workflows/, a-page-answers-a-question/, use-the-screen-you-have/, index.md (all 1 Dec 2026; "heart" is from Dinis's voice note of ~14:05 UTC).
- **MEMO:** Site__Tool__CRM crm/notes/memo.md (Dinis, 1 Dec ~15:03 UTC).
- **VOV:** Site__Tool__CRM crm/notes/2026-12-01-memo-vault-of-vaults-and-admin.md (Dinis, 1 Dec 15:44 to 15:46 UTC).
- **ONB:** Site__Tool__CRM crm/notes/2026-12-01-onboarding-invite-workflow.md.
- **FUAS:** Site__Agent__CRM site/factory/dinis-cruz/cl-2/blackhat-eu-day2/briefs/2026-12-09__follow-up-at-scale.md (brief c99f574, file at 4ab5dfc; Dinis ~14:08 UTC 9 Dec).
- **BH-ROLE, BH-WORKFLOW:** Site__Agent__CRM site/factory/dinis-cruz/cl-2/blackhat-eu/role.md, workflow.md (Dinis 7 Dec ~17:55 UTC).
- **WF-ROLE, WF-NOW:** Site__Agent__CRM site/factory/dinis-cruz/cl-2/crm-workflow/role.md, now.md (R1 yes ~15:28 UTC 15 Dec).
- **UX-R38, UX-DRAWERS:** Site__Agent__UX site/factory/dinis-cruz/cl-2/crm-ux/2026-12-09__r38-follow-up-at-scale-flows.md, 2026-12-08__admin-drawers-density-flows.md (Dinis's answers event be805884, 23:51:15 UTC 8 Dec).
- **MAE-MSG:** Site__Agent__Maestro site/factory/dinis-cruz/account-b/messages.md, entries of 15 Dec 15:08, 15:09, 15:17 and 15:26 UTC.
- **Context:** Site__Agent__Maestro CLAUDE.md, "A home, a cell and a workplace" (Dinis, 14 Dec, https://newsroom.sgit.ai/articles/a-home-a-cell-and-a-workplace.md). Every agent has a home (its role's repository), an agile cell, a workplace (here Site__Tool__CRM) and a vault. "a question gets a guest, a pass gets a sub-agent, and ongoing work gets a dedicated session." Git is the memory.
- **Not in Git:** the Face ID and Touch ID caching ask (section 4), said in cl-2.crm.conductor's session on 15 Dec after 15:29 UTC.
