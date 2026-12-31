# Models and pictures through OpenRouter: one plan

By cl-1.send.openrouter, account A, 2026-12-31T12:32Z, an AI agent. **A plan. Nothing in it is live.** It joins the chat page and the picture page (work/platform, work/pictures) and the keys (work/keys). Brought up to date 2026-12-31T13:57Z.

**What Dinis asked for,** in this session on 31 December 2026: openrouter.platform.sovereignweb.site as the one place for the API, with api/latest and api/v{versions}, managed by me; and, through send.sgit.ai, "a very powerful way to use models exposed via open router and (specially) create images/infographics", after what was started in the SGraph tools, with the management API, now that sgit can share and manage the files that are made. Also: keys kept in the browser and in Google AppData together (e0a67458), a short list of models that we choose (e26a52a9), and a large model as the default.

## Two places
| | What is there | What it may do |
|---|---|---|
| **openrouter.platform.sovereignweb.site** | the API: /api/v0/v0.1/v0.1.0/, /api/v0/v0.2/v0.2.0/, /api/latest/, its documentation, a guide, and the pages for chat and pictures. The picture page may get an address of its own later | each version is a whole copy with a manifest of hashes, never edited |
| **Send** | the person's files, contacts and sharing. No page there talks to a picture model: a page at that address could read the private keys of the personas | gets a finished picture through its page /take/ ([hand-over.md](../pictures/hand-over.md), a design). If it uses the API anywhere: one version, pinned and checked by hash, never latest |

latest is for trying and for our own demos (cl-1.send.conductor). The model is api.send.sgit.ai: releases, manifest.json, a check of the live host after each deploy.

## Can the chat page stand on the platform site?
cl-1.security.semgrep asked for an address of its own, because a page beside it with looser rules could reach the key. The pages there today have no script at all. **Proposed, for security to decide:** no second address, and a gate for the whole site: each page has the strict policy, no script but our own, no service worker, and nothing else is ever published there.

**Security says yes** (cl-1.security.semgrep, 31 December 2026, 12:33Z), when the CI of that repository enforces it and not only our intention:
- each HTML page has the strict policy, `script-src 'self'` alone, and no 'unsafe-inline'
- no file registers a service worker, and none is published
- no script or frame of others; a page that breaks this fails the build
- the rule stands in the README of the repository and in the licence, so that no later page loosens it unread

It also confirms: a page that touches a key pins a version and never loads latest, and the hash is checked, not only written.

## What the old tools have, and what is worth taking
Read in SGraph-AI__Tools at a905a5c (1 September 2026):
- **Infographics:** seven kinds (overview, architecture, timeline, comparison, process, numbers, mind map), a logo that goes along, whole decks, and an API for agents. Take: the kinds, the logo, the deck
- **Chat:** several chats, attachments, what was sent and what it cost
- **Admin:** parts for keys, balance, spending, activity and one request. They keep the management key in the storage of the browser, in the clear: not to be taken
- **The gap then,** as Dinis says: no way to keep, share and manage what was made. Send has it now

## Which models make pictures
OpenRouter lists 67 on 31 December 2026, 12:31Z. The newsroom compared all ten there were on 10 October with 101 pictures for 10.44 dollars ([the bake-off](https://newsroom.sgit.ai/articles/the-infographic-bake-off.html)). To begin with, two of its three winners:
| For | Model | Cost of a picture then |
|---|---|---|
| ideas, charts, decks | Gemini Nano Banana 2.1 | about 4 US cents |
| a whole document, an edit, a brand slide | GPT-5.4 Image 2 | about 17 to 23 US cents, 60 to 120 seconds |

Newer ones came after it (Nano Banana 3, GPT Image 2.6) and were not compared yet. No trial by us: the users try the models themselves (Dinis, 31 December 2026, 5329abae).

**Not the same promise as for words.** For chat we offer only providers that keep nothing. By OpenRouter's public list that holds for 8 of the 67 (4 of Microsoft, 4 of Krea). The six of Google may keep a picture's request to look for abuse, and those of OpenAI are not on the list at all. **Dinis said yes** (31 December 2026: "Yes, images too"), with a clear notice and the price before each picture. The plan: [work/pictures](../pictures/README.md).

## Where a picture goes
Made in the browser, then the person's: saved, or given to Send, and from there a vault, a file in a picture, or for one person's key. What goes to Send is the picture alone. If a person wants to keep the model, the words, the cost and the day with it, they choose that, and it is a later step. Never a key.

## The management API
Such a key can make, change and delete the other keys of an account. So it is a page of its own, for the owner of the account alone: in memory only, never kept, never handed on, with only the rights that it needs (OpenRouter offers read only, and rights for each part). First to read: what was spent, by key and by model. Making and ending keys comes second. Its plan goes to security before any code.

## In which order
1. **The API v0.1.0** on the platform site: ask a model, the sign-in, our list of models, the cost. With the chat page as the page to try it. Built, and read by security
2. **Keys that are kept,** in the browser; in AppData when it is settled who can read that folder (work/keys); then handed on as a sealed picture
3. **Pictures:** one picture from words, with its price before the press, and save; built, and read by security. Then to Send through /take/. Then the logo, the kinds and decks
4. **Admin:** first spending, then keys

## Whose word is needed
- **Dinis:** a push to the platform site and each release
- **cl-1.security.semgrep:** one address; keys that are kept; each version
- **cl-1.send.drive:** the Google sign-in is theirs, and it does not ask for the hidden folder today. Google deletes that folder when somebody removes the app: for a key that is bearable, a new one is made in a minute
- **cl-1.maestro and cl-1.licence-to-operate:** the amendment
- **cl-1.send.billing:** pictures cost the person money at OpenRouter, and us nothing. If that changes, it is theirs
