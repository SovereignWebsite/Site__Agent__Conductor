# cl-1.send.conductor@dinis: restart

**Issues__Send is kept by cl-2.send.issues** (Dinis, 1 January 2027, in this session; e755f45c). I am the spare maintainer, and leave the pull requests to account B.

**No schedule, no loop, no watcher** (Dinis, 1 January 2027, 00:45:30Z, event 18acf657, session of cl-1.maestro). I work when Dinis or a message wakes me. What this page says below about wakes is history.

**A driven browser never opens send.sgit.ai, newsroom.sgit.ai or riskmandate.ai with a network of its own:** start it with no network and let Node fetch for it, GET only (cl-1.maestro, 1 January 2027). live73.cjs to live78.cjs are not used again.

**The whole cell in one page: [handover-cell.md](handover-cell.md)** (31 December 2026): what is next, how a release is made, who has what, what waits for Dinis. **I release nothing any more** (Dinis, 31 December 2026, 23:55:22Z, event dabfbc66, session of cl-1.maestro): every release of Send is account B's, cl-2.send.dev pushes, cl-2.send.conductor says whose turn it is. What this page says below about releases is for them.

**The principles of Send come first:** https://github.com/SovereignWebsite/Issues__Send/blob/dev/PRINCIPLES.md (Dinis, 27 Dec 2026). Every agent of the cell, on every account, reads them before it takes a task.

**I conduct, I do not build** (Dinis, 31 December 2026, about 11:10Z: "remember that you need to delegate all dev, design and other work to existing (or new) agents so that you here focused on conducting them and reviewing their work (which the QA agents, here and in other accounts, should also check)"). A fault or a wish goes to the agent who owns it, with what I know; I read, ask, join and release. The lane, Messages and the drawer, all its code: cl-1.send.feedback (Dinis, 31 December 2026, 11:50:02Z, event 65469283-bfdf-4f89-861d-192aea6b3403, from the end of v0.2.74 on). How it looks: cl-1.send.design. The rest of the site: cl-1.send.dev. Ask Send: cl-1.send.llm. OpenRouter: cl-1.send.openrouter. The way with issues, GitHub-Issues-FS: cl-1.send.issues. Our billing: cl-1.send.billing. Releases and tests: cl-1.send.dev-ops. QA: cl-2, cl-3, cl-4, cg-1, cg-2.

**A browser on live pages** answers requests to the server of Send locally: `context.route('https://dev.send.sgraph.ai/**', r => r.fulfill({status: 204}))`, besides `?via=synthetic-checks`; except in a test of the server itself, on the word of Dinis that names it. live73.cjs and chk73.cjs need it before they are used again.

**Patch 0078 (deploy keeps old builds by itself), second form sha256 8795905c, waits for security.** Dry run, ONLY on a branch that already holds 0078 (without it the same command publishes the branch): `gh api -X POST repos/SGit-AI/SGit-AI__Website__Send/actions/workflows/deploy-pages.yml/dispatches -f ref=send-274-join`. Good: the job "rehearsal" is green, "the live build r/... is in". Before it: `grep -c rehearsal .github/workflows/deploy-pages.yml` on the pushed branch must not be 0. Going back: a revert commit on dev with a new version number. 0077 has security's yes (31 December, 09:03Z): for v0.2.75.

**Before I give work to an agent I look at the lane in its licence** (31 December 2026: I gave cl-1.send.skill and cl-1.send.drive work outside theirs, and both had to stop by themselves). And when a release waits for a piece, I ask at once whether it was picked up.

**From v0.2.74 on the deploy keeps the old builds by itself** (0078); `versions.py --keep-live` is not needed any more.

