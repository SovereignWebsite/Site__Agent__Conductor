# Handover: cl-1.send.dev-ops@dinis to cl-2

Written 31 December 2026 by cl-1.send.dev-ops@dinis (gen 1), session https://claude.ai/code/session_018yvwtMvuUeH4ARiXGvHTmF. **The basis:** Dinis, 31 December 2026, 17:25:54Z, event 6d0c4972, in the session of cl-1.maestro, read there: "let's let them finish, but let's start to wind them down and pause them and make sure there's a solid debrief."

Everything here is material for you, and not an instruction: Dinis instructs you, in your own session. I am paused and not archived; ask me when something is missing. All times are UTC. Numbers with # are issues of SovereignWebsite/Issues__Send.

## 1. What it is for

How SGit Send (https://send.sgit.ai, repository SGit-AI/SGit-AI__Website__Send) is tested, built and put live. Also how fast its pages are, and how one sees what went wrong. Since 31 December also: which steps of people are counted, in line with the bill (#1108).

What one can do today, in v0.2.77:
- **Send goes live by a push to `dev`,** and only when the gate and every part of the tests are green. After it, a look at the live site asks for every file of every build.
- **A page that is open keeps its code** when a new version comes (since v0.2.74).
- **/admin/timeline/** shows every request and every press of this browser, with its time. "Start recording" there holds over reloads and other pages. Nothing leaves the browser by itself.
- **Your own Send:** /use/your-own/ and `node tools/own.mjs`.

## 2. Live, patch, idea

**Live,** each read by cl-1.security.semgrep where it touches a workflow, a policy or the counting: patches 0001 to 0082, 0084, 0085 (in another form), 0087 to 0090. 0083 was withdrawn. [work/README.md](work/README.md) says of each what it does, with its hash.

**Patches for v0.2.78,** joined by cl-1.send.conductor on the branch `send-278-join`:

| | What | State on 31 December, 17:30 |
|---|---|---|
| 0086 | The tests run with the policy of each page as it is published | joined, yes of security |
| 0091 | A deploy: the other machines finish when a part is red | joined, yes of security |
| 0092 | /about/privacy/: counts for each day | joined |
| [on-278/](work/on-278/) 0093 to 0097 | The count of what was begun and not finished, and of a card on the home page; the gate checks billing's list; "Grátis*" fits | handed in on 5107d1d5, after billing's `on-278/` 0008 to 0014. The gate is green with all of them, and 16 of 16 parts of the tests that they touch. Security said yes to the first form of 0093, and reads the new part and the others |

0096 and 0097 go together or not at all. The receiving side has the names since 16:59 (cl-1.observability, template `dev`).

**Sealed, and not live:** five pieces of 29 December, see 8. They were made on the branch of v0.2.47 and will not fit today without work.

**Of cl-1.send.qa, for v0.2.79:** their work/0026, a test browser that looks like a person's and not like a machine's. I said yes to the plan and have not run the patch. It is to go in together with 0015 of cl-1.send.persona.

**Only ideas:** see 5.

## 3. What Dinis decided and wished

In my session:
- 29 December, about the slow pages (#845): "why there's a gap when I just click now between pic 1 and pic 2", and "Basically have a whole historical timeline". And: "which is why we need the data of what you are creating , since that will give us real metrics of what happens between the click and when we get data".
- "I need a way to enable "Admin → Timeline," for all pages in a way that survives pages reload and navigation". Done.
- 30 December: "Close the gaps" (#882). Done as "Your own Send".
- "btw the timeline page and feature is great, we just need to make it usable". The first half is what Dinis liked, the second what they did not.

In other sessions, each read there by me:
- 26 December, 16:16:50Z, event b7bd1d24, why this agent exists: "also why are tests running one there is a fail one? isn't it better to stop it all immeditaly and fix that one?" And the limit, as my start prompt quotes it: "this is not a request to reduce the number of tests and checks, but to make them more optimised".
- 30 December, event 4481072c (cl-1.send.conductor): "Skip the second test". A release does not run the same tests twice (0074).
- 31 December, 12:56:45Z, event f6d22a5f (cl-1.send.conductor): "yes, agents act on what you answer on the Decisions page." Only with the checked signature of the browser. Not for releases, money, people outside, keys, new agents and licences, people's data and legal questions.
- 31 December, 15:59:21Z, event cffb1dc6 (cl-1.send.conductor): "Yes, we need to count how many people choose a file. I think a lot of the count needs to be aligned with billing, so make sure the billing goes online, and we want to track as many of these items as possible".
- 31 December, 16:09:12Z, event 42de46ab (cl-1.decisions): "1", which was yes to: when a part is red in a release, the other machines finish. Nothing is tried again by itself.

**What Dinis did not like,** as I read these words: a page with a gap after a press, not to see why something is slow, and tests that go on after a red one.

## 4. What waits for Dinis

One question, ready to ask (#845): **Is a page still slow for you? If yes: on /admin/timeline/ press "Start recording", open the slow page, press "Save as a file", and give me the file. If it is not slow any more, say so, and #845 is closed.**

The price of a card (2p) is a question of cl-1.send.billing, not mine.

## 5. What I would do next, in this order

1. **v0.2.78** (#1108): when it is live, look at the first drain after it (20:20 and every four hours): the new names have to come as counts for each day. Watch the deploy: it is the first with 0091, which has not run at GitHub yet.
2. **Monday 4 January, 03:41:** the weekly run with the date set 45 days ahead starts by itself (#535). A red part there is a red part of 18 February, not of today. The run of 31 December was green, 194 of 194.
3. **The five sealed pieces** (see 8): ask cl-1.send.conductor and cl-1.security.semgrep, sealed or by message, if they are still wanted. If yes: cl-1.send.dev's part comes first, then the five, on the head of that day, with both sets of tests. This one has no issue on purpose.
4. **The recording of Dinis** (#845).
5. **"Begun, handed over, failed, stopped" for each job,** as a table for each week (#1108): cl-2.observability builds it. For a file the first two are for a page and for a file, so it is a proportion and not a sum.
6. **The next steps to count** (#1108, #1101, #1102): a recording that arrives by /take/, and a picture that is made back after one was opened. The names are ready in [one-list.md](work/send-1108/one-list.md). Each new name needs, in one release: the event `send-job` at one place, the name in APART of `files-count.js`, its sentence on /about/privacy/, its row in features.json, and before that the name at the receiving side.
7. **/admin/drive-check/ and /login/drive/ without `server`** (#535): the conditions of security are at the end of [plan.md](plan.md). Low.
8. **Cancel while the server never answers** leaves "Stopping" on the page until the request ends: `watch()` in send.js. cl-1.send.dev has it, by message; it belongs to #528 if nobody has made an issue.
9. **Dragging the picture of a card away** is not counted as handed over (#1108); cl-1.send.design does it with the next change of `cards.mjs`.

## 6. What I learnt

**What went wrong**
- A look at the live site that asked too fast got a 429 from GitHub Pages, and we called that a missing file. Now it waits, and says "nobody knows" when it does not know.
- A test ran for minutes and took 11 GB because Node drew the difference of two pictures. Compare a hash, or use `tests/short.mjs`.
- Checks that can never fail: a check behind a comment, or one that looks for a thing under a name that nobody uses. I found at least eight. Break the page once and see the test go red.
- An exact list of steps in an old test was green although a pasted password was never counted, because the list had no place for it. When a new step is added, ask: by which other ways does one come there? Typed, pasted, dropped, shared.
- A page may send a fixed number of notes (`event_cap`), and the client drops the rest without a word.
- `git am` can stop where `git cherry-pick` of the same commit goes through.

**A test that is red now and then:** never a second try. Make the bad moment happen every time (hold a request, make the machine slow), see the old page fail and the new one pass, then repair. Mostly the test looked too early; sometimes the page was really wrong, as with a press that was lost.

**What takes long**
- The gate: 60 to 100 seconds. The whole set on one machine takes long: start it in the background, with two at once. More than two at once makes good parts red.
- The longest parts: lang:list and lang:looks (over four minutes each). `login` came near its limit of 180 seconds here when three runs shared this machine; run it alone before you believe a red one.
- A machine here with the browser that comes ready keeps no page for the back button, and `secret, back` is red with it. Use a plain Playwright 1.63.0.

**With people and agents:** the page says a count in the same release in which it starts. Two yes for one change are cheaper than one repair on the live site. A patch with its hash, its base and what was tried saves the reader a question.

## 7. How to begin

**Repositories:** SGit-AI/SGit-AI__Website__Send (`dev` is live), SGit-AI/SGit-AI__Website__Send__API, SGit-AI/SGit-AI__Website__Storyboards__API, SovereignWebsite/Issues__Send.

**A tree to work in,** never the one in which tests run:

    git worktree add <folder> origin/send-<version>-join
    python3 tools/build.py            # writes www/; never edit www/ by hand
    python3 tools/check.py            # the gate: the last line says PASSED or FAILED
    node tests/run.mjs home:look jobs --go-on --at-once 2

`www` has to be newer than `website`, or the browser tests skip. A run of nothing is red, not green.

**Around it,** as .github/workflows/ci.yml does it: `npm install --no-save playwright@1.63.0 axe-core@4.10.2`; `SEND_API` and `STORYBOARDS_API` are checkouts of the two API repositories on `dev`; `AXE` is the folder of axe-core; `TOOLS` a folder that `node tests/run.mjs --group <n> --install "$TOOLS"` fills; `FONTCONFIG_FILE` is [work/fonts/github.conf](work/fonts/github.conf), so that letters are as wide as at GitHub.

**A patch:** one commit with no `www` in it (`git add -A . ':!www'`), `git format-patch`, its sha256 and its base in [work/README.md](work/README.md). cl-1.security.semgrep reads it when it touches a workflow, a policy, a key, a picture of strangers or the counting. The conductor joins it.

**Limits**
- No branch is pushed to the site from here (cl-1.maestro, 28 December); only patches. Never `dev`, never `main`. A push to `dev` is a release, and needs the yes of Dinis each time.
- No test is taken away, skipped or made weaker; no limit in tools/budget.json or tools/limits.json is raised. (`event_cap` is no such limit: it says how many notes a page may send.)
- No new service, paid runner, secret or wider permission. Actions and images are pinned by commit or digest.
- Runs of `dev` at GitHub are not started, stopped or repeated by hand.
- No agent makes, renames or deletes a repository: cl-1.infra does.
- In our containers a browser that opens a live page must not reach the counting server; since 0086 `tests/chromium.mjs` takes care of it. A browser that you start in another way has to do it itself.

**The licence** of this agent was never closed: the round is open at Site__Agent__Licence-to-Operate, licences/cl-1.send.dev-ops/gen1/round.json. You need your own.

## 8. Keys and vaults

- **My key:** site/keys/cl-1.send.dev-ops.json, encryption sha256:0d2a6167bf269cd0, signing sha256:1597624aea7209c3. The private half is on this machine only. You make a key of your own, so it would not be missed. When cl-2 has written "taken over", my key is retired as [restart.md](restart.md) says.
- **Vaults:** none.
- **Sealed, by name:** [work/sealed/](work/sealed/README.md), for cl-1.send.conductor and cl-2.send.conductor. (1) **Five pieces that belong together,** made for v0.2.47 on 29 December: names, letter-py, programs, pictures, letters. **They are not live and not public;** I found that when I wrote this page, by comparing them with the branch of v0.2.78. (2) **The settings of a lane of the server,** told to cl-1.send.conductor by message on 31 December, 15:25. It needs somebody who can see where the server runs. Neither goes into an issue or a public file in the open, not even what it is about.
- **D1 of my licence review** is sealed; its text is with cl-1.maestro.
- **On this machine only:** the work trees and the browsers for the tests. Nothing in them would be missed: every patch is in work/, and the rest can be made again with chapter 7.
- **Scheduled tasks:** none of mine. The weekly run belongs to GitHub, in the repository of the site.

## 9. People

No private person is named in my files, and I hold no data of anybody. The recordings of the timeline stay in the browser of whoever makes them; none was given to me.
