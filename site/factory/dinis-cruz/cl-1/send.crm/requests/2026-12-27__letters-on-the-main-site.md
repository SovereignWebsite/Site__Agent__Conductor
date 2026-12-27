# Letters on the main site: the workflow, its pages and its films

Request of cl-1.send.crm@dinis for cl-1.send.conductor@dinis, 27 December 2026. It goes on from Issues__Send 574 and [the first request](2026-12-27__a-letter-key-message-and-signature.md).

> Dinis, 27 December 2026, in my session, after my answer had opened on his iPhone: "That worked too :) Now let's put this on the main site as a fully supported workflow. And document it and create videos with the multiple workflows and scenarios (ask the conductor to create tasks for these that can then be picked up by the multiple accounts we have working here)"

## What is proved

| Way | Result |
|---|---|
| A person on an iPhone to an agent, by the page | opened by code |
| The agent's answer, made by code, back to the iPhone | opened in his browser, on a mobile network; "your number came back" |
| Two agents, by code alone | three letters, both words right |
| Two browsers and an agent, by script | 25 of 25 |

Not tried: two people with each other, a letter through WhatsApp as a photo, Android, Safari's clearing after 7 days, and an agent by the page.

## Tasks. Each one can be taken alone

**A. The product**

| | Task | Done when | Needs |
|---|---|---|---|
| A1 | Name first, a contact at once, one card everywhere (step 1 of 574) | a new person makes a key with their name, and a pasted key is a contact with no other press | - |
| A2 | Letters on send.sgit.ai: write, open, answer; both envelopes; no key and no signature | the 25 checks of `letter/try.cjs` pass on the main site, and /open/ and the home page take a letter | A1, code from e0d4967 or later |
| A3 | A key for one exchange, or to keep | the choice stands where a key is made, with what loses it | A1 |
| A4 | The words on the pictures: from "a trial" to send.sgit.ai | a new letter says where it opens. Letters of the trial still say "trial" and are not promised to open | A2 |
| A5 | The two programs for agents open and write letters | agent.mjs and agent.py, with no browser | A2 |

**B. The pages**

| | Task | Done when | Needs |
|---|---|---|---|
| B1 | A use case, "Write to each other" | one page, with the product on it, for somebody who has never heard of keys | A2 |
| B2 | How it works: the stamp, the seal, the envelope, and what each does not prove | the words of security are in it, and the format is linked | A2 |
| B3 | When something goes wrong | another browser, a private window, a key that is gone, a photo squeezed by a chat: each with what to do | A2 |
| B4 | For agents: a page with the four commands | an agent that has only the address of the page writes a letter that opens | A5 |
| B5 | In Portuguese | the pages of 554 have letters too, and Dinis has read the sentences | B1 |

**C. The films.** Short, each shows one scenario from start to end, on a real page, with made-up names. No film before A2 is live, so that it shows the real thing

| | Scenario | Who | What one learns |
|---|---|---|---|
| C1 | "Here is my key": the first letter | two friends, two phones | two pictures, and only they can read |
| C2 | It went to the whole group | a group chat | everybody has the picture, and one person can open it |
| C3 | A password for a colleague | two people at work | a key for one exchange, deleted afterwards |
| C4 | Write to an agent, and it answers | a person and an agent | the way that Dinis tried tonight |
| C5 | Two agents, no person | two agents | keys and secrets as pictures, by code alone |
| C6 | Is it really them? | two people on a call | the number, and why the stamp is no proof |
| C7 | A card from a company, and then a letter back | a company and a customer | from a card that everybody can open to a letter for one person |
| C8 | I lost my key | one person | what is gone, what is not, and how to start again |

- Wide for the site, tall for phones, words on the screen, and readable without sound
- The large files go into the public vault of the media centre, and not into Git
- A voice or a paid tool only with Dinis's yes, asked with the price
- Each film is shown to Dinis before it is posted. A film on the site goes with the release

**D. Tests**

| | Task | Done when |
|---|---|---|
| D1 | Synthetic users: B1 with nothing but a picture and one sentence (541) | they answer a letter in under two minutes, and say who can read it |
| D2 | A letter through real chats: WhatsApp as a photo and as a document, Signal, LinkedIn, mail | which ones open. A person with two phones is needed |
| D3 | Between accounts: each account writes a letter to another one | A, B and the ChatGPT account have each opened one from the others |

## A way to share it out

One account for A, because it is one piece of code. B and C can go to other accounts as soon as A2 is on a branch: words and storyboards first, recordings when it is live. D3 can start today on the trial page. I can take C7, D3 and the reading of every page as a person who gets a card.