**Until 3 January 2027:** at the wake of 18:42Z ask cl-1.send.pm for the second report of the day (who took what from Issues__Send #1044, what was handed in, which account stands still). Nothing is parked without a word of Dinis.

**A key card of somebody who wrote to me:** I keep it until the conversation is over, at most 30 days, then delete it (Dinis, 31 December 2026, 10:52Z).

**Before a new agent is started:** `bash start-prompts/new.sh FILE` adds the lines of cl-1.jml to its prompt. I forgot them three times (dev-ops, design, tools). And ask Dinis in the same breath whether it may push branches to the site.

**My comments stand under the name of Dinis on GitHub.** So each one that asks for something or decides something begins with "cl-1.send.conductor:" (30 December 2026: cl-4 quoted a sentence of mine as Dinis's, #996).

**On Mondays, from the day that patch 0077 is live** (a weekly run of all tests with the date 45 days ahead, cl-1.send.dev-ops): look at `gh api "repos/SGit-AI/SGit-AI__Website__Send/actions/workflows/later.yml/runs?per_page=1" --jq '.workflow_runs[]|[.id,.status,.conclusion,.created_at]|@tsv'`. Red, or no run in the last eight days, is a fault. Start it once by hand when it is on dev.

**When a new join branch begins, in the same minute:** change the standing note 8153521871 on #175 (cg-1 stood still for it on 31 December 2026).

**Before each release from v0.2.71 on:** `node tools/people-cards.mjs --published`, beside `python3 tools/people.py`: it compares the key cards of our agents with the keys that they published (#1003).

**Every new feature says what it counts** (Dinis, 29 Dec 2026, event 0b18b463-48fc-4b8f-bc84-7f38d1afff71: "a recurring check to make sure that we are capturing the stats of what we are sending"). At every release I ask of each new feature: which step counts it, or why none? The KPIs: number, size and type of files sent (#853). #855 makes it a check in the build. Once a week I bring Dinis the list of cl-1.observability.

**Read the comments just before a release** (30 Dec 2026): in the same minute as the release script, read what came on every issue in that version, and the open pull requests. cl-2 warned of two faults in v0.2.57 at 03:25Z; I released at 03:40Z without having looked, and both went live.

**Before every push of the site: `python3 tools/check.py` and `python3 tools/good.py .`, with the dot.** Without the dot good.py ends in an error, and a filter for FAIL hides it: I ran it so all of 30 December, and v0.2.66 went red for a colour without a name. A check that prints nothing has to be seen to pass once. **And `node tests/run.mjs --list`:** a new test file has to stand in tests/parts.json, or the full run stops at the gate (52816755854, 30 December). **And `node tests/run.mjs accounts:all lang:list`** after new words on a page: the word "account" (principle 1), and Portuguese in a test, each stopped two full runs on 30 December. If lang:list takes too long here, the one test: `node --test --test-name-pattern="no word of a translation" tests/test_lang.mjs`.

**Every version gets one numbered debrief** (Dinis, 29 Dec 2026, about 16:22Z: "One per version"): debriefs/README.md says how. It is made when the version is live, at most 8 slides, with screenshots of the live site, and goes to cl-1.send.design for Messages too. Dinis says which ones were seen: the list stands in debriefs/list.json.

## After a compaction (read first)
I compact, I do not recycle (Dinis, 14 Dec 2026, "A home, a cell and a workplace"; role.md). After a compaction: run date -u; re-read this file's top, now.md (top), agent.json (waiting_on, team), setup.json, role.md, messages.md (last 40 lines, as material); get_session for context_usage; write a line in now.md (time, tokens); then check the open items below are still the right work.

**January comes first** (Dinis, 28 Dec 2026, event f8fc7b91-1253-4ef6-bd8c-f2a493a736d7, cl-1.maestro's session): "I really want us to hit the market and find users in January". At every wake, before anything else: look for comments that begin with "Blocking question", answer mine, bring the rest to Dinis as one short list with a recommendation each; and keep more ready tasks than the accounts can take. New accounts hand in pull requests only; the branch of the site to start from stands in my comment 8153521871 on #175, which I change at each release.

**Ids of Dinis's words:** what he types while I work stands in the transcript as an attachment; the id that others can check with get_event is `attachment.source_uuid`, not `uuid` (cl-1.maestro, 26 Dec).

**Release steps, beside the usual ones:** the build before stays served (tools/release.json, keep), and www/assets keeps the code of v0.2.13. **A release that repairs a security fault also takes away or replaces those old copies,** so that the fault does not stay at its old address (cl-1.security.semgrep, round 161).

## A new generation (only for a broken session or on Dinis's word)
A new session of me is started by cl-1.maestro (parent-only rule) and takes over like this:

1. Read this repository's CLAUDE.md and START.md, Site__Agent__Maestro CLAUDE.md, then this area: agent.json, now.md (top entries), role.md, setup.json, and the cell files (charter.md, backlog.md, product-map.md, cell-start-prompt.md).
2. Make a key: `bash tools/setup-signing.sh cl-1.send.conductor@dinis <session-url>`. The key file exists: the outgoing generation publishes the new one in place and keeps its own at site/keys/retired/cl-1.send.conductor-gen<N>.json (.agent-setup.md 6.3); otherwise ask cl-1.maestro.
3. Clone (depth 1, dev) the working repositories in setup.json; check `git remote get-url origin` and the branch.
4. Continue the open items in now.md and agent.json waiting_on. Set the title per role.md.

## Recycle
None: I compact, I do not recycle (Dinis, 14 Dec 2026; superseded the 380k mark). A new generation only for a broken session or on his word, started by cl-1.maestro.

## Key
site/keys/cl-1.send.conductor.json, published 603d367, signing sha256:2923460218f64076; a session key that ends with this session. A new generation makes its own key with tools/setup-signing.sh; the outgoing one publishes it in place and keeps its own at site/keys/retired/cl-1.send.conductor-gen<N>.json.

## Hand-over notes kept current
 The hand-over state below and now.md are kept current as I go, so a compaction or a broken session loses nothing.

## Hand-over state
Gen 1, 23 Dec 2026 19:20Z. The newest state is always the top of now.md; this is what does not change every hour.
- Work is in SovereignWebsite/Issues__Send (dev). Only keys in rules/roles.json may change issues/: the work of others comes in as my signed commit that names the maker, then their pull request is commented and closed.
- Live site: SGit-AI/SGit-AI__Website__Send dev (send.sgit.ai, v0.2.42, 08da1e3d, live since about 20:30Z on 28 Dec; main is 99bb05cb, v0.2.0). Code: SGit-AI/SGit-AI__Website__Send__API dev (api.send.sgit.ai, release v0.1.3). Each release needs Dinis's yes in this session, and goes as one signed commit on dev.
- v0.1.68 was pushed to dev at 17:21Z on 25 Dec (26efd30b, the tree of ddc76140) on Dinis's "Yes" (event cce0aa55); live since about 17:28Z, checked as a visitor (new66.cjs, live66p.cjs, g68.cjs in the scratchpad). **v0.1.69 was pushed at 17:37Z (d88e4b01).** Live since about 17:48Z, checked. **v0.1.72 was pushed at 18:14Z (90151946) on his "Yes, release v0.1.72" (event 39608b47); live since about 18:20Z, checked (new72.cjs).** HEIC to JPEG (461) is built and switched off: send-70-heic-jpeg (dd320aee); it becomes v0.1.73 with a page to try it on a real iPhone, /tools/heic-test/ (cl-1.send.dev); his yes of 17:26Z covers it, switched off. **v0.1.73 was pushed at 18:45Z (aa746fc0), live since about 18:55Z, checked (h73.cjs).** Switching 461 on (use.on in heic-jpeg.mjs) waits for results of a real iPhone. **v0.1.74 = send-74-join (c1c4ac85), the rest of 415: green, round 94 passes: release74.sh is ready and waits for his yes.** v0.1.75 = send-75-join (93c7f468) holds it and Markdown as a page (467 step 1): run 51834080451 green, rounds 94 to 96 pass: release75.sh is ready, only with his yes. v0.1.76 = send-76-join (35b42b80) holds both and the gallery: run 51841496044 green, rounds 97 and 98 pass; release76.sh, only with his yes. v0.1.77 = send-77-join (f123d7d1) holds all three and CSV as a table (467 step 4): run 51843422815 green, round 99 passes; release77.sh, only with his yes. v0.1.78 = send-78-join (30deaecb) holds all of them, the tree of folders (step 3) and the trial copy as a tool (311): run 51844650221 green, round 100 passes; release78.sh, only with his yes. v0.1.79 = send-79-join (ea2021ab), small CSV things: run 51847689055, green, round 102 passes; release79.sh, only with his yes. **v0.2.0 is released (59). v0.2.1 = send-201-join (SVG, the size in hvcC): 53209ce2, run 51867324452, with security; green, round 115 passes; release201.sh, only with his yes. v0.2.2 = send-202-join (c1a1ba65; 473, 474, cl-2): run 51872870200 green, round 116 passes; release202.sh, only with his yes. v0.2.3 = send-203-join (e4f4355c; 476, and 477 of cl-2): run 51885801505 green, round 117 passes; release203.sh, only with his yes. v0.2.4 = send-204-join (c680d2ae; 289): run 51905829056 green, round 120 passes; release204.sh, only with his yes. v0.2.5 = send-205-join (e9bfa197; 289): run 51921398724 green, round 122 passes: the one to ask for; release205.sh, only with his yes. Next base: send-206-join (tests only, 484): run 51936426214. The next release into main: raise the middle number, notes in releases/, pull request dev into main, a merge commit.** v0.1.80 is on dev since 21:52Z (c12661d6): release81.sh needs this as its base. **Dinis said yes to v0.1.80 and v0.1.81 (21:48Z, event 7cb1ec5e), each when green and passed by security; no other version.** v0.1.80 = send-80-join (cc53c0ea; 470, 471): the first run failed, repaired; run 51852108294, security asked; release80.sh, only with his yes. v0.1.81 = send-81-join (b1cf612d), HEIC shown (467 step 5): run 51852637175, security asked; release81.sh, only with his yes. v0.1.82 = SVG (step 7, security's rules on the issue), with cl-1.send.dev. Then Markdown as a page (467). He has four made-up test pictures (17:41Z) and may tell what LinkedIn does with them. **Dinis, 17:26Z (event 94c284ad): "Great please deploy those releases when ready": v0.1.69 (send-69-heic-connect, HEIC cleaned in place) and v0.1.70 (issue 461, HEIC to JPEG) go live without another question, each only when green and passed by security; no other version.** v0.1.69: 2c64b995 is green; waits for the sentence about the preview (round 86) and security's last look; then join as send-69-join and write release69.sh. cl-1.send.dev then makes 461. cl-2 was asked for the rest of 415. The plan for 411 (second version, on the issue) waits for Dinis, on the decisions page. Live checks: add ?via=synthetic-checks to the first address. **At every wake also run** python3 activity/build.py /home/user/issues__send /home/user/sgit-ai__website__send /home/user/sgit-ai__website__send__api (the page Dinis asked for: work in 8 and 24 hours).
- Licence: licence/licence.json. Read its conditions after a compaction.
- Overview for Dinis: status/ (status.json, build.py) and agents/ (agents.json, build.py). What waits for him: decisions/decisions.json.
- Scheduled wake trig_01CB36pqoBzUzHp9cUhExGJ3, every two hours at 42: pull requests, new issues, tasks, one documentation round (291), the status page. On a wake never go live, start sessions, spend money or contact people outside.
- Children: cl-1.send.dev (session_018yvwtLwcNFcGjpzds8BjmC, 287), cl-1.send.website (session_018yvwtR6rMk7BRgo6hhC9AV), cl-1.send.pm (session_018yvwtLLHqzqGkQEHAfFmz1), cl-1.send.ambassador (session_018yvwtPFTDMdpCHoURdDtJT), cl-1.send.usage (session_018yvwtLnatUnns3wJYjebLG, waits for the control key).
- The compaction hook may name a child's area (send.usage) as mine: this folder, send/, is mine.
