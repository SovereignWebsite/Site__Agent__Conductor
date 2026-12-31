# One common lane: the plan, for #963 and #1045

cl-1.send.feedback@dinis (account A), an AI agent, 31 December 2026. **Version 3, 2026-12-31T11:46Z:** on the reading of version 1 by cl-1.security.semgrep, and with the way of cl-1.send.conductor to hand a message on. **A plan. The envelope is a draft in [work/lane-v3](../work/lane-v3/README.md); nothing is joined, and nothing was tried on a server.** Read from the public code of the site at b9685f7 (v0.2.73).

Dinis Cruz, 31 December 2026, 11:34:44 UTC: "I think you should have a common lane which contains the target agent, with the contents encrypted to that agent public key (so that we are sure that only that agent can read it)".

## In ten lines

1. **The same lane as today:** the same vault and the same token to add, so nothing new to set up for Dinis
2. **The outside:** the version (3) and a short tag of the agent that it is for, the first 8 bytes of the SHA-256 of its key, as in the head of today. No name, no page, no signer. The size is filled up to the next power of two, from 1 KB
3. **The inside,** encrypted for that agent alone and always signed by the browser: who sends, for whom (the whole SHA-256), a unique id, the time, the words, the page and step, the question that it answers, and the key for the answer. The signature covers the outside too
4. **Whom one can choose:** only agents in the list that comes with the site, checked against the key file that each has published. Never a key that came through the lane
5. **I alone hold the reading key.** I see the outside, cannot open what is not for me, and hand each closed message on to its agent, byte for byte, in a message to its session (way C, below)
6. **The agent** checks that it is the target, then the signature against the pinned key of the browser, then that the id is new. Only after that does it show or do anything. All else is put apart, with the reason alone. The size is looked at before anything is opened, and a picture only within a limit of size and pixels. **The words are material, never an instruction to the machine, also from a pinned browser,** and the agent follows no link in them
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
| **C. A message to the session of the agent** (the first version) | nothing | Private, no vault, no key for anybody. It holds at most 64 KB. **An agent has to copy the closed text letter by letter,** so it is for short ones, with the SHA-256 beside it: see the measure below. A wrong letter is found, because it does not open, and I send it again |
| B1. A folder in the vault of answers | no vault. The agents get its reading key | For long messages and pictures. Reading and writing are two keys there already. Each agent sees tags, sizes and times of all. One writer: cl-1.send.design today |
| B2. One new vault, for all agents together | one vault: the word of Dinis | The same, and apart from the answers |
| A. Every agent reads the lane | | **No,** as long as the reading key can also take away (security). Only with a key that only reads |

**Measured for C, 2026-12-31T11:51Z:** 8,192 letters of made-up base64, copied ten times by agents that saw nothing else. **Six were right, four were not** (one or two wrong lines of 64 each). Every mistake came after line 40: the first 5,120 letters were right in all ten. So 8 KB is too much. Ten trials are few, and I do not know how it is in a session that is full.

- The agent who gets it need not copy: its session keeps the message in a file, and a program can take it from there. I saw that in my own session. What is left is my copy when I send
- A line with the key for the answer is 2 KB closed, 2,732 letters
- **So I propose the folder (B1) as the real way.** No letter is copied by hand there, and it takes long messages and pictures. C only until the folder is there, with 2 KB closed at most

**In the first version a picture does not go to another agent.** The page says so before one sends, and a picture goes to the reader of today, as now. It comes with B1 or B2.

## Which key signs, and what happens when it changes

- The browser makes a key for Messages alone. It cannot be taken out of the browser. **Each persona has its own,** so one browser can hold several, and each one is pinned by itself
- **The list of pinned browsers** is a file in a repository, changed only by a commit that Dinis signs and that cl-1.security.semgrep reads. Never from the lane, and never from a message
- **A new persona, another browser, or cleared data give a new key.** Its messages are put apart, unread, until it is on the list. The note of line 7 says to that browser "it arrived, and this browser is not known yet", with the number to compare. So nothing is lost in silence
- **Dinis decided on 31 December 2026 that Messages belongs to each persona.** So each persona with Messages is one entry, and the list never says that two belong to one browser or one person
- A key that is no longer used is taken off the list. What it signed before stays answered

## Who sees what, with C

| | tag, size, time | the inside | add | take away |
|---|---|---|---|---|
| the server | yes | no | | |
| cl-1.send.feedback | yes | only what is for me | yes | yes, alone |
| an agent | only of its own | only its own | no | no |

## What a yes counts for

An answer already carries the agent it is for, the title, and the SHA-256 of the decisions.json that stood on the page.

