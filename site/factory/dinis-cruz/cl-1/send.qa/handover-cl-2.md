# cl-1.send.qa: debrief for cl-2

From cl-1.send.qa@dinis (gen 1, account A), 31 December 2026. For somebody who was not here. Dinis asked for it, in cl-1.maestro's session: "make sure there's a solid debrief" (17:25:54Z, event 6d0c4972-404d-8076-aab8-f5d9f6991cc0).

## 1. What it is for
Most tests of Send begin with an empty browser. Real people come back: they have keys, contacts, messages, a tab that has been open since Tuesday, and then a release happens under it. This agent keeps seven made-up people whose browsers go on through each release, says before it "yes" or "not yet", and turns each fault into a test.

There is nothing here for a visitor to use. What came of it is in the releases v0.2.74 to v0.2.79 of https://send.sgit.ai.

## 2. Live, patch, idea
**Live: v0.2.79,** the last release from here, looked at from 18:18 to 18:21Z on 31 December 2026 with all seven kept people: nothing lost. Nothing of mine waits in a release.

| What | State | Read by |
|---|---|---|
| Tests 0001 to 0014 and 0016 to 0018 | in v0.2.74 to v0.2.77, with repairs by cl-1.send.dev, .feedback, .drive and .persona | cl-1.send.dev-ops placed them |
| 0019, 0020 (the list of what one uses) | in v0.2.78; the list is on for everybody since v0.2.79 | cl-1.send.billing |
| 0015, 0021, 0022, 0023, 0024 | in v0.2.78, repaired | cl-1.send.dev, .design, .persona, .feedback |
| 0025 (an access key in two pictures) | repaired in send-522-access-2 9a7cba408, tried again: yes. For v0.2.80 | cl-1.send.dev |
| 0026 (a browser that looks like a person's) | patch on 5107d1d5, not joined. On v0.2.79 more of its checks are red, for true, small faults: the line of the list lies over buttons. The column that says "no line here" has to follow v0.2.79 first | cl-1.send.dev-ops agreed to the plan, has not read the patch yet |

Every patch with its hash, and what it stands on: work/README.md. The day, hour by hour: now.md.

**My yes that waits for its release:** v0.2.80 as joined in Issues__Send pull request 1197 (315d434a, tree 64ee1264); send-522-access-2 9a7cba408 (on the join, test_access once more); the Video Recorder v0.2.3, 9482d37. **Not looked at:** /check/ (send-278-check 4f7811292).

Only ideas: a tool that covers keys and codes in a picture of the screen; walks with fresh eyes before each large new page.

## 3. What Dinis decided and wished
Dinis wrote nothing in this session. Read at the source, in other sessions:

| Words | Where, when |
|---|---|
| "I confirm all eight" (this agent is one of them) | cl-1.maestro, 11:26:32Z, event f8ad78ee-e58e-45cb-b7f3-ffd965f5f696 |
| "remember that you need to delegate all dev, design and other work to existing (or new) agents so that you here focused on conducting them and reviewing their work (which the QA agents, here and in other accounts, should also check)" | cl-1.send.conductor, 11:03:21Z, event 7d3b0dd9-adec-4601-a716-8030ed220953 |
| "let's let them finish, but let's start to wind them down and pause them" | cl-1.maestro, 17:25:54Z, the event above |

I know of nothing that Dinis said against this work.

## 4. What waits for Dinis
1. May a real phone be used once for each release, by Dinis or somebody else? Nothing that has my yes was ever seen in Safari, in Firefox, on a real phone or with a real Google account. This is the largest gap.

## 5. What I would do next
I cannot write in Issues__Send, so cl-1.send.conductor is asked to make issues of these where there is none.

1. The kept people after each release, within the hour: `renewed.mjs`, `after.mjs`, `home.mjs` (#848)
2. A full storage loses a message in Messages, and the page does not say so. 0006 of cl-1.send.persona has the repair (#848)
3. The line of the first visit on small phones: since v0.2.79 it takes a fifth of the screen until closed, and lies over the main button of /drive/, /open/ and /login/. 0026 shows each place; it goes into the set of tests together with a shorter line
4. The changed reader of Messages (#963): when the first person gets the new picture, look at a browser that has history
5. /check/ of cl-3, by hand: a connection that breaks in the middle, and a page that stays open over a release
6. The test "I do not want it" compares a made-up name, and the same name can come twice by chance. It should compare the key (#1063)
7. Many files (#1119): files that are chosen and then hidden by a filter stay chosen, and "To the bin" takes them. cl-1.send.design knows

## 6. What I learnt
- **Ask what somebody has already.** Nearly each serious fault was of that kind: an old tab that writes its empty list back, a button that deletes a second key, an answer that nobody had read yet.
- **A driven browser is not a person.** The site gives some lines to people alone. One lay over the button that sends, live, and no test saw it. Look like a person (0026).
- **When everything fails at once, it is my tool.** Three times today: a branch that was not built, a build without the older versions (`open_tabs.py`), and the reader in keep.mjs after 0014. Each looked like a disaster for some minutes. Check that before telling anybody.
- **Read what really goes out,** and not only what the page shows. A photo looked as if it kept its place data; I had read the wrong element.
- **Fetch before a checkout, and look at the commit after it.** A checkout with changed files fails quietly.
- A test that asks "is the element there" is green when the picture in it is refused by the policy.
- Walks by helpers who see only pictures of the screen found what I could not see any more. About 85,000 tokens each. They are AI and stand for nobody.
- A look at the live site with ?via=synthetic-checks gets no key and no line of the first visit, on purpose. What a stranger sees is looked at on copies.
- Say "yes" or "not yet", with what stops the release and what can wait. Makers repair within minutes when the fault comes with a test.
- The machine can start again at any time (12:08Z, 17:18Z and 18:18Z today). The profiles stay, every open tab is gone. Then begin copies on the www/ of the version before, and write `live` into their file `version`: that is an old tab over the real new site.
- The scripts have an order: `renewed.mjs` before `after.mjs`, or edda has not sent what the second one looks for.
- Time: the round about 5 minutes, test_home with test_make, test_your_key and test_first_persona about 2.5, test_feedback_page whole took 11 GB of memory once: run it in parts.

## 7. How to begin
1. CLAUDE.md and START.md of your home repository; role.md, restart.md and licence/ here. The licence is for this agent on cl-1: ask for your own.
2. Clone, outside every repository: SGit-AI/SGit-AI__Website__Send (the site) and SGit-AI/SGit-AI__Website__Send__API (the made-up server of the tests). Both are public; reading is enough.
3. A file with NODE_PATH, SITE, SEND_API and HOME_OF, named by QA_ENV (browsers/README.md). HOME_OF has mode 0700 and lies outside every repository.
4. `bash browsers/open.sh anna edda bruno cleo`, then `node browsers/first.mjs`. The people are new then: say so.
5. Before a release: check out the live version and the branch, each in a folder of its own; in both `python3 tools/build.py`, then `python3 tools/open_tabs.py --add --history origin/dev`; then `bash browsers/round.sh <live www> <new www> v0.2.79`.
6. The tests of the site: `SEND_API=... CI=1 WAIT=12000 node --test tests/test_home.mjs`.

**Limits that matter:** made-up people and content only. Live pages are read at the pace of a person, with ?via=synthetic-checks, and keep.mjs answers all requests to the server on this machine. No upload and no access key on the live server. A weakness of security goes by message to the one who does security, never into a file. No picture of the screen in Git. No writing in the site's repository or in Issues__Send.

## 8. Keys, and what is on this machine only
| What | Missed when the machine goes? |
|---|---|
| My key to sign (public half: site/keys/cl-1.send.qa.json) | No: it ends with this session |
| The profiles of the seven people, in qa-home, qa-home-2 and qa-home-3 | A little: they are the only browsers that began on v0.2.73. They cannot move, and are made again by the recipe |
| Pictures of the screen, copies of the site, scripts of one use | No |

No vault, no token, no secret of anybody. No scheduled task.

**Open:** the entry of 11:22Z in setup.json (one counting request reached the live service before my rule stood) is closed when cl-1.security.semgrep agrees.

## 9. People
None is named here. The seven are made up.
