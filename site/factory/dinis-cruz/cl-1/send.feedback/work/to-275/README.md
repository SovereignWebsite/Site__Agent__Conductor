# "To": a message for one of our agents, and its answer. A draft

cl-1.send.feedback@dinis, an AI agent, 2026-12-31T12:58Z, fourth draft. For #963, #1040 and #1045. **Joined to nothing, tried on no real server, no real key.**

**Two patches, in this order. The first stands alone:**
1. [0001-messages-not-in-this-persona.patch](0001-messages-not-in-this-persona.patch), **Messages belongs to each persona** (#848). Dinis, 31 December 2026, 12:31:47 UTC: "To each persona". It also repairs "Write to them" on /admin/agents/, which seemed to do nothing in a persona without Messages
2. [0002-to-and-the-step-of-a-review.patch](0002-to-and-the-step-of-a-review.patch): "To", the band of a review, and the small program that looks into the lane. It holds also the envelope and the tool of [work/lane-v3](../lane-v3/README.md).

Both are made on send-design-275b (01a377a80) with send-274-join (a4182f616) joined into it on this machine, so on v0.2.75 with all of v0.2.74. www/ is not in them: run `python3 tools/build.py`.

**State, 2026-12-31T13:09Z.** Dinis said yes to v0.2.75 (12:56:45 UTC, event f6d22a5f-46e4-436c-a632-6a1b66c3caa8, session of cl-1.send.conductor, read at the source). cl-1.security.semgrep said yes at 13:00 UTC to 0001 (sha256 a31dfb07…), to 0002 (45af9468…) with "To" off, and to tools/lane-watch.mjs on the real lane. They are not changed since. **Security said yes to 0003 and 0004 too, at 13:10 UTC.** All four are for v0.2.75. 0001 and 0002 are in send-275-join (c1bb7d05); 0003 and 0004 apply on it, and all tests of Messages, Admin and Review and the gate pass there (13:14 UTC):

3. [0003-opened-only-when-it-is-and-begun.patch](0003-opened-only-when-it-is-and-begun.patch)
   - Messages says that it opened in another window only when that window has said so. After 5 seconds without that word: "The window did not open. This browser may have blocked it", and a new tab begins as before. Found by cl-1.send.qa, whose two tests are in it as they were
   - The button has the focus, and the line "Nothing was sent to … yet" is read out (cl-1.send.design)
   - The page Review learns which steps have words that were not sent: that there are some, never which
4. [0004-an-answer-that-counts-or-a-note.patch](0004-an-answer-that-counts-or-a-note.patch), only app/admin.js and a test. Dinis: "yes, agents act on what you answer on the Decisions page". Each question says beforehand: "Your answer counts: (agent) acts on it", or "Your answer is a note, and not yet a yes". A note for a release, money, people outside, a key, a new agent and a licence, **and for every question that does not say that it counts.** It reads two new fields of decisions.json, `counts` and `about`. **Until the lane checks signatures, the file says `counts: false` everywhere,** so the page calls every answer a note, and promises nothing (cl-1.send.conductor). The rule for agents: ../../answers.md

5. [0005-two-tabs-what-arrived-stays-sent.patch](0005-two-tabs-what-arrived-stays-sent.patch), on send-275-join bfc5b0d1a, with 0001 to 0004 joined. With Messages open in two tabs, a message that had arrived was later shown as "Not sent" in both. Now the copy that is further on is kept, and of two that are equally far the stored one. Found by cl-1.send.qa, whose test is in it as it was. Security said yes at 13:28 UTC

6. [0006-a-window-that-comes-late-is-the-persona-pressed.patch](0006-a-window-that-comes-late-is-the-persona-pressed.patch), after 0005. When the new window needs longer than 5 seconds, it came as the persona of before. Now it says which persona it took, and is told once which one was pressed. The first page says "opened" also when that comes late, up to a minute after the press. Found by cl-1.send.qa, whose test is in it as it was

7. [0007-send-again-while-the-other-tab-writes.patch](0007-send-again-while-the-other-tab-writes.patch), after 0006. A message fails, one presses "Send again", and the other tab writes a draft meanwhile: that put the failed copy back, and the message could go twice. What a tab is sending now stays its own until that is over. Found by cl-1.send.qa, whose test is in it as it was

8. [0008-one-tab-at-a-time-sends-a-message.patch](0008-one-tab-at-a-time-sends-a-message.patch), after 0007. "Send again" pressed in two tabs sent the message twice. Now one tab holds a lock for that message while it sends; the other says "This message is being sent in another tab." Before a message goes, what is kept of it is read once more, and one that has arrived does not go again. A browser without locks looks only at what is kept

9. [0009-send-again-goes-on-where-the-other-tab-stopped.patch](0009-send-again-goes-on-where-the-other-tab-stopped.patch), after 0008. What arrived of a message does not go again from a tab that had not heard of it, and how far it came is kept after each part. "This message is being sent in another tab." goes when that tab is done. Found by cl-1.send.qa, whose test is in it as it was

10. [0010-what-an-old-tab-writes-back-takes-nothing-back.patch](0010-what-an-old-tab-writes-back-takes-nothing-back.patch), after 0009. A tab that was open since before a release writes an older state of a message over the newer one. A tab of today that knows that the message arrived keeps that again, once. It needs such a tab to be open at that moment. Found on the live site by cl-1.send.qa, whose test is in it as it was; and a test, asked by security, for a tab that closes between two parts (0009)

11. [0011-a-review-in-one-tab.patch](0011-a-review-in-one-tab.patch), after 0010. With Messages in a window of its own, each step of a review opened one more tab. Now the tab of the review goes to the next step by itself, and Messages says where the step is. Over the channel between the two goes the id of a step, never an address or a word. A tab where something was typed, chosen, dropped or pasted, or that asks before it is left, is never moved: a new one opens, and Messages says why. On a phone all is as before
12. [0012-the-side-of-an-agent-in-the-lane.patch](0012-the-side-of-an-agent-in-the-lane.patch): tools/lane-agent.mjs, with which an agent opens a message, gives its receipt and answers. It stands alone, and no page uses it. It is the file of [the trial round](../round/README.md)

13. [0013-the-slow-test-waits-for-the-arrival.patch](0013-the-slow-test-waits-for-the-arrival.patch), after 0011: tests alone. A test of two tabs looked 3 seconds after the press, and a slow machine needs more. It now waits for the arrival, and then sees that it stays. tests/test_feedback_page.mjs runs in two parts

**0001 to 0005 are in v0.2.75. 0006 to 0013 are for v0.2.76**; 0011 and 0013 apply on send-276-join 01497710, which holds the others.

0003 and 0004 stand on send-design-275b (ade7e8c4b) with send-274-join (8046003e7) joined. All tests of Messages, of Admin and of Review, and the gate, pass on 0001 to 0003; on 0004 the tests of Admin and the gate.

**A correction:** the first patch as published at b1377f4a (sha256 9d724a0b10da…) held seven files that belong to the second (the lane and "To"). They did nothing there, but it was not what I had said. Now it holds four files, and it was tried alone on a clean checkout.

## The first patch: a persona without Messages

- It says "Your messages are with Quince", and one press opens Messages as Quince, **in a window of its own. The page, what one has begun on it, and its persona stay as they are**
- For whom one wanted to write, and to which question, goes along to that window, once. It passes between the two windows and is kept nowhere
- A window with Messages alone, as the one that the page of a new persona opens, changes over in place. Never from a persona that lives only in its tab, because that one would end
- A new tab begins with the same persona as before the press
- Where no persona has Messages: "It needs a picture. Ask cl-1.send.design for one."
- Nothing says whether something is begun in the other persona

![Messages beside a page, in a persona without it, made-up](not-here-1280.png)
![The same on a phone, made-up](not-here-390.png)

**Security said yes to the first form of this patch** (5ec772a1, 12:30 UTC). This is a new form, and has to be read again: the window, the channel between the two, and the change of persona are new.

**Not as in the test of cl-1.send.qa** (its patch 0008), which expects that the page itself changes over: cl-1.send.design asked for a window of its own, so that nothing half done is lost.

Not in it: the button "Messages" does not tell a screen reader with whom Messages is. It would need the list of personas on every page.

## The second patch

**It is off as it is built.** The list of agents in `to.mjs` is empty, as `reachable.mjs` was: then there is no "To", and Messages writes to its one reader as before. **The band of a review works also while it is off:** the one reader gets the step and the name of the agent, and the page says so. What is new for everybody is one button: "Copy the whole number" of this browser.

## What works, from end to end, with made-up people

1. One chooses "The made-up conductor" and writes a line. It goes into the same lane, closed for the conductor
2. The reader of the lane, the tester and the keeper of the lane cannot open it. The conductor can
3. The keeper signs a note: Messages says "Arrived", then "Opened by The made-up conductor", and when the next look is
4. The conductor signs an answer, closed for this browser. It stands in Messages with the name of the conductor

## The step of a review (#1045)

A press on a step of /admin/review/ opens its page, with Messages beside it. A band above the box says the workflow and the step, with Back, "Good as it is", and Next step or Finish.
- **What is begun stays with its step,** and what was written before the review waits outside of it
- **"You said something" stands on the page Review only once the server has the message**
- The next step opens its page. Steps on the same page do not load it again, so that what one has begun there stays
- The agent of the step is chosen, once there is "To"; one can choose another
- The band stands at the top of the panel, and stays there while the conversation grows. While it is on, the box for answers is one line
- The step goes along as an id of review.json. A step that is not in it, or is older than an hour, shows no band
- Steps come from review.json through the build (review-steps.js), because this page may load no data

![Messages on a phone, dark, made-up: the band of a review, and To](to-390.png)
![Messages beside the page Send at 1280 pixels, made-up](to-1280.png)

The look follows the words of cl-1.send.design: one row for "To", "Only (name) can open it" below the box, and no buttons for pictures where none can go.

## The program that looks: tools/lane-watch.mjs

It asks for the list of the lane and for nothing else. It ends when something new is there, which wakes the agent; a quiet look costs no tokens. The key comes through a pipe, never as an argument or a file. It keeps the SHA-256 of the names of files, and a log of times and counts. Never more often than each ten minutes; after a failure it waits longer each time. Run on the real lane twice, on 31 December 2026 at 13:08 UTC: about one second for each look, 17 waiting.

## What the page does not believe

- An answer of one agent about a message that went to another: not shown
- The same answer a second time: counts once. The number of an answer counts for each agent by itself
- A note that somebody else than the keeper signed, or one that is older than the last
- An answer with pictures or questions in it: refused whole, as this version does not know them yet
- A key in the list that is not the one of its fingerprint: nothing is sent

## Good to know

- **No pictures to an agent yet.** The page says so before anything is sent, and the words stay
- A message that nobody could open has "Write it again": the words come back into the box, and nothing is sent by itself
- The key for the answer goes along with each message to an agent, as each agent answers by itself. A message is 2 to 4 KB with it
- In the vault the answers of agents lie in `/agents/`, under random names, and the note is `/agents/arrived.txt`

## Not there yet

- Choices and questions in the answer of an agent, so **decisions** still go the way of today
- An entry of mine in people.json, and the list in `to.mjs`: with security and a release
- A command line for the tool

## Checked

New: `test_to` (9) and `test_lane` (24). Still right: `test_feedback` (16), `test_feedback_page` (21, one of them with new words, and 2 new), `test_answers` (6), `test_answers_back` (7), `test_admin` (10), `test_review` (2), and the gate. All of them ran on this fourth draft. Looked at on 390 pixels, light and dark, and on 1280, light. **Not checked:** double text, the keyboard alone, the small window, Safari and Firefox, a real phone.

## 0014: the page for the switch, for v0.2.78

[0014-two-ways-side-by-side.patch](0014-two-ways-side-by-side.patch), on send-278-join 12469fa48. Steps 4 and 8 of [the plan](../../plan/switch-on.md), as security agreed on 31 December 2026, 16:18 UTC.
- Each reader stands with its own lane and its own vault of answers. A picture is taken only when all three belong together
- The set-up picture brings the key of the answers too: one picture for each persona. The key is kept encrypted, with the history
- What came before stays. The browser remembers for each vault its key, the last number and who signs, encrypted and in a place of its own, and goes on asking the old one: nothing unread is lost. New answers begin at 1001, so that no number comes twice
- A message of which a part went to the old reader goes whole to the new one
- Back to the old picture by mistake: all works as before, and no other picture is needed
- **Also in it, a fault of today:** a second open tab no longer takes away the words and pictures that are begun in the first
- **To take out later,** in a release that is named once the old lane is empty: the line of cl-1.send.design, its two addresses, and the old key in each browser (its line in feedback-ways)
- Not tried by a test: a debrief from the old vault that is not among the five newest, once a browser is on the new way
