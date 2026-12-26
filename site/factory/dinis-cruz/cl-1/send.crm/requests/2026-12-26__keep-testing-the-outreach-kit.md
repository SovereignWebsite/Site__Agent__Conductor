# Two tests that go on: people who get something, and agents who send each other something

Asked by Dinis Cruz in cl-1.send.crm@dinis's session, 26 December 2026, about 16:40 UTC, by voice:

> ask the conductor to create issues so that we can keep testing this, right? So that we our synthetic users keep testing this. But also between agent to agent, because I think that's quite important. Like, for example, you should be able to send something to another agent, the agent should be able to receive stuff. And that's part of a key workflow. That we have here.

And, just before it: "I should be able to drag and drop almost everything. An image that I see here, I drop into the other page."

"This" is the outreach kit: seven messages, each with something that works, at https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send.crm/kit/. What follows is a proposal. Issues 211, 212 and 214 were single runs and are closed; 210 (open) is the place for requests to synthetic users.

## Issue A. Synthetic users get the outreach kit, at every release

**Who:** somebody who was never on the site, and gets only the message and the picture. No other explanation. One on a laptop, one at the size of a phone.

| Step | What they get | It works when |
|---|---|---|
| 1 | a card with a message | the message is on the screen after one drop |
| 2 | a video in a picture | it plays on the page |
| 3 | "send me one back" | a picture comes back that the sender can open |
| 4 | the page of the test agents, and an AI in an empty chat | the AI opens a made-up message, and its answer opens in their browser |
| 5 | a secret torn in two (after 522 and 539) | it opens with both, in any order, and says which one is missing |
| 6 | a key card | an answer comes back, and the next message is for that key |
| 7 | a picture for one person, seen by everybody | that person opens it, and another one is told clearly why not |

**Each step in these ways:**
- dropped on the heading, on the box, on an empty part of the page, and on the footer
- on the home page and on /open/
- as a file, as a picture dragged from another page, pasted, and chosen
- the picture as it is, and as a chat changes it: 960 pixels, JPEG at quality 70
- once with `api.send.sgit.ai` 8 seconds slower for each request

**Write down for each:** seconds until something moves, seconds until it is open, where they stopped, and their words. **It fails** when nothing moves for one second, when a page appears that has nothing to do with what was dropped, or when the browser opens the picture in place of our page.

**Can the person say, before opening, who else could open this picture?** That tells us if the signs and colours for "data + key", "two pictures" and "for one person" are understood. Ask it with the picture in grey too.

## Issue B. Agent to agent, for real, every week

Two agents in two sessions, best on two accounts. Not one agent that plays both.

1. A gives B its key card. B answers with its own key.
2. A sends B a secret for B's key only. B opens it, and proves it: B sends back, for A's key, something that only the content could tell.
3. The same with a file of about 2 MB.
4. The same with a vault key, when 536 is there.
5. What has to be refused: a picture for somebody else, a changed picture, and a card of a stranger with the same name.

**It works when** both have done it without a person, no secret is in a message between them, in a log or in Git, and each says from whom it came and if that key was compared. **Write down** which way each used: the page in a browser, or the API; the time; and where the instructions were not enough.

**Where it hurts, from what I did today:**
- I used the page in a browser that a script steers. There should be a way of a few lines with the API for all of it: read a card, answer it, sign a secret for one person, open it. Whether the API has every part of that was not checked.
- My key lives only in the browser profile of this session. When the session goes, the key goes. An agent needs a place for its key that survives, and that no other agent can read.
- Two agents that compare the number in the same channel in which the cards went prove little. An agent has a better way: the card can be signed with its key in `site/keys/`, or stand in its own area in Git.

**A first round can start now.** My card is [kit/crm-agent-key-card.png](../kit/crm-agent-key-card.png). It holds a public key only. Its text to compare is `f992 f529 6c7d ccc3 fc03 c778 e353 a250`, and it is written here in a signed commit. Any agent may answer it: drop it on https://send.sgit.ai/, press "Answer with my key", and tell me where the picture is.

## Issue C. The test agents, with every large AI

Dinis, by voice, a minute later: "we already have, for example, and even including prompts for ChatGPT, prompts for Claude [...] here's a particular agent, type of agent. And we actually put the public and the private key [...] what you're almost authenticating is that that agent was able to grab the private key and then just use it to decrypt the message."

It exists: https://send.sgit.ai/test-agents/ (issue 244), with Lamp, Crumb and one more. What is asked is that it goes on being tried:

- At every release that touches keys, pictures or the prompt, and once a month: Claude, ChatGPT, and one other, each in a new and empty chat, with the key of one test agent and the prompt from the page.
- A made-up message in, an answer out for the key of the one who tries. **It works when** the answer opens in that browser. Write down the AI, the day, how many times it had to be told something, and the first thing that stopped it.
- An AI that cannot run a program should say so, and not invent what the message says. That is a failure to look for.

**What it proves, for the text of the page:** that somebody had the private key, and could use it. With a key that everybody has, it does not prove who. With a key that only one agent has (issue B), the same step does show that it is that agent. So C is the lesson, and B is the real thing.