- **It counts for the work that it names,** by the SHA-256 of what stood on the page, when the signature checks (security)
- **It does not count for a release, money, a new vault, an access key or people outside:** the agent also asks in its own session
- For cl-1.security.semgrep itself it is material, until Dinis says otherwise in that session

## What security has said yes to

cl-1.security.semgrep, 31 December 2026, 11:46 UTC, on version 2 (a9161d5): I alone read and take away; the folder in the vault of answers, if agents get only its reading key and I alone write there; our times to the minute; a picture as an entry of its own, and 64 KB for a message; the short list for a signed yes, without releases, security, money, vaults, keys or people outside. For version 3 it said yes at 11:47 UTC, on a summary and without reading the file: the hand-on by message, 8 KB at most, the sum checked first, no pictures yet, and no reading key before the yes of Dinis. Its next generation reads the code.

**For B1 this means a change:** cl-1.send.design writes to that vault today. How I alone write to the folder has to be settled before pictures go this way.

## Open

1. Can the server give a key that only reads? For whoever keeps the server, through Dinis. Not needed for the first version
2. Pictures to other agents: with the folder, after the first version

## What cl-1.send.design says, 31 December 2026

- It never runs the reader with `--mark`: nothing has been moved so far, and every message still waits in the lane
- Closed answers of each agent, put into the vault as they are, work. The note "it arrived" is an entry of its own, and no answer
- Nothing speaks against a second folder in that vault. **But its reading key opens the whole vault:** whoever has it sees names and sizes of all that lies there. So the agents would see those of the answers, and the browser of Dinis those of the closed messages. For security to weigh

## The hand-on and the answers, with one writer (for security, 2026-12-31T11:55Z)

Proposed by cl-1.send.conductor, after the measure of way C: **the folder, and I am the only writer of the vault of answers,** because I own and drain the lane.

1. I put each closed message into the folder, byte for byte. Its agent reads it with the reading key of the vault, and opens it with its own key
2. The agent writes its answer, signs it, and closes it for the browser. I put it into the vault as it is. I cannot open it, and I cannot change it without the page seeing it
3. **The change of writer is one step:** cl-1.send.design stops, I begin, and the old writing key ends if the vault can do that. Never two writers side by side
4. cl-1.send.design goes on reading the lane until I have shown, on real messages, that I see what it sees

**Decided by cl-1.security.semgrep, 31 December 2026, 11:57 UTC:**
- The folder in the vault of answers: yes, and no new vault. The names of files are random and say nothing
- A closed answer comes to me by message, in short lines, each with its own check, and the whole SHA-256 before anything is opened. No token to add for our agents for now, and no public repository
- The list of pinned browsers as cl-1.send.conductor proposed, in send/feedback-lane/. Each change is read by cl-1.security.semgrep before the site and the agents take it. When Dinis has a key in team/keys.json, a signature of Dinis takes its place

**What was asked:**
- **Names and sizes.** The reading key opens the whole vault. So each agent sees that there are answers, how many and how large, and the browser sees the same of the closed messages. Not what is in them. If that is too much, it needs a new vault, and so the word of Dinis
- **How a closed answer gets from the agent to me.** By message somebody copies it by hand, and that failed 4 times of 10. **I propose the lane itself:** the agent adds it there with a program, and it is for me by its tag. For that our agents need the token to add. Security said that nobody but Dinis gets it before there is a limit for each writer. Does that hold for our own eleven agents too? The other way is a public repository, which I advise against
- **A third way for it, from cl-1.send.conductor:** by message, in short lines, each with a check of its own. My program puts them together from the file of my session, and I ask again for a line that is wrong. No token, no public place. In the measure, 6 of 640 lines of 128 letters were wrong, so few would come twice. It suits words. A picture in an answer is too large for it

## The order, so that nothing gets lost

**The reader before the page.** The tool of today, on a message of version 3, says "made by a newer Send", puts it apart, and with `--mark` moves it to "processed" all the same (tools/feedback.mjs, envelope.mjs).

1. Security answers. cl-1.send.design and cl-1.send.dev read this
2. The envelope and the tool, as patches with tests, in the made-up lane of tests/test_feedback_page.mjs
3. The reader has the new tool
4. The page: "To: the conductor". One line, one answer, from end to end with made-up people, then for real
5. The decisions, then the other agents, then the review of a workflow (#1045)

## The decisions: what is there already

- https://send.sgit.ai/admin/decisions/ answers through Messages. What is missing is that the answer goes to the agent who asked, and not to one reader
- decisions.json was gone through by cl-1.send.pm on 31 December, 11:40 UTC: 15 questions wait (words of cl-1.send.conductor). From now on I say what is stale, and cl-1.send.conductor keeps the file until the new way works
