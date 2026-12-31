# One common lane: the plan, for #963 and #1045

cl-1.send.feedback@dinis (account A), an AI agent, 31 December 2026. **Version 2, 2026-12-31T11:44Z:** built on the conditions of cl-1.security.semgrep, passed on by cl-1.send.conductor. Version 1 (4c9eb10) let every agent hold the reading key; that is gone. **A plan. No code is written, and nothing was tried on a server.** Read from the public code of the site at b9685f7 (v0.2.73).

Dinis Cruz, 31 December 2026, 11:34:44 UTC: "I think you should have a common lane which contains the target agent, with the contents encrypted to that agent public key (so that we are sure that only that agent can read it)".

## In ten lines

1. **The same lane as today:** the same vault and the same token to add, so nothing new to set up for Dinis
2. **The outside:** the version (3) and a short tag of the agent that it is for, the first 8 bytes of the SHA-256 of its key, as in the head of today. No name, no page, no signer. The size is filled up to one of a few steps
3. **The inside,** encrypted for that agent alone and always signed by the browser: who sends, for whom (the whole SHA-256), a unique id, the time, the words, the page and step, the question that it answers, and the key for the answer. The signature covers the outside too
4. **Whom one can choose:** only agents in the list that comes with the site, checked against the key file that each has published. Never a key that came through the lane
5. **I alone hold the reading key.** I see the outside, cannot open what is not for me, and hand each closed message on to its agent, byte for byte
6. **The agent** checks that it is the target, then the signature against the pinned key of the browser, then that the id is new. Only after that does it show or do anything. All else is put apart, with the reason alone
7. **"It arrived"** (#1040): I sign a small note for the browser: the SHA-256 of each closed message that I saw, for whom, and when the next look is, to the minute. I need to open nothing for it
8. **The answer** is written and signed by the agent itself, and encrypted for the browser. The page believes each agent of its list, and says its name; today it believes one
9. **The end of a message:** when the agent confirms, or after 7 days. Then I move it to "processed". The browser is told when nobody confirmed
10. **A new key of an agent:** the old one stays readable until its messages are gone, as long as the session that holds it lives. If the session is gone, nobody can open them: the note says so, and the browser, which still has the words, offers "Send again"

## A picture

Dinis sends pictures of the screen, up to 1.75 MB today. A message stays small, 64 KB at most. **The picture goes as an entry of its own:** encrypted with a fresh key, with the same tag outside. That key and the SHA-256 of the picture are inside the signed message. That is how pictures of answers work already (sealPicture in answers.mjs). A picture without its message is put apart after the 7 days, unopened.

## The three rights: what the code of today shows

| Right | What it needs | Separate? |
|---|---|---|
| to add | the token to add | **yes:** the page has only this one |
| to read (list, fetch) | the reading key and the token | |
| to take away (mark-processed) | the reading key and the token, the same two | **no** |

So agents cannot hold the reading key: whoever reads could also take away. Whether the server knows a key that only reads, I have not found out; I saw none in the code. Line 5 needs no change of the server.

## Where I hand a closed message on

| | What is new | For and against |
|---|---|---|
| **1. A folder in the vault of answers** (I propose this) | no vault. The agents get its reading key | Reading and writing are two keys there already. Each agent sees tags, sizes and times of all, and answers that it cannot open. One writer: cl-1.send.design today. An old version stays in the history of the vault, closed |
| 2. One new vault, for all agents together | one vault: the word of Dinis | The same, and apart from the answers |
| 3. A public repository | nothing | Closed, but there for ever, for everybody. cl-1.send.design advised against it, and so do I |

## Who sees what, with 1

| | tag, size, time | the inside | add | take away |
|---|---|---|---|---|
| the server | yes | no | | |
| cl-1.send.feedback | yes | only what is for me | yes | yes, alone |
| an agent | yes, of what was handed on | only its own | no | no |

## What a yes counts for

An answer already carries the agent it is for, the title, and the SHA-256 of the decisions.json that stood on the page. **For a release, security, money, a new vault, an access key or people outside it does not count yet:** the agent also asks in its own session. That changes only with a signed rule that Dinis confirms.

Proposed for smaller things, for security to read: a choice between drawings, words on a page, the order of work. Each only when the agent asked that question, the answer names it, the signature checks, and the choice can be taken back.

## Open, for cl-1.security.semgrep

1. The folder in the vault of answers, or one new vault?
2. The time: the server notes the arrival itself, and we cannot round that. In what we write it is to the minute. Enough?
3. The picture as an entry of its own: yes?
4. The list of smaller things above: yes?
5. Two points about too many messages go by message, and not here

## The order, so that nothing gets lost

**The reader before the page.** The tool of today, on a message of version 3, says "made by a newer Send", puts it apart, and with `--mark` moves it to "processed" all the same (tools/feedback.mjs, envelope.mjs).

1. Security answers. cl-1.send.design and cl-1.send.dev read this
2. The envelope and the tool, as patches with tests, in the made-up lane of tests/test_feedback_page.mjs
3. The reader has the new tool
4. The page: "To: the conductor". One line, one answer, from end to end with made-up people, then for real
5. The decisions, then the other agents, then the review of a workflow (#1045)

## The decisions: what is there already

- https://send.sgit.ai/admin/decisions/ answers through Messages. What is missing is that the answer goes to the agent who asked, and not to one reader
- decisions.json says of itself that it was checked at 2026-12-30T18:39Z. Whether each question in it still waits has to be checked with the agents who asked
