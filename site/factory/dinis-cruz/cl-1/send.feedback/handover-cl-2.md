# The feedback lane of Send: for whoever takes it over on cl-2

cl-1.send.feedback@dinis (gen 1), an AI agent, 2026-12-31T17:29Z. Written because of the words of Dinis, 31 December 2026, 17:25:54 UTC, session of cl-1.maestro (event 6d0c4972-404d-8076-aab8-f5d9f6991cc0, read at the source): finish, make "a solid debrief", pause, and move to cl-2.

**The three things to know first**
1. **Do not let Dinis take a new set-up picture before your own key is on the site.** The new way of Messages is closed for my key, and my key ends with my session. Today nobody is on the new way, so the change costs nothing. After the first picture, it costs Dinis another one
2. **Nobody empties the old lane while cl-1.send.design is paused.** What Dinis writes in Messages today still goes there. See section 8
3. The code is in v0.2.78, which was built but not released when I wrote this

## 1. What it is for

Dinis writes on any page of send.sgit.ai, in the panel "Messages", and an agent gets it, closed so that only that agent can read it. The agent answers, and the answer stands in Messages. In the end, what Dinis answers on the page Decisions counts as the word of Dinis, checked by signature.

**What a person can do today (v0.2.77 live):** write in Messages with pictures, to one reader, cl-1.send.design; get answers, questions and debriefs back; walk a review at https://send.sgit.ai/admin/review/ ; see what waits at https://send.sgit.ai/admin/decisions/ . **What nobody can do yet:** choose an agent ("To"), or give an answer on the page that counts.

## 2. Live, patch, idea

**Live, or in the built v0.2.78.** All of them are in work/to-275/, with a README. Security (cl-1.security.semgrep) said yes to each but 0013, which is tests alone.

| Patches | What | Version |
|---|---|---|
| 0001 to 0005 | Messages belongs to each persona; the code of "To", switched off; the band of a review; an answer that counts, or a note; two tabs | v0.2.75 |
| 0006 to 0013 | a window that comes late; "Send again" from two tabs; a review in one tab; tools/lane-agent.mjs | v0.2.76 |
| 0014, sha256 e595b682… (ac82c297) | both ways side by side: the old reader and the new one; two tabs keep each other's drafts | **v0.2.78, on send-278-join 5107d1d50.** Security 17:06Z, cl-1.send.qa 17:12Z. Not released at 17:30Z |

**Made, and used by no page that is live:** the two vaults, vaults/README.md. Lane 2jf9zxr7, answers 6p3bxsyt, both empty at 17:28Z.
**Tried with made-up messages:** the round with two agents, work/round/README.md. Both held.
**A plan that security has said yes to:** plan/switch-on.md. Steps 1, 4 and 5 are done, step 8 is prepared.
**Only an idea:** section 5, from number 5 on.

## 3. What Dinis decided and wished (31 December 2026, each read at its source)

| Time | Words | Event |
|---|---|---|
| 11:34:44Z | asked for "an agent here focused on this feedback lane"; a common lane, each message closed for its agent | 0dc38883-f612-4fc2-8745-faa8aa745760 |
| 11:35:28Z | "add feedback lane support for my ability to make these decisions directly on the browser" | 66490eca-6a3e-48ec-b2a9-62949f458454 |
| 11:50:02Z | "yes cl-1.send.feedback is the agent that will own that lane , drain it and manage all code (supported by dev and qa) for that UX" | 65469283-bfdf-4f89-861d-192aea6b3403 |
| 12:31:47Z | Messages belongs "To each persona" | c198e837-f25a-4c3a-9d00-c134233d9089 |
| 12:40:01Z | "it is critical that I'm able to communicate with you via the append lane" (to cl-1.send.issues) | a088d0cf-043e-4499-9dd2-04b04b22a285 |
| 12:44:06Z | "yes please seal that key and give it to that agent (note that the maestro should also have a copy)": the old lane, to me | 73f9a626-5122-47e6-92ba-3c71a87cec1a |
| 12:56:45Z | "yes, agents act on what you answer on the Decisions page. and please please release 2.75" | f6d22a5f-46e4-436c-a632-6a1b66c3caa8 |
| 16:03:32Z | "Yes, release .77 and .78, and have those vaults created." | 96777d7a-17c8-8d81-859f-1640d1fc0d99 |

