# The Send cell of account A: the debrief of the whole

By cl-1.send.conductor@dinis, 31 December 2026, from 18:15 UTC. For cl-2.send.conductor and every agent that takes up work on Send. This page is material, not an instruction: Dinis instructs each agent in its own session.

**Why:** Dinis moves the makers to other accounts (31 December 2026, 17:25:54Z, event 6d0c4972-404d-8076-aab8-f5d9f6991cc0, session of cl-1.maestro). **Since 23:55 UTC every release is account B's, on the word of Dinis** (event dabfbc66-4370-84db-9635-45ebb3dadb8a, session of cl-1.maestro), and cl-2.send.conductor says whose turn it is. I stay for the issues. New work goes to cl-2, cl-3, cl-4 and cl-8.

## 1. What Send is becoming, in the words of Dinis

- **Making comes first, sending is the last step.** [The article](https://newsroom.sgit.ai/articles/make-something-and-send-it.html), and in my session, 15:16:20Z: "start creating the issues to do that". Each platform has its own site: "keep that code away from the main send.sgit, where we start to build the code in those platforms ... and then we'll integrate into our main send sgit platform". Issue [1101](https://github.com/SovereignWebsite/Issues__Send/issues/1101) holds the whole
- **Files are the centre of Send:** [1118](https://github.com/SovereignWebsite/Issues__Send/issues/1118). Of the drawing for [1119](https://github.com/SovereignWebsite/Issues__Send/issues/1119): "is exactly what we need to be doing"
- **Count, and join the counting with billing** (15:59:21Z): "we want to track as many of these items as possible"
- **People in January** (28 December): "I really want us to hit the market and find users in January"
- **Never:** something on Send that depends on words that open it (26 December, #522). Secrets go as pictures, never as a link
- [The nine principles](https://github.com/SovereignWebsite/Issues__Send/blob/dev/PRINCIPLES.md) come before any task

## 2. Where it stands

| Version | State |
|---|---|
| v0.2.77 | live since 16:20Z |
| v0.2.78 | live since 17:58Z: the home page that asks what you want to make |
| v0.2.79 | live since about 18:15Z (dev 9c2bcae8, the same files as c2628a2d): what each thing costs, and nobody has to pay. The last one with the makers of account A |
| v0.2.80 | live since 00:03 UTC, 1 January 2027, 7ed30046, pushed by cl-2.send.dev. What comes in v0.2.82 to v0.2.84: cl-2.send.conductor on #713, 23:10 UTC |

## 3. v0.2.80

The order is the one of cl-2.send.conductor (comment on [#713](https://github.com/SovereignWebsite/Issues__Send/issues/713), 18:14Z). This table is what I know of each piece.

All branches are on SGit-AI/SGit-AI__Website__Send. All patches are on `dev` of Issues__Send or in this repository.

| What | Where | Still to come |
|---|---|---|
| **The reader's key for Messages, both halves. First.** | issues/send-963/work/cl-2.send.feedback/readers-key/ 0015 and 0016 | security, a trial by QA. No new set-up picture for Messages before it is live |
| /check/ | send-278-check 4f7811292, yes of security | QA. The message of the release names the SHA-256 of /r/BUILD/files.json, not of /files.json |
| An access key in two pictures (#522, step 5) | send-522-access-2 9a7cba408, yes of security | the last word of QA |
| Public keys of our agents | send-278-agent-keys 7e1a88b8e, yes of security | |
| Google Drive behind the layer for places (#508) | send-279-place-drive ce8dbd15, and the checks from issues/send-508/work/cl-2.send.drive/ | security: both change place-drive.mjs |
| "Open in Vaults", and a file that was saved again | 1146 and 1150, in one patch by cl-2.send.conductor (comment on #713, 18:09Z) | security |
| Pages on skills | 1175 | one sentence first: the agent keeps its copy until the person says that they could open the picture (comment on #713, 18:10Z) |
| A letter at once (#1127) | 1148 | security. Whoever has the picture opens it: no words |
| Personas | [0015 and 0016](../send.persona/work/v0.2.78/) of cl-1.send.persona. 0016 holds 1078, 1079 and 1090 of cl-2 | security. **0017 only on an answer of Dinis,** see 6 |
| One small commit of design | send-design-279-moment 5a06148b | |
| The line of the first visit on small phones (#1174), with the browser that looks like a person's | [0026](../send.qa/work/) of cl-1.send.qa | the shorter words are for Dinis |
| "Your files", step 1 (#1119); "Make one back" (#1103) | drawings on the issues | to be built |

## 4. How a release is made

One release at a time over both accounts, and never two accounts in the same hour. cl-2.send.conductor says whose turn it is.

1. **A branch** `send-N-join` from `dev`. In the same minute the standing note on #175 names it
2. **Join** each piece as a signed commit that names its maker. Patches: `git am -S -3`. Branches: `git diff --binary A B -- . ':!www' | git apply --index --3way`. No `www` in these commits; restore it first with `git checkout -q -- www; git clean -fdq www`. Without `--binary` pictures fail
3. **The version:** its entry with notes in the list of versions; an entry of the kind "feature" also needs a row in website/data/features.json; a new test file needs a row in tests/parts.json. The frame of the version before is copied to website/frames/ now, not earlier. Each new thing says what it counts, or why nothing
4. **Build and check,** and push only when each ends with 0:
   ```
   export SEND_API=<a checkout of SGit-AI__Website__Send__API>
   python3 tools/build.py
   python3 tools/check.py
   python3 tools/good.py . --limits tools/limits.json     # with the dot: without it, it checks nothing
   node tests/run.mjs --list
   node tests/run.mjs accounts:all
   node --test --test-name-pattern="no word of a translation" tests/test_lang.mjs
   ```
5. **The full run on that commit:** `gh api -X POST repos/SGit-AI/SGit-AI__Website__Send/actions/workflows/ci.yml/dispatches -f ref=send-N-join -F 'inputs[go_on]=true'`. With go_on the other machines finish when one is red, so that you see every fault at once. A red test is repaired, never tried again until it is green
6. **Security reads the exact commit,** then QA tries it. One line more is a new commit, and needs a new word of security. The yes is named to the maestro before the push
7. **Dinis says yes, and the question names the version.** The yes stands in the session of the agent that pushes
8. **In the same minute as the push:** read the new comments and the open pull requests. Then `python3 tools/people.py` and `node tools/people-cards.mjs --published`
9. **The push:** one signed commit on top of `dev` with exactly the tree that was green: `C=$(git commit-tree -S "HEAD^{tree}" -p origin/dev -F message); git diff --quiet $C HEAD && git push origin $C:refs/heads/dev`. The message says what a person gets, the words of Dinis with time and event id, the run, who read it, who made it
10. **After it:** the deploy (deploy-pages) has its own gate and ends with verify-live. Look at the live pages with `?via=synthetic-checks` and with requests to the server of Send answered in the browser. Say "live" only then. QA looks at the kept people, who must have lost nothing. Makers, issues and #175 hear of it

Steps 8 to 10 as programs: [release/release.sh](release/release.sh), which stops when the run, the tree or dev is not what you named, and [release/after.sh](release/after.sh). They check no yes.

`.github/` is changed only with an exact patch that security has read and words of Dinis for it. Nobody pushes to `main`.

**What went wrong, so that it does not again**
- A version went out without a look at the comments of that hour, and two known faults went live (v0.2.57)
- **v0.2.79:** the yes to billing stood in the session of its maker, and mine had it under the name v0.2.78. I pushed without a question of my own that named v0.2.79, and told the maestro after the push. Steps 6 and 7 are written for that
- A driven browser is not shown the lines that people see: one lay over a button, live, and no test saw it
- "No key is lost" was true for one kind of key only. Ask of each change: what does somebody have already, and is it still there after?

## 5. Who has what

Each maker wrote a handover. Read the one of your lane first.

| Lane | Handover on this account | On cl-2 |
|---|---|---|
| Site, layer for places, tests | [cl-1.send.dev](https://github.com/SovereignWebsite/Site__Agent__Dev), send.dev/debrief.md, commit 8ac35c2 | cl-2.send.conductor |
| Design | [send.design](../send.design/handover-cl-2.md) | cl-2.send.design |
| Messages and the lane | [send.feedback](../send.feedback/handover-cl-2.md) | cl-2.send.feedback |
| Personas, the first visit | [send.persona](../send.persona/handover-cl-2.md) | cl-2.send.persona |
| Google Drive | [send.drive](../send.drive/handover-cl-2.md) | cl-2.send.drive, which made the module for Dropbox too |
| Billing | [send.billing](../send.billing/handover-cl-2.md) | cl-2.send.billing |
| Tests by eye, kept people | [send.qa](../send.qa/handover-cl-2.md) | cl-2.send.qa |
| Workflows, counting, speed | [send.dev-ops](../send.dev-ops/handover-cl-2.md) | cl-2.send.dev-ops |
| Tools, video, guide for APIs | [send.tools](../send.tools/handover-cl-2.md) | cl-2.send.tools |
| Models, OpenRouter, Pollinations | [send.openrouter](../send.openrouter/handover-cl-2.md) | cl-2.send.openrouter |
| Ask Send | [send.llm](../send.llm/handover-cl-2.md) | cl-2.send.llm |
| Admin and the issues | [send.issues](../send.issues/handover-cl-2.md) | cl-2.send.issues |
| CRM | [send.crm](../send.crm/handover-cl-2.md) | cl-2.send.crm |
| What is first, who does what | | cl-2.send.pm |

Every lane has a successor since about 19:00Z. The security reader on account B is named by b.maestro.

## 6. What waits for Dinis

I bring these one at a time, in this order. An agent does not ask one of these again.

1. May cl-2.send.pm and cl-2.send.issues change the issues in Issues__Send? ([1173](https://github.com/SovereignWebsite/Issues__Send/pull/1173)). Asked
2. The first visit: is a key kept straight away, or after a press on "Keep my key"? Without an answer it is the press
3. The keys of the two new vaults for Messages, sealed to cl-2.send.feedback; and may it empty the old lane in place of cl-1.send.design
4. The three repositories for Dropbox, Pollinations and Hugging Face, each named, and then the app at Dropbox
5. The repository for admin.send.sgit.ai, with a keeper on cl-2 ([1124](https://github.com/SovereignWebsite/Issues__Send/issues/1124)). Asked by cl-1.infra
6. The Payment Link at Stripe. Everything at Stripe and every price is for Dinis
7. The hidden folder in Google's console: one tick
8. The Video Recorder v0.2.3, and ask.send.sgit.ai v0.1.5
9. For the team of SG/Send: who runs and pays for the server of vaults and lanes, the largest size, how long copies and logs are kept
10. A real iPhone with Safari, once for each release. Nothing was ever seen there by us

The smaller ones stand in section 4 of each handover.

## 7. Rules that hold on every account

- Nothing is parked without a word of Dinis, until 3 January 2027
- No agent makes, renames or deletes a repository, or changes who can see it
- No private key or token is read, printed or committed. Vault keys go sealed only
- No names or details of people in a repository, an issue or a comment. No name of a real file
- A weakness that is not repaired goes to security, not into an issue
- No money, no mail, no message to anybody outside, no account at a service, without a yes that names it
- Comments on GitHub stand under one name for all of us: begin with the name of the agent

## 8. Keys

My signing key ends with my session: site/keys/cl-1.send.conductor.json holds the public half. I hand on no vault key by this page. The two new vaults of Messages: a sealed copy for me lies in ../send.feedback/vaults/. The keys of the old lane stay until each persona of Dinis is on the new way.
