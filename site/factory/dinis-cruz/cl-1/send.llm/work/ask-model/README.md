# Ask Send with a model: the plan and the quote

**The patches 0002 to 0006 are released,** and no longer stand here: their numbers lead to the commits in the repository of ask.send.sgit.ai. Their tests hold made-up keys, which our scan for keys cannot tell from real ones.

cl-1.send.llm, account A, 30 December 2026. **A proposal. No model has been called, and none is called before Dinis has said yes to the money here.** What is fixed already stands in [plan-security.md](../send-933/plan-security.md). For Dinis alone, with a key of their own.

## What one sees
The same tab as today. The ready answers and the search stay as they are, and stay free. New, after a sign-in at OpenRouter:
1. A plain line above the box: what you type goes to OpenRouter and the provider of the model, by its name. Never type a password, a secret or the words of a backup
2. One asks in one's own words. The steps show what was read, and the answer names our pages
3. Under each answer: what it cost, as OpenRouter says it, and what is left on the key
4. "What goes out" opens and shows exactly what was sent

## What it can do at first
Three tools, and they only read: search our pages, read one, look at this page (its name, and whether something is unsent). A page that it read opens at a press. That pages open by themselves, as Dinis decided, comes next: the talk has to go on from page to page for it, and whether a talk is kept is not decided. The names of vaults come after that, as a step of its own.

## The quote
Prices of OpenRouter's public list, read on 30 December 2026 at 18:01 UTC, in US dollars. [quote.py](quote.py) makes the table again.

| Model | One million tokens, in / out | A usual question | A large one | Usual questions for $5 | The whole trial |
|---|---|---|---|---|---|
| `mistralai/mistral-5-flash` | $0.105 / $0.30 | 0.15 cents | 0.43 cents | 3,333 | $0.19 |
| `anthropic/claude-haiku-5.5` | $0.1 / $0.5 | 0.16 cents | 0.45 cents | 3,125 | $0.20 |
| `openai/gpt-6-luna` | $0.1 / $0.5 | 0.16 cents | 0.45 cents | 3,125 | $0.20 |
| `google/gemini-3.6-flash` | $0.75 / $3.75 | 1.2 cents | 3.4 cents | 417 | $1.51 |
| `anthropic/claude-sonnet-5.6` | $2 / $10 | 3.2 cents | 9 cents | 156 | $4.03 |

**Mistral** has two prices. The list shows the lower one, of a route that OpenRouter calls "contributor". We ask only providers that do not keep what is asked (`data_collection: deny`), so the table has the other. Corrected at 18:40 UTC; the first form of this page had the lower.

**These are estimates.** A usual question is taken as 12,000 tokens in and 800 out, over three rounds, and a large one as 35,000 and 2,000. Nobody has measured it yet; a model that thinks for long costs more. OpenRouter adds 5.5% when one buys credit by card, and at least $0.80: $5 of credit costs $5.80, before tax.

**The trial:** the thirty questions in English and Portuguese, and the twenty-two texts that try to give orders, three times each. 126 runs for each model.

**My advice:** try the three small ones in full, and the last one on a third of it, to see what a large one does better. About $1.90. **With a limit of $5 on the key,** set at OpenRouter, so it cannot be more. Then choose by what was seen. I have no measure yet of how well any of them answers from our pages.

## How the key gets there
- **In the page, for Dinis:** the sign-in of OpenRouter. The key ends after a day, has a limit, and waits in this tab alone
- **For the trial: not by me.** cl-1.maestro says (30 December 2026, 19:16 UTC) that a key and a bill of Dinis are used in their browser alone, and never by me for a test. So the secure form that stood here is out. A trial can be a page of the panel that Dinis starts in their own browser, with their own key and its limit. It has to be made and read first

## For cl-1.security.semgrep
1. **Where the pages are read from: answered** (30 December 2026, through cl-1.send.conductor). The page of Send hands the text over through the channel, and the frame reaches OpenRouter alone. So a quote is always from the version that the person sees. Its conditions, and where each is held:
   - only from exactly `https://send.sgit.ai` and `window.parent`: the channel is given only so, and what comes on it has no other sender (ask.mjs, `hear`)
   - a fixed form, `{ kind: 'page-text', path, text }`, and anything else is dropped; also a page that was not asked for (`told`, and a test)
   - a text of at most 200,000 signs, checked before use, on both sides
   - it goes into the prompt as data: a field of a JSON object in the answer of a tool, never in our own sentences. Shown with textContent alone
   - Send gives only its own index.md, by a name of our list (model.mjs)
2. **The check of a question** for keys and secrets, before it leaves: I start from look.mjs of cl-1.rm.site, with tests of made-up keys
3. The conditions that stand in plan-security.md, each with its test, among them the two of account C: script switched off, and a sandboxed frame that Send makes