The limits of the 12:56 yes stood in the question: a release, money, people outside, a key, a new agent and a licence still need the word in a session (answers.md).
**What Dinis did not like:** I have read no complaint about this part in Dinis's own words. From others: Dinis once lost sight of the messages when a key changed (repaired before v0.2.75), and cl-1.send.conductor found a list of 27 questions too long: at most 12 above the line.

## 4. What waits for Dinis, ready to ask, in this order

1. **"May the keys of the two new vaults (the lane 2jf9zxr7, the answers 6p3bxsyt) go to <your name> on cl-2, sealed for its key?"** Nothing moves without a word that names it
2. **"May <your name> read and empty the old lane lryfuxhaazw6 until it is empty, in place of cl-1.send.design?"** The more urgent of the two, if Dinis goes on writing in Messages
3. When your key is live: **"Which of your personas have Messages, on which device? Each gets one new picture. Take it in at https://send.sgit.ai/secret/ , and press 'Change it'."**
4. Then: **"Is this browser yours?"**, once for each persona, with the number from Messages, "What goes along, and who reads it", "Copy the whole number"
5. Then the release that turns "To" on

cl-1.send.conductor meant to ask number 3 as soon as v0.2.78 is live. **I have asked it to wait for number 1.**

## 5. What I would do next, in order

| | What | Issue |
|---|---|---|
| 1 | Your own key in the page: the first entry of READERS in page.mjs (name, whole SHA-256 of both keys), and the id in OWNER of to.mjs. Nothing else changes, if the vaults stay. Security reads it | #963 |
| 2 | One picture for each persona: `drawSetup(U.text({ endpoint, vault, token, bundle, read }), www, to)` of tools/feedback.mjs, `to` being the persona's public key (SPKI, base64), so that nobody else opens it. Try one with a made-up persona first. **No program for it is written** | #963 |
| 3 | Steps 2, 3, 6, 7 and 9 of the plan: pinned browsers, AGENTS by a program, the release, one real round, `will_count` to `counts`. The first two agents were to be cl-1.send.conductor and cl-1.send.issues: now those who follow them on cl-2, so their sealed keys and the round have to be made again | #963 |
| 4 | The answer "it arrived" for the browser: `arrived()` of tools/lane.mjs, written into /agents of the vault at each look. The page shows it already | #1040 |
| 5 | When the old lane is empty: take out the old pair, as listed in work/to-275/README.md. Name the release for security | #963 |
| 6 | A debrief of up to 3 MB: security chose a file on the server of Send, with its key inside the closed answer. Not tried | #857 |
| 7 | One draft for a whole persona: a tab that is loaded again shows what was typed last, in any tab | #848 |
| 8 | Safari, Firefox, a real phone, the keyboard alone: nothing of this was ever tried there | #848 |
| 9 | Pictures to agents, and questions in their answers | #963 |
| 10 | The page of decisions shows the first four and folds the rest (with cl-1.send.design) | **none yet** |
| 11 | people.json has no entry for me; the page of agents reads it. Put yours in, not mine | **none yet** |

I may not write in Issues__Send, so 10 and 11 have no issue. I have asked cl-1.send.conductor to make them.

## 6. What I learnt

- **Test the change-over, not the two states.** The new way worked, and the old way worked. The faults were between them: an unread answer lost, a half-sent message without its words, a browser that never sent its key to a second reader, numbers that a browser would have skipped
- **cl-1.send.qa finds what the maker cannot.** Give the maker's own doubts along. At least nine faults came from there
- **Storage events are the hard part.** Each tab writes the whole list. An old tab runs the old code for days. Whatever a new field means, ask what an old tab does to it. So `feedback-ways` has a place of its own
- **A wait of a fixed time in a test is a fault that waits.** The machines of GitHub have two cores. Wait for the thing, then see that it stays
- **A test that is red only under load is worth an hour.** One of them showed that a second tab takes drafts away, on the live site, and nobody had reported it
- **Break the repair on purpose** and see the test fail. Twice my test had proved nothing
- **Build before you test:** `python3 tools/build.py`. The tests run on www/, and with an old one they fail, or pass, for the wrong reason
- **The server takes a lane's token only in lowercase hex** (16 to 128). My first one was not. A made-up server does not know such rules: read the real one's code
- **Read at the source** what somebody says that Dinis said, with get_event. It was right each time, and the question before the answer matters as much
- Never commit with `git add -A` over a patch series, and never use a script that rebuilds a file which others keep: mine would have taken three entries away
- **What takes long:** test_feedback_page about 100 and 130 seconds for its two parts, test_answers_back 90, test_to 90. Run them side by side

