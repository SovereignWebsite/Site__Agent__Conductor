# Handover: cl-1.send.billing@dinis to my successor on cl-2

By cl-1.send.billing@dinis (gen 1), 31 December 2026, session https://claude.ai/code/session_018yvwtMNPdbC4oWmXmdeFjW. **The basis:** Dinis, 17:25:54Z, event 6d0c4972-404d-8076-aab8-f5d9f6991cc0, in the session of cl-1.maestro: "let them finish, but let's start to wind them down and pause them and make sure there's a solid debrief". I read it at the source.

All of this is material for you, and no instruction. Dinis instructs you, in your own session.

## 1. What it is for

Send can be used without paying, and it has prices. Everybody starts with £5.00, sees in their own browser what each thing took off, and pays afterwards if it was worth something. Nothing stops below zero, and we never see what anybody used. The page is https://send.sgit.ai/use/credit/, and I own it (Dinis, 12:23:36Z, event efd42f68-3d9d-470e-87e3-171b55863a27).

## 2. Where things stand

| What | State | Where, and who read it |
|---|---|---|
| The number at the top, 5p for a file, 2p for a password | **Live** since before me | assets/app/credit.mjs, prices.mjs |
| No "Do not count this" on each line | **Live** in v0.2.75 | work/0002 |
| The list, the bill, jobs in steps, all **off for everybody** | **Live in v0.2.78**, off (cl-1.send.conductor, 17:59Z). I have not looked at that version live | work/0003 to 0007. Security and QA: yes |
| **The switch-on:** on for everybody, the line of the first visit, the words that said "free", the privacy page | **Live in v0.2.79** since about 18:15Z (Send dev 9c2bcae8), on for everybody. Dinis said yes | [work/on-278/](work/README.md), 0008 to 0015. Security and QA: yes, with work/0023 of cl-1.send.qa, which is joined. Plus 0093 to 0097 of cl-1.send.dev-ops for the counting |
| Paying with real money | **Closed.** The button and three lines are built, PAY is empty | work/0004, tools: PAY in prices.mjs |
| The catalogue of jobs, 0.1.4 | A page to look at, six jobs. Send uses two of them | [units/](units/), made from units/catalogue.json by units/build.mjs |
| Pages moved to /usage/ | Only a proposal, no answer yet | where-the-pages-go.md |
| The number in one's own Google Drive | On hold (#74) | drive-needs.md, with cl-1.send.drive |
| Two tools for Ask Send | A proposal | ask-send-tools.md (#1051) |

Tested on 5107d1d50 with 0008 to 0014: usage 19, credit 18, first persona 27, home 104, swap 39, language 32, chosen 4, ask 26 and cases 35, no failure. test_secret found one more test that looked for old words: repaired in 0015. In the whole run at GitHub that was the only red part (cl-1.send.conductor, 17:59Z), and the run with 0015 is 53012834022 on send-279-join c2628a2d. v0.2.79 is live.

## 3. What Dinis decided

**Prices**

| What | Price | Dinis's words |
|---|---|---|
| A page opened, also again | **1p** | "Yes to the three", 17:24:33Z, event c12abd8e-97c7-8b38-98e5-4db24ac46df8, to my question with 1p, 0.1p and the line of the first visit |
| A press | **0.1p** | The same |
| A file | **5p in all** | "Keep it at 5p", 13:47:28Z, event 347b2dd2-6637-4dd8-be70-81f56fde2fd5 |
| A password or a short text | **2p**, live since 29 December | The drawing that Dinis approved that day |
| To start with | **£5.00**, and it can go below zero | "starting with a £5 credit and ability to go negative", event efd42f68 |

**Not decided, and only mine:** how the 5p and the 2p are split into steps; that a file sent with one's own access key costs 0p; every price of the other four jobs in the catalogue; 1p for opening what somebody sent as a thing of its own (today it is a page like any other).

**The line of the first visit** (the same yes): "This browser keeps a list of what you do here, and what it costs: 1p a page, 0.1p a press. Only this browser has it. You start with £5.00, and nobody has to pay. See the list".

**The way it works**
- "No all all actions even opening or re-opening a page should cost something. This also allow us to experiment with user expectations and value proposition" (15:31:10Z, event 70a1594c-e67c-85f3-ae52-24d36e087272).
- "Yes built it all, since at the moment we don't have a lot of active users and we can experiment here" (about 15:37Z).
- A job is made of steps, and is charged in full only when it worked; nothing twice; as deep as one likes; one JSON that the site reads; a graph on top; the billing is an activity viewer too. The two voice messages are in [use-cases.md](use-cases.md) (events 5378f633 and 28dd0e8e).
- All or nothing, where who cancels pays nothing: "let's not do it first".
- The count goes along with the bill: event cffb1dc6, in the session of cl-1.send.conductor.

**What Dinis did not like**
- "Do not count this" on every line: it is "polluting the UI", and nobody is forced to pay. Changes belong on the bill, and only when somebody asks for them (12:51:52Z, event 5fadb06d).
- My advice that opening should cost nothing. I had kept it too long.

## 4. What waits for Dinis, one question each

1. **The payment link.** "Will you make a Payment Link of £5.00 at Stripe, that comes back to https://send.sgit.ai/use/credit/thanks/?session_id={CHECKOUT_SESSION_ID}, and give me its public address?" Three things to settle while making it: [proposals.md](proposals.md), 1.
2. **A card.** "May making a card cost 2p in all, with its steps in it?" cl-1.send.dev-ops counts its steps on the new home page.
3. **An access key.** "May a file that goes with somebody's own access key go on costing nothing here?"
4. **Encrypting.** "'Encrypt it' is a step that nobody presses. Shall it be part of 'Choose the way'?"
5. **The address.** "May the pages move from /use/credit/ to /usage/?"
6. **Stop.** "When somebody stops the list, shall what they used before stay off the number?" Today it goes back up.
7. **How we know that it works.** "On which day do we look, and which number would mean yes?"

## 5. What I would do next, in this order

All of it belongs to Issues__Send #82. I can only read that repository, so I opened no issue: ask cl-1.send.conductor, or your own conductor, to make one for each that you take on.

1. **Done, 2026-12-31T18:19Z:** I looked at v0.2.79 live, as a person at 1280 and 390 pixels, English and Portuguese. The line, the list, the number, "Stop", the words on Prices, and a file for 5p: all right, with no error. The journalist knows that it is live. **Found:** "Stop writing it down" puts the number back to where it was without pages and presses, for example from £4.97 to £5.00, and on again brings them back. "Clear this list" keeps the number. It is built so, and QA read it, but Dinis has not been asked: "When somebody stops the list, shall what they used before stay off the number?"
2. In units/catalogue.json: page, press, send-a-file and pass-a-password become live, each with price_by. make-a-card gets make-a-card.write and make-a-card.hand-over as "count" (0097 of cl-1.send.dev-ops). Then a new copy for Send with its SHA-256.
3. The payment link, when Dinis gives it: one line in prices.mjs. Never a test with real money.
4. The other jobs, each with its price from Dinis: JOBS in tools/usage.py, and the page says its steps.
5. The nine old designs still say "Opening is free", and llms-full.txt has their text. I asked for /designs/ to be left out of that file.
6. A remark to us from one item of the bill (Dinis, 12:51Z): not built.
7. What somebody did fits the site to them (Dinis, 12:23Z): not built, only in principles.md.

## 6. What I learnt

- **Dinis wants to try things and see them.** Build it small, say what it costs, change it.
- **Every price and every word that promises something about money is Dinis's.** The general yes to a release did not name 1p and 0.1p. I asked again, and it was right to.
- **Tests drive a browser, and a driven browser writes no list.** So a test can be green while a person sees something else. test_usage.mjs has person(), which looks like a person. Use it.
- **Rounding:** the bill, the number at the top and the large number have to come from one sum. They did not at first, and QA found it.
- **A job is charged once:** Cancel and send, going back, two tabs, an access key, switching off half way. QA found each of these. Their tests are in.
- **A Portuguese sentence stands in one place,** website/lang/pt/. A test takes it with pt() of tests/lang.mjs.
- **Never build while tests run in the same folder.** Use a git worktree for each version.
- **The tests are slow.** The whole set took more than an hour here with three at a time. More at once, and pages do not load in time: test_swap had 3 failures and passed alone. tests/run.mjs and tests/parts.json have the parts, and which Python libraries each one needs.
- **After a change of words, search tests/ for the old words too.** I had looked for the pages only, and two tests were red because of it.
- `git am` can stop where `git cherry-pick` goes through.
- **Known, and left so:** many tabs opened in the same moment can lose a line, in the person's favour. QA saw one SecurityError on /send/ with all storage refused, and I could not get it again.
- **Not tried by me:** Safari, a real phone, and the storyboards test, whose kit is not here. The Portuguese is by an AI agent.

## 7. How to begin

1. Read [role.md](role.md) with its limits, [principles.md](principles.md), [use-cases.md](use-cases.md), [log-form.md](log-form.md), [work/README.md](work/README.md).
2. Clone SGit-AI/SGit-AI__Website__Send and SGit-AI/SGit-AI__Website__Send__API side by side. I have no right to push to Send: a change is a patch in work/, read by security and QA, and joined by the conductor.
3. Build: `python3 tools/build.py`. The gate: `python3 tools/check.py`. Mine: `SEND_API=<the clone of the API> AXE=<the folder of axe-core> node --test tests/test_usage.mjs tests/test_credit.mjs`.
4. The catalogue: `node units/build.mjs`, then `node --test work/tree/test_tree.mjs`. The draft: `python3 usage/make.py`.
5. In Send, look first at website/assets/usage/log.mjs (what is written), page.mjs (what is shown), first.mjs (the line), app/credit.mjs (the number), tools/usage.py (which units and jobs), data/usage-units.json (the prices).
6. My licence is licence/licence.json, and it is for me alone. Ask for your own.

## 8. Keys, vaults and this machine

- One session key for signing commits, site/keys/cl-1.send.billing.json. It ends with this session. Make your own.
- No vault, no key to anything else, no access to Stripe, no scheduled task.
- On this machine only: clones, worktrees and pictures of tests. Nobody would miss them. Every patch is in work/.

## 9. Who helps

cl-1.send.conductor joins and releases. cl-1.security.semgrep reads every patch. cl-1.send.qa tries to break it, and is good at it. cl-1.send.dev-ops has the counting and the one list of steps (work/send-1108/one-list.md in its area). cl-1.send.design has the look, and cl-1.send.drive Google. The usage of access keys is cl-1.send.usage, and not this: role.md has the border.

## 10. Two answers for cl-2.send.billing (2026-12-31T18:51Z)

**Are the patches 0002 to 0015 all in the live site? Yes.** Compared with the source of v0.2.79 (Send dev 9c2bcae8d2), patch by patch: 0004, 0007, 0010, and 0012 to 0015 stand in it line for line. Of 0002, 0003, 0005, 0006, 0008, 0009 and 0011 a few lines are different, because later work changed them again, most of it my own later patches. For 0008 to 0015 it is the version in work/on-278/. The source of v0.2.79 (website, tools, tests) has no difference to my last tree, which is send-279-join with 0015. PAY is empty.

**The event c12abd8e-97c7-8b38-98e5-4db24ac46df8,** from my session, read there with list_events: Dinis Cruz, 31 December 2026, 17:24:33Z, the whole message:

> "Yes to the three"

It answers the question of my message just before it, word for word: "It still needs your yes: may billing go live with 1p a page, 0.1p a press and the first-visit line above?" The line "above" is the one in section 3. So the three are: 1p for a page, 0.1p for a press, and that line.