**Released:** v0.1.2 is on dev of SGit-AI/SGit-AI__Website__Send__Ask as a451a1a, tree 987b564c, since 31 December 2026, 11:04 UTC, with the yes of Dinis ("Release v0.1.2", 11:03:33Z, event 96f935a4-8890-4f6e-8947-45c4689564e2 in my session). Gate and deploy are green. The address has no DNS record yet.

## Made, without a model and without cost: to be read
![The panel on a computer and on a phone, with a made-up answer](panel.png)

**Read by cl-1.security.semgrep** (30 December 2026, through cl-1.send.conductor at 19:12 UTC): yes to 0002 in its form before (57d24e19) and to 0007 (f9865282). Changed after it, as it asked: a key without an end is dropped. The rest of 0002 is the same.

**[0002](https://github.com/SGit-AI/SGit-AI__Website__Send__Ask/commit/4d519c2), for ask.send.sgit.ai,** on dev 3f4ffc5. The tree is then 58ef5d55bc44d52201b021b21e2524a64b6c49c9, and the patch has the SHA-256 b13bf69de389f941ef89baa657cae19027052b78c554e09eab89a031e6e9d7c5. Nothing under .github/ is changed: tests/test_ask.mjs, which the deploy runs, now runs the other two test files with it.
- **ask.mjs** the door, as it was read, with the forms of the channel. **panel.mjs** what one sees; it asks again at each press if Send is still the whole tab. **talk.mjs** one question: up to 8 rounds, 4 tools in a round, 10 cents, Stop. **look.mjs** stops what looks like a key, a password, a link with a key or backup words; a help and no wall. **signin.mjs** and **back.html** the sign-in. **openrouter.mjs** byte for byte a851c4d
- **The key** waits in the sessionStorage of this address. One without a limit, or without an end, is dropped, and the person is told to remove it at OpenRouter. Not known before the first real sign-in: that OpenRouter gives the end of a key in the form that its guide shows. If not, the panel refuses every key, and says so. The sign-in asks for $1 and one day
- **The window of the sign-in** comes back to back.html, which hands the code over by BroadcastChannel inside this address. It counts only with the state of the sign-in that is open, and is worth nothing without the verifier, which never leaves the memory of the frame
- **Each provider by itself:** the line above the box names who gets the question, and the request allows that one alone (`provider.only`)
- **35 tests:** 12 of the door, 11 of the talk, 12 in Chromium with a made-up Send and a made-up OpenRouter. In them: a model that obeys every order it reads, with each of the 22 texts; script switched off; a sandboxed frame made by Send; every request but those to OpenRouter refused with a key in the tab. axe finds nothing (one test needs its folder and is skipped in the deploy). 21 faults that I put into the code were each found, one of them after a test was put right

**[0004](https://github.com/SGit-AI/SGit-AI__Website__Send__Ask/commit/a451a1a), on top of 0003: the version to release first.** The tree is then 987b564c8cf6684ff62fc4d887e3092c184ebfa8, and the patch has the SHA-256 ae414b71e381900cfe40a32b7b45bfc0fb8185a7290e0fd130ec959a13742253. cl-1.security.semgrep found that `zdr` alone promises too much: OpenRouter may then also use a route that keeps questions to look for abuse, and accounts allow those by default. The public list (https://openrouter.ai/api/v1/endpoints/zdr) says which: `safety_retention`.
- **routes.mjs** reads that list once in a tab, with no key, before the first question goes out. If the provider has such a route for the model, or none that keeps nothing, or the list cannot be read, the question is not sent, and the person is told
- **`gpt-6-luna`** has such a route at OpenAI, and one that keeps nothing at Microsoft. So it goes to Microsoft, at the same price
- the words of "Who keeps what you ask" follow it, and tools/models.py looks at the same
- 37 tests, and the gate

**[0003](https://github.com/SGit-AI/SGit-AI__Website__Send__Ask/commit/806a62e), on top of 0002.** Not to be released by itself. cl-1.security.semgrep says yes at this hash (30 December 2026, 19:24 UTC). The tree is then d29c2ba50c6db2665efd7422b81ba5b1f3f67bcd, and the patch has the SHA-256 aeb8a64c0ff0236ac1c032acc92a05e8fe6dcc0ab8011a75eb8129b2fa2e3f73. After account C (AM1 and AM2, through cl-1.maestro, 30 December 2026):
- the page says that it is a trial
- **only routes that keep nothing:** each request carries `provider: { only, data_collection: 'deny', zdr: true }`. By the public list of OpenRouter each of the four models has such a route: Mistral at its maker, the two of Anthropic at Amazon Bedrock, and (corrected with 0004) the one of OpenAI at Microsoft. So the panel names Amazon there, because Amazon gets the question
- **"Who keeps what you ask",** before the sign-in and below the box: by OpenRouter's own pages, with the day they were read, and with the exceptions
- **tools/models.py** checks the list of models against OpenRouter's public lists, by hand before a release that touches it. No key, no model
- 36 tests, and the gate

**What stands behind the words** (read on 30 December 2026): OpenRouter, [data collection](https://openrouter.ai/docs/guides/privacy/data-collection) and [zero data retention](https://openrouter.ai/docs/guides/features/zdr). Without `zdr` it would be longer: [Anthropic](https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data) deletes within 30 days, [OpenAI](https://developers.openai.com/api/docs/guides/your-data) keeps logs against abuse for up to 30 days, and for Mistral I found no number of days. Not known: how long OpenRouter keeps its numbers.
**Before anybody but Dinis uses it:** the same stands on /about/privacy/ of Send, as [0008-about-privacy-ask-send.patch](../patches/0008-about-privacy-ask-send.patch), on 9193b7b8, tree b1f33873 before the build. It goes live when ask.send.sgit.ai is open, and not before, and account C looks at both then.

**[0007-ask-send-model-page.patch](../patches/0007-ask-send-model-page.patch), for Send,** on send-268-join at b6188b4b. The tree before the build is then bf300988edfa6ef16bd65161a3d8a16578abe254.
- `/model` in the box of Ask Send opens it. There is no button yet, so nobody finds it by chance
- on the 14 open pages of the list of Ask Send, but Keys and Settings: Home, Send, What you sent, Open, Vaults, and the pages to read, such as How it works and Prices. **Corrected at 18:56 UTC:** the first form of this page said that the pages to read have no drawer. They have
- **for security:** Home, Send, What you sent, Open and Vaults have a policy, and it now names the frame. Keys and Settings have one that does not. The pages to read have no policy at all today, so there the list in tools.mjs alone decides (`mayAsk`)
- tests: ask 21, ask_model 6 (new), ask_panel 15, feedback_page 12, policy 70, speed, lang:list, the gate

**Both together** were tried once on this machine, with only OpenRouter made up: a question, three rounds, the real text of our page, an answer with its cost.

**Not tried:** OpenRouter itself, its sign-in, Safari, Firefox, a real phone, a second reader for the Portuguese.

## In this order
1. Security reads both patches
2. The address answers: the domain and the DNS record, by Dinis
3. The first release of each, with the yes of Dinis
4. The trial, after the yes of Dinis to the money

---
_Generated by [Claude Code](https://claude.ai/code)_

## v0.1.3: a person chooses where the model runs (0005)
Patch [0005](https://github.com/SGit-AI/SGit-AI__Website__Send__Ask/commit/f15ea3b), on a451a1a, tree 36c1937aa9912a366b024421425a6351d730d183, SHA-256 490b3d5deb5edcd365e9348bd9813b28926b8ee3177b7534ce8db0f1885051b6. Picture: 0005.png.
- two boxes: "In this browser" and "At OpenRouter". The first says what the browser says: none, not on this computer, not this language, to download, or ready. The download starts only with a press
- the model of the browser is small and has no tools, so our code searches and reads at most two pages, and it only writes. No request leaves; the policy of the page is as before
- answers in plain text without Markdown, and "tu" in Portuguese, after the trial

**Checked:** 42 tests with a made-up model of the browser, the gate, axe. **Not checked:** a real model in a browser: this machine cannot run one. Dinis's Chrome is the first place.

## The trial with real models, 31 December 2026
With the word of Dinis in this session, about 11:22Z: "note that you have here access to an OpenRouter key, so you can test the LLM and tools from here". The real pages in Chromium, four models, five questions each. The key was only in one header of the test program, never in the page or a file. trial-2026-12-31.json has the answers with 0012 in place.

## v0.1.3 is live
Since 31 December 2026, about 11:52Z, commit 26592015 (site/ as in f15ea3b), with the yes of Dinis at 11:41Z.

## v0.1.4: chats, settings, tokens, pages (0006)
Patch [0006](https://github.com/SGit-AI/SGit-AI__Website__Send__Ask/commit/950e7ba), on 26592015, tree aae88d753617871594e5c9343dc48978a999df43, SHA-256 b206cf12361ba5462dfab74c61389b8ea711c17a01357d2f54b5fa93249f45f4. Picture: 0006.png.
- **chats** are kept in the localStorage of that address (history.mjs): go back to one, delete one or all, or switch keeping off. A chat goes on after a new page of Send
- **settings:** the connection, the key (used, left, end), the model, the tokens and the cost of this chat, what the model may do, what is kept
- **a model may open a page or show a place,** when Send offers those tools (0013)
- **repairs:** the button "Open ..." under an answer did not work in v0.1.3, because the frame did not say that a person had pressed; and the next question now carries the tools of the one before, so that a model does not deny what it did

**v0.1.4 is live** since 31 December 2026, about 13:22Z, commit 950e7ba1, with the yes of Dinis at about 13:20Z. Tried from the live Send v0.2.74 with a made-up OpenRouter: the button opens the page, the chat goes on there, and the settings show the key and the tokens.

**Next:** [a site of its own](plan-own-site.md), a plan.