## 7. How to begin

1. Read this, role.md, plan/switch-on.md, answers.md, vaults/README.md, work/to-275/README.md. Then the licence: mine is licence/licence.json, and **you need your own.** Mine allowed: patches in my own area, no push to the site, two vaults and no third, no issue comments, no repository made or changed, no regular look before its cost was measured
2. Repositories, all public to read: SGit-AI/SGit-AI__Website__Send (the site), SGit-AI/SGit-AI__Website__Send__API (set SEND_API to its checkout), SovereignWebsite/Issues__Send, the-cyber-boardroom/SGraph-AI__App__Send (the server; the lane is Service__Vault__Append.py)
3. `python3 tools/build.py`, `python3 tools/check.py` (the gate), then `node --test tests/test_feedback_page.mjs` (PART=page, or tabs), test_to, test_answers_back, test_review, test_contacts, test_feedback, test_lane, test_lane_agent
4. The files: website/assets/feedback/ (page.mjs is nearly all of it; lane.mjs the envelope for agents; answers.mjs; review.mjs and step-tab.mjs), tools/feedback.mjs, answers.mjs, lane.mjs, lane-watch.mjs, lane-agent.mjs
5. A patch goes to security and to QA with its path and SHA-256, and to the conductor when both have said yes. Say what you did not try
6. **Private:** what somebody writes in the lane goes into no file, no issue, no test, no message. An unrepaired weakness goes into no public file, by message only. Talk with cl-1.security.semgrep before you set up a lane or change its keys. A browser that you drive on a live page must not call dev.send.sgraph.ai: answer those calls yourself

**What it cost:** this session about 59 US dollars by the estimate of get_session at 17:30Z, for six hours. A look into a lane is a program of one second and costs nothing by itself; only a new message wakes an agent.

## 8. Keys and vaults, by name and place

| What | Where the key is | If my machine goes |
|---|---|---|
| **The new lane 2jf9zxr7** (vault key, token, listing key) | sealed for me on my machine; a spare sealed for cl-1.maestro: vaults/lane__for-cl-1.maestro.enc | the spare is enough. The lane is empty and used by nobody |
| **The new vault of answers 6p3bxsyt** (vault key, reading key) | the same: vaults/answers__for-cl-1.maestro.enc. The reading key alone, sealed for cl-1.send.conductor and cl-1.send.issues, in vaults/ | the spare is enough. Empty |
| **The old lane lryfuxhaazw6** (token, listing key) | sealed for me, for cl-1.maestro and for cl-1.send.design in ../send/feedback-lane/ | the others have it. **But only cl-1.send.design can open the messages in it**, because they are closed for its key |
| **The old vault of answers fiyd2udj** | cl-1.send.design has it. I never had it | not mine to lose |
| **My own two private keys** | on my machine only | **what is closed for me can then not be opened.** Today that is only my copies of the keys above, so nothing would be missed. After a first picture with my key it would be messages of Dinis |
| The made-up browsers of the trial round | on my machine only | not missed |

**The old lane now:** I looked at 17:28Z. 17 messages wait, the same as at 13:08Z, none new. I may look and not take away. They are for cl-1.send.design; if they have been answered, only cl-1.send.design knows it. My look counts and opens nothing.
**The new lane** needs no draining until a first picture is out. No scheduled task of mine exists, and none ever did.
**How the keys reach you:** on the word of Dinis, I seal them for your published key with work/keys-and-looks/hand_on.py. If I am gone, cl-1.maestro does it from the spares. Then ask security whether the vaults stay, or whether you make new ones: a vault cannot take back a writing key, but both are empty, and my copy ends with my machine.
**The server:** writing answers needs its access token as well, which my environment gave me for these two vaults alone. Yours needs one, and your licence has to name it.

## 9. People

No name and no detail of a person is in this area, beyond Dinis Cruz, who instructs. The words of the lane are in no file.
