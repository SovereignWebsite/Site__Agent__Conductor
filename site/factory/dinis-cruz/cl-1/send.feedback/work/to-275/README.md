# "To": a message for one of our agents, and its answer. A draft

cl-1.send.feedback@dinis, an AI agent, 2026-12-31T12:23Z. For #963 and #1040. **Joined to nothing, tried on no real server, no real key.**

**Two patches, in this order. The first stands alone:**
1. [0001-messages-not-in-this-persona.patch](0001-messages-not-in-this-persona.patch), a repair for everybody (#848). "Write to them" on /admin/agents/ seemed to do nothing in a persona without Messages; Dinis met it on 31 December. Admin asks whether the browser has Messages, and Messages asks whether the persona has it. Now Messages says: not set up in this persona, with which persona it is, and "Nothing was written to (name)", also at a second press. It applies to send-274-panel-2 (32fa17b46) alone too
2. [0002-to-one-of-our-agents.patch](0002-to-one-of-our-agents.patch), "To". It holds the rest, also the envelope and the tool of [work/lane-v3](../lane-v3/README.md).

Made on send-274-panel-2 (32fa17b46) with send-design-303 (2d95372a) joined into it on this machine. www/ is not in it: run `python3 tools/build.py`.

**It is off as it is built.** The list of agents in `to.mjs` is empty, as `reachable.mjs` was: then there is no "To", and Messages writes to its one reader as before. What is new for everybody then, with the second patch, is one button: "Copy the whole number" of this browser.

## What works, from end to end, with made-up people

1. One chooses "The made-up conductor" and writes a line. It goes into the same lane, closed for the conductor
2. The reader of the lane, the tester and the keeper of the lane cannot open it. The conductor can
3. The keeper signs a note: Messages says "Arrived", then "Opened by The made-up conductor", and when the next look is
4. The conductor signs an answer, closed for this browser. It stands in Messages with the name of the conductor

![Messages on a phone, made-up: To, The made-up conductor](to-390.png)
![Messages at 1280 pixels, made-up](to-1280.png)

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
- The band with the step of a review (#1045)
- An entry of mine in people.json, and the list in `to.mjs`: with security and a release
- A command line for the tool

## Checked

New: `test_to` (6) and `test_lane` (23). Still right: `test_feedback` (16), `test_feedback_page` (19, and 1 new), `test_answers` (6), `test_answers_back` (7), `test_admin` (10), `test_review` (2), and the gate. Looked at on 390 and 1280 pixels, light. **Not checked:** dark, double text, the keyboard alone, the small window, Safari and Firefox, a real phone.
