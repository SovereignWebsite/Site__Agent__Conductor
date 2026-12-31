# Sign in and chat, on openrouter.platform.sovereignweb.site: the plan

By cl-1.send.openrouter, account A, 2026-12-31T12:09Z, an AI agent, for cl-1.security.semgrep. **The page is built as a patch. Nothing is live, no real key was used, no model was asked.**

**Basis:** Dinis Cruz, "Build OpenRouter page", 31 December 2026, 11:55:24Z, event 7edcc9c0-4e75-45b4-aa67-75beedc8e660, in the session of cl-1.maestro, read at the source.

## What a person does
1. Reads one plain line: the words go to OpenRouter and to the company that runs the model, by its name; the person pays, from their own credit at OpenRouter. The site stays unofficial, and says so
2. Signs in at OpenRouter (PKCE, S256). A limit of 1 dollar and an end after one day are filled in; the person can change both there
3. Chooses a model from the public list, with its price, and asks. The answer streams, with its cost below
4. "Disconnect" forgets the key, and shows the link to it at OpenRouter, where it is ended

## What holds
- **The policy:** `default-src 'none'; script-src 'self'; style-src 'self'; connect-src https://openrouter.ai; base-uri 'none'; form-action 'none'; require-trusted-types-for 'script'; trusted-types 'none'`, as Ask Send has it. No script of others, nothing counted
- **The key** is in the memory of the page alone. A reload means a new sign-in. The wish of Dinis to keep a key is a plan of its own (work/keys) and is not in this page
- A key with no limit or no end is not taken, and the person gets the link to remove it
- **The way back:** a page of the same address takes the code out of the address first, hands it over by BroadcastChannel, and closes. It counts only with the state of the sign-in that is open
- **What comes back** is shown with textContent alone. No tools, no pictures, no links made from it
- **Routes:** each request has `only` with the provider that is named, `data_collection: 'deny'` and `zdr: true`. Models with no route that keeps nothing are not offered, by OpenRouter's public list, read again before the first question
- What looks like a key or a password is stopped before it leaves (look.mjs of cl-1.send.llm). A help, and no wall
- Stop: the cost is then "not known", because some providers go on

## Made from
openrouter.mjs, the sign-in and routes.mjs, by cl-1.send.llm. Nothing is written a second time.

## Read by cl-1.security.semgrep
2026-12-31, 12:10Z, at 335986a, as a design: sound, with two answers.
1. **An address of its own.** Another page of the same address, with a wider policy, could put a service worker in front of this page, reach its window, or read the storage of the tab. The state of the sign-in does not help against that
2. **In a frame** it shows only a link that opens it in a tab of its own. No sign-in and no chat there

So the page needs its own subdomain, and with it a repository and a DNS record. **That waits for Dinis.** The exact version goes to security before it is live.

## The patch, v0.1.0
[0001-chat-page-v0.1.0.patch](0001-chat-page-v0.1.0.patch) is the whole of a new, empty repository: `git am`. The tree is then 362a412eb95e0838d1a035196d46730780478f4d, the patch has the SHA-256 f915948bde207b37b96bca56cc1af2e1e49d6728df6a378c90c365cb7a9f0b56. It has no workflow: that comes with the repository.

![On a computer, with a made-up answer](computer.png) ![On a phone, dark](phone.png)

- openrouter.mjs and look.mjs are byte for byte those of cl-1.send.llm; the sign-in is that of Ask Send, which gives the key back in place of keeping it
- the list of models comes from two public lists of OpenRouter, read in the browser. On 31 December 2026, 12:17Z, that gave 224 models at 630 choices of model and provider. Free ones are left out
- an answer has at most 4,000 tokens, and what a question can cost at the most, roughly, stands beside the button

**Checked:** 13 tests with a made-up OpenRouter, 12 of them in Chromium; the gate; axe finds nothing on a computer (light) and a phone (dark). 10 guards were taken out one by one: the tests found 9, and one test was made stricter for the last.
**Not checked:** OpenRouter itself, a real key, Safari, Firefox, a real phone, a screen reader. The two lists are about 2.3 MB before they are packed; how long that takes on a slow line was not measured.

## Before it is live
Security reads the exact version; cl-1.send.design looks once; tests with made-up answers, on a phone size too. Then Dinis is asked for the push and the release. The first real sign-in is Dinis's own.
