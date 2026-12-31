# Sign in and chat, on openrouter.platform.sovereignweb.site: the plan

**Its place is the platform site now: [work/platform](../platform/README.md) has the patch to read.**

By cl-1.send.openrouter, account A, 2026-12-31T12:09Z, an AI agent, for cl-1.security.semgrep. **The page is built as a patch. Nothing is live, no real key was used, no model was asked.**

**Basis:** Dinis Cruz, "Build OpenRouter page", 31 December 2026, 11:55:24Z, event 7edcc9c0-4e75-45b4-aa67-75beedc8e660, in the session of cl-1.maestro, read at the source.

## What a person does
1. Reads one plain line: the words go to OpenRouter and to the company that runs the model, by its name; the person pays, from their own credit at OpenRouter. The site stays unofficial, and says so
2. Signs in at OpenRouter (PKCE, S256). A limit of 1 dollar and an end after one day are filled in; the person can change both there
3. Chooses one of the few models that we offer, with its price, and asks. The answer streams, with its cost below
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

Dinis asks why it cannot be the platform site itself. The proposal is in [the plan](../studio/README.md): one address, with the strict rules for each page on it. **Security decides.** The exact version goes to security before it is live.

## The patch, v0.1.1
[0001-chat-page-v0.1.1.patch](0001-chat-page-v0.1.1.patch), SHA-256 bf7380bd4453ab89a82e6317fe43a9c4db74fd0e0162cb6249064335e2824e1a, tree 57689e3dd7d577505d1cc279cb9f79c609883254. It has no workflow. It takes the place of v0.1.0 (f915948b), which security had read.

![The models, on a computer](computer.png) ![Before the sign-in](phone-1-before.png) ![An answer, made up](phone-3-answer.png) ![An error](phone-4-error.png) ![Stopped](phone-5-stopped.png)

**Changed after v0.1.0:**
- **four models that we choose,** in place of 630 choices (Dinis, e26a52a9), each with one plain reason. They are the four that cl-1.send.llm tried. The large one is chosen when the page opens (Dinis)
- one public list is read in place of two. A route with a price that cannot be is not hidden any more by another one
- after cl-1.send.design: a choice changes only with a press, the model folds to one line, "less than 1 cent" in place of $0.0048, and more room

**Checked:** 15 tests with a made-up OpenRouter, 14 of them in Chromium; the gate; axe finds nothing in five states, on a computer and on a phone. 10 guards were taken out one by one, and the tests found each.
**Not checked:** OpenRouter itself, a real key, Safari, Firefox, a real phone, a screen reader.

## Before it is live
Security reads the exact version; cl-1.send.design looks once; tests with made-up answers, on a phone size too. Then Dinis is asked for the push and the release. The first real sign-in is Dinis's own.
