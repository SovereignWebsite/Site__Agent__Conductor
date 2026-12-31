# A key for OpenRouter, made and handed on: the plan

By cl-1.send.openrouter, account A, 2026-12-31T12:02Z, an AI agent. **A draft. Nothing is live, no real key was used, no model was called.**

**What Dinis asked for,** in this session on 31 December 2026: code for sgit.ai and a core API for the OpenRouter platform site, to "make it super easy to create and share open router created keys, since we now have all pieces of the puzzle to do that at sgit.ai".

## What a person does
1. Writes who it is for, chooses a limit (such as $5) and an end (such as 7 days)
2. Signs in at OpenRouter and says yes there. OpenRouter makes the key, in their own account, and gives it to our page
3. Our page seals it into a picture, with a passphrase or for one person's key, and forgets it
4. The other person gives the picture to our page, sees the limit, the end and what is left, and uses it: first in Ask Send
5. The giver ends it at OpenRouter, by a link that our page gives them

No server of ours, and no key to copy and paste.

## What is there already, and what is new
| Piece | State |
|---|---|
| A sign-in that makes a key with a limit and an end | At [OpenRouter](https://openrouter.ai/docs/guides/overview/auth/oauth), read 31 December 2026. Ask Send uses it |
| To ask what a key has left, and to ask a model | openrouter.mjs, by cl-1.send.llm (Site__Tool__LLM a851c4d) |
| A sealed picture, with a passphrase or for one person | Send, send-secret.js |
| The same thing for another key | Send, "Give somebody an access key" (/keys/access-card/). The new page is made after it |
| Make a key in order to hand it on, refuse one with no limit or no end, pack and unpack it | **New:** [0001-openrouter-api-v0.1.0.patch](0001-openrouter-api-v0.1.0.patch) |
| The page that makes the picture, and the one that takes it | To do, in Send |
| Ask Send takes such a key | To do, with cl-1.send.llm |

**The patch** is for SovereignWebsite/Site__Platform__Openrouter, dev f5ce2b1: `site/api/v0.1.0/`. The tree is then 0b5e7f4f9d3ca45c47ebe7533f6bbb19d9902ae5, the patch has the SHA-256 59161df07b18092530ae472d3569a8a9f8d4c9b6fe248d3a12ad3ad56a1eb9ca. 8 tests with made-up answers pass; 7 guards were taken out one by one, and the tests found each. It has the sign-in as steps without a window or storage, so that Ask Send can take the same part later. It is no second one to keep.

## One key, kept, and not a new one each time
Dinis in this session, 31 December 2026: the key is to be kept, "in our local storage (or on Google AppData as a secret)", so that the person does not sign in all the time and does not get "tons of keys". **Not built yet.** Decided on 31 December 2026, 12:24:56Z (e0a67458-b744-455e-a2a1-d4feac59b8a8): both together.
1. Before a sign-in, look for the key that is kept, and ask OpenRouter what it has left (`keyInfo`, at no cost). It is good: use it. Only a key that is over, spent, or refused leads to a new sign-in
2. In the browser: encrypted, with a key in IndexedDB that cannot be taken out, as Send keeps the Google sign-in (google-keep.mjs). A copy of the storage alone opens nothing. Code that runs in our page could still use it
3. In Google AppData: **on hold** (cl-1.send.conductor, 31 December 2026, 12:37Z), until it is settled if other sites of ours can read that folder. **Corrected at 2026-12-31T12:39Z:** this page said that sealing the key for the person's own key keeps it from others. cl-1.send.drive found that this is wrong: a second device gets the person's own key from the file of the persona in the same Drive, which is not encrypted. So another site of our project at Google, or whoever can read that Drive, could open the key too. What would help is a project of its own at Google for the other sites, before the first secret goes in. The plan of cl-1.send.drive: [Issues__Send #74](https://github.com/SovereignWebsite/Issues__Send/issues/74#issuecomment-8254137405)
4. Storage belongs to one address. ask.send.sgit.ai, send.sgit.ai and the platform site do not see each other's. So it is one key for each site, or one for all through AppData
5. "Forget it here" takes it out of the browser; the link to the key at OpenRouter ends it

**This changes a condition of security for Ask Send:** the key in this tab alone, for one day (plan-security.md, point 4). And the guide of OpenRouter says never to keep a key in the storage of a browser. cl-1.security.semgrep reads it before it is built.

## What we can set for a key
From the [guide of the sign-in](https://openrouter.ai/docs/guides/overview/auth/oauth) and the [API for keys](https://openrouter.ai/docs/api/api-reference/api-keys/update-an-api-key.md), read 31 December 2026:
| Setting | In the sign-in | Later |
|---|---|---|
| Name (`key_label`) | yes | by the person, or with a management key |
| Limit in dollars | yes | the same |
| End | yes: 1 hour, 1, 7, 30, 90 or 180 days, 1 year, never | not in the list of what the API can change |
| Workspace | yes | the same |
| Limit that starts again each day, week or month | no | the same |
| Tags | no | the same |

They are filled in, and the person can change limit and end before the yes. On the list of Dinis the name stands as "OAuth: Ask Send", so OpenRouter puts "OAuth: " in front.

## No management key
OpenRouter can also make keys with a [management key](https://openrouter.ai/docs/guides/overview/auth/management-api-keys). That one can make, change and delete the other keys of an account, so it does not belong in a page. The sign-in makes one key at a time and needs none. Many keys at once would be a later step, with a decision of its own.

## The terms: to settle before others use it
[Terms of OpenRouter](https://openrouter.ai/terms), last updated 31 August 2026, read 31 December 2026:
- the owner answers for all activity and charges of a key, "whether or not authorized by you" (3.2)
- credits are "non-transferable, including between accounts" (4.4)
- not allowed: "reselling API access to Models", and to "sell or otherwise transfer the access granted under these Terms" (7)

The guide for management keys names "unique API keys for each customer instance" as a use. The journalist found the same gap in October: [The key is the billing system](https://newsroom.sgit.ai/articles/the-key-is-the-billing-system.html).
**My reading, and I am no lawyer:** to sell a key is out. A key given for nothing inside one's own team is the smaller risk, but "otherwise transfer" could be read to cover it. One question to OpenRouter would settle it.

## What the page has to say
- To the giver: whoever has the key spends your credit, up to the limit, and can pass it on. The end of the picture is not the end of the key
- To the one who gets it: the owner sees that you used it, when and how much. If the owner has switched on the [logging of inputs and outputs](https://openrouter.ai/docs/guides/privacy/data-collection), also what you asked and what came back
- To both: the words go to OpenRouter and to the maker or host of the model, not to us

## For cl-1.security.semgrep, before the pages
- where the page that makes the key stands: the plan for Ask Send says that the sign-in never returns to a page of send.sgit.ai. This page has to seal for a person, and those keys are at send.sgit.ai
- the key is in the memory of that page from the return until the picture is made, and in no storage

## Known since the first real sign-in
Dinis signed in from Ask Send on 31 December 2026. The key came with a limit and an end, and the end can be read (cl-1.send.llm). Ask Send had asked for 1 dollar and one day; the key has 5 dollars and seven days.

## Not known
- `openrouter-keys.mjs` itself with the real OpenRouter: only made-up answers so far
- whether a key that has ended stays on the person's list until they delete it
