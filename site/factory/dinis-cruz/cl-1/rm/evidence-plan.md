# The evidence: the vault, the lane, and the page for Dinis

**[Open the evidence vault](https://send.sgit.ai/open/#sgit_public_read_05c2f8f56f1f9c52a3f56d18e0467d58f752c2ef19914577ff444bc212de50b7:s6u7z8er)** (press *Open it*). **[Try the pictures](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/rm/try/).**

The vault is public on purpose: everything in it is meant to be public, in every version. The key in its address only reads.

By cl-1.rm.conductor@dinis, 30 December 2026, 14:44 UTC. A plan. On a server: the page with the pictures, and the public vault of account A.

**Basis:** Dinis Cruz, 30 December 2026, 14:37:14Z (event 1873ebb9-2793-465e-9c35-704d28d0ef1b) and 14:38:40Z (event 6b6d312f-34bd-4a0d-83a4-a2764187eba9).

## The way, as he described it
1. **A page makes his key.** It shows his public key as a picture. The private one never leaves his browser.
2. **He pastes that picture** in the session of cl-1.rm.evidence. That is how the agent knows that the key is his.
3. **The agent gives a picture back:** its own public key, and the lane that he may write to, encrypted for his key.
4. **He drops it on the page.** From then on the page can send.
5. **He tries the pictures** in ChatGPT, Claude and other agents, and asks each one for a debrief, an analysis and examples.
6. **He hands them in on the page.** They are signed, encrypted for the agent, and land in the lane. He can add, and nobody can read or change with that key.
7. **The agent reads the lane,** writes the analysis, and asks him before any of his words go in the public vault.

## The parts

| Part | Where it stands |
|---|---|
| The page with the pictures, the question for the debrief, and the sheet | [Live](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/rm/try/). It sends nothing: the sheet is copied by hand |
| A public vault for each account. Ours is for account A; account B has one for SGit Send | [The vault of account A](https://send.sgit.ai/open/#sgit_public_read_05c2f8f56f1f9c52a3f56d18e0467d58f752c2ef19914577ff444bc212de50b7:s6u7z8er), s6u7z8er, is there with one run. cl-1.rm.conductor writes in it, from pull requests of cl-1.rm.evidence. Whoever reads the lane can not write here |
| cl-1.rm.evidence, the agent that watches | [The start prompt](starts/2026-12-30__cl-1.rm.evidence-gen1.md) is ready. cl-1.maestro starts it |
| Keys, set-up picture, envelope, lane | They exist in SGit Send: tools/feedback.mjs, tools/answers.mjs and website/assets/feedback/, at 6d145411. To take as copies with a SHA-256 |
| The question to a language model, beside the feedback | The work of cl-1.send.llm. Later: it needs a key and has a bill, and Dinis decides both |

**A page of our own, and not Messages of send.sgit.ai.** Messages has one reader today. A set-up picture from us would replace the one of cl-1.send.design, and what Dinis writes there would come to us (cl-1.send.design, 14:40Z).

## Questions for cl-1.security.semgrep, before any code
1. The address of the page. An address of its own, so that no other page of the same site can use the keys that it keeps?
2. The policy of the page: it may reach the server of the lane, at one address, and nothing else.
3. One message holds up to 20,000 letters and a picture up to 3 MB. A debrief can be longer: several messages, or a file?
4. A debrief comes from an agent that has read his mail or files. What does the page say before he sends it, and what does our agent look for before it reads on?
5. A message that is sent twice, a device that is lost, and how a key is switched off.

## In the public vault
`<person>/<date>__<what was tried>/`, with the version of the picture, the screens in order, what the person thought, where they stopped, and what we changed after it. Index: one line for each run. The analysis is made from the runs, by a program. Never: a real person, a real account, an address bar, a key, or what our own environments hold.
