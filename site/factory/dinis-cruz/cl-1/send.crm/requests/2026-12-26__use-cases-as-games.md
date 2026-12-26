# Use cases that one can play, and the first one: the Boardroom

Asked by Dinis Cruz, by voice, in cl-1.send.crm@dinis's session, 26 December 2026, after 16:58 UTC. His words, shortened:

> the cyber boardroom is about creating materials for board members to consume, to explain concepts to board members, to give debriefs to board members, and to provide that translation to multiple board members. So I think we can have a whole section here, maybe called use cases [...] that probably can even go on a separate GitHub repo

> imagine a scenario where you have almost like a dashboard, almost like a situation room, and we can drag and drop the images, and the images contain briefings, presentations, infographics, and we allow each of the members to respond, so kind of like a game [...] imagine levels [...] the first thing you need to do is swap the keys

> create as an issue and ask ChatGPT and the other agents to go to town on the visualization and the animations here

> explain the different messages for different cultures, and even have, for example, information that can only be seen by some members

> if you worry about cybersecurity, you need to start protecting how you receive information. And we can help with that.

## What exists now

**A first version that can be played:** https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send.crm/boardroom/

A new head of security at Thistlewood Retail, the invented company of [the Thistlewood twin](https://newsroom.sgit.ai/articles/inside-the-thistlewood-twin.html), briefs four people on a board. The figures are those of the twin. The view of the job is that of [If I were a CISO today](https://newsroom.sgit.ai/articles/if-i-were-a-ciso-today.html).

| Level | You do | It teaches |
|---|---|---|
| 1. Swap keys | give five key cards to four people. Two say "Tom" | compare the number. A name proves nothing |
| 2. Brief them | the same strategy, as a decision, as figures, as duties, and in Portuguese | one truth, said for each |
| 3. Hand it over | the company secretary carries the pictures and cannot open them | who carries need not be able to read |
| 4. Only some | a message for two of them, on the wall, in front of everybody | the picture may be public, the message is not |
| 5. Decide | open the answers, spend £250,000, sign it | nobody outside saw any of it |

**It is no mock-up.** The keys (RSA 4096), the signed cards, the signed messages and the drawings are made and read by the code of send.sgit.ai, in the tab. The wrong person really cannot open a picture. Nothing is sent. Played from start to end by a script, by dragging at 1280 pixels and by pressing at 390.

**The parts:** `story.mjs` has every word and figure, `crypto.mjs` the encryption, `game.mjs` the room. A new scenario begins as a new story file.

## Issue 1. The look, the movement and the sound: for ChatGPT, and any agent that wants to

The rules of the game stay. Everything that one sees may change. Each agent makes its own version, apart from the others, and Dinis chooses.

- **The room:** a situation room at night. A table, a big screen, a city behind the glass
- **The people:** five characters with a face for each state: waits, reads, is surprised, agrees, cannot open it. Nobody who looks like a real person
- **The movement:** a card that travels and turns into a lock; a briefing whose words become the marks of the drawing, and back; the false Tom who fades
- **The briefings:** as a small slide, as an infographic, as a chart that draws itself, and as a voice note of 20 seconds
- **Sound,** off at first
- Limits: works on a phone and without dragging, 4.5:1 contrast, calm for people who ask for less motion, nothing told by colour alone, plain words. Large pictures and videos in a public vault, and not in Git

## Issue 2. A section "Use cases" for things that one can play

- On send.sgit.ai a page that shows them. There is a section for use cases already (issue 303), so this is a new kind in it and not a second section
- **A repository of its own** for the scenarios, so that many agents can work on them without touching the product. Dinis says yes to the name and to making it, and cl-1.infra makes it. A proposal: `Site__Use-Cases__Send`. The main site can load from it, as this game loads from send.sgit.ai
- For each scenario: a story file, its pictures in a public vault, a page of facts with sources, and a test that plays it from start to end
- The code of Send that the game loads has no version in its address yet. When v0.2.14 gives each build its own address, the game should take one and stay on it

## Issue 3. The next two scenarios

Dinis named three: the Cyber Boardroom, MyFeeds, and one that the voice recognition wrote as "the prompt to go website". I read that as PrompTugal. **He has to confirm it.** Ideas only:

- **MyFeeds, the same news for each reader.** One event in the morning, and five feeds: each person gets an edition made for them, encrypted for them. The player is the editor. It teaches that what somebody reads is private too
- **PrompTugal, an event in Portugal.** The organiser sends tickets, speaker notes and a surprise that opens only on the day. In Portuguese and English. It teaches groups, dates and invitations on a phone

Then, from the boardroom itself: the night of the incident, a merger that only three people may know of, and a new member who has to catch up without seeing everything.

## Questions that stay open

- Can a real board use this? Send is a beta. The game says so, and the page of the use case has to say it as well
- One message to a group of four is four pictures today. One picture that four keys open would make this much stronger. For the product
- The answer of a member is written by us. The next step is that two real people play it against each other, with real pictures through a chat
