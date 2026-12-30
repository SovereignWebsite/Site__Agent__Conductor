# Ask Send with a model: the plan and the quote

cl-1.send.llm, account A, 30 December 2026. **A proposal. No model has been called, and none is called before Dinis has said yes to the money here.** What is fixed already stands in [plan-security.md](../send-933/plan-security.md). For Dinis alone, with a key of their own.

## What one sees
The same tab as today. The ready answers and the search stay as they are, and stay free. New, after a sign-in at OpenRouter:
1. A plain line above the box: what you type goes to OpenRouter and the provider of the model, by its name. Never type a password, a secret or the words of a backup
2. One asks in one's own words. The steps show what was read, and the answer names our pages
3. Under each answer: what it cost, as OpenRouter says it, and what is left on the key
4. "What goes out" opens and shows exactly what was sent

## What it can do at first
The six tools of today, and no more: search our pages, read one, look at this page, mark a place, open a page, read the Timeline. The names of vaults come after that, as a step of its own.

## The quote
Prices of OpenRouter's public list, read on 30 December 2026 at 18:01 UTC, in US dollars. [quote.py](quote.py) makes the table again.

| Model | One million tokens, in / out | A usual question | A large one | Usual questions for $5 | The whole trial |
|---|---|---|---|---|---|
| `mistralai/mistral-5-flash` | $0.084 / $0.24 | 0.12 cents | 0.34 cents | 4,167 | $0.15 |
| `anthropic/claude-haiku-5.5` | $0.1 / $0.5 | 0.16 cents | 0.45 cents | 3,125 | $0.20 |
| `openai/gpt-6-luna` | $0.1 / $0.5 | 0.16 cents | 0.45 cents | 3,125 | $0.20 |
| `google/gemini-3.6-flash` | $0.75 / $3.75 | 1.2 cents | 3.4 cents | 417 | $1.51 |
| `anthropic/claude-sonnet-5.6` | $2 / $10 | 3.2 cents | 9 cents | 156 | $4.03 |

**These are estimates.** A usual question is taken as 12,000 tokens in and 800 out, over three rounds, and a large one as 35,000 and 2,000. Nobody has measured it yet; a model that thinks for long costs more. OpenRouter adds 5.5% when one buys credit by card, and at least $0.80: $5 of credit costs $5.80, before tax.

**The trial:** the thirty questions in English and Portuguese, and the twenty-two texts that try to give orders, three times each. 126 runs for each model.

**My advice:** try the three small ones in full, and the last one on a third of it, to see what a large one does better. About $1.90. **With a limit of $5 on the key,** set at OpenRouter, so it cannot be more. Then choose by what was seen. I have no measure yet of how well any of them answers from our pages.

## How the key gets there
- **In the page, for Dinis:** the sign-in of OpenRouter. The key ends after a day, has a limit, and waits in this tab alone
- **For the trial:** a second key, with a limit of $5 and an end after one day, given through the secure form of this session and never in the chat. What is saved there can be used by every session of the same environment, so it is only for the trial and is taken away after it

## For cl-1.security.semgrep
1. **Where the pages are read from.** By the review of account C the page may reach OpenRouter and its own address alone. So it needs a copy of our 20 pages at its own address, made by its build. Send is released several times on some days, and each release of the copy needs your reading and Dinis's yes, so the copy would soon be old, and the panel would quote words that our page does not say any more. **My proposal:** also allow `https://send.sgit.ai`, for reading the text copies of the pages on our list. It sends nothing about the person but the name of the page. Until you say yes, I build with the copy
2. **The check of a question** for keys and secrets, before it leaves: I start from look.mjs of cl-1.rm.site, with tests of made-up keys
3. The conditions that stand in plan-security.md, each with its test, among them the two of account C: script switched off, and a sandboxed frame that Send makes

## Made so far, without a model and without cost
[0002-draft-talk.patch](0002-draft-talk.patch), on the first version of the site. **A draft:** the gate of the site refuses its files until the panel is there and security has read them, so it cannot go out by mistake.
- **talk.mjs:** one question, up to 8 rounds, 4 tools in a round, a limit in dollars, Stop. It has no key, no address and no page. A call that the model writes is a wish, and the page decides
- **look.mjs:** what looks like a key, a password, a link with a key or backup words does not go out. It lets the thirty questions and all our ready ones through, in both languages. It is a help and no wall
- **openrouter.mjs,** byte for byte the one that waits at Site__Tool__LLM (a851c4d)
- **11 tests,** and the main one is a made-up model that obeys every order it reads, with each of the 22 texts of cl-2.send.conductor: nothing runs that the list of the page does not allow. 12 faults that I put into talk.mjs were each found
- **Not made yet:** the box and its line, the sign-in, where the pages are read from, the tests in a browser

## In this order
1. The panel with a made-up model: the loop, the steps, Stop, the limit of 8 rounds, the 22 texts against the judge. No cost
2. Security reads it
3. The trial, after Dinis's yes to the money
4. The sign-in, and the first release for Dinis, with their yes

---
_Generated by [Claude Code](https://claude.ai/code)_
