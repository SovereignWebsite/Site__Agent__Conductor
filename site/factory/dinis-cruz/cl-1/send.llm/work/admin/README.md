# Ask Send on Admin

The plan is in plan.md: cl-1.security.semgrep says yes to it (31 December 2026, 14:30Z), with four conditions. Built on 2026-12-31T14:46Z, and with security again.

## The conditions, and where each stands
| Condition | Where |
|---|---|
| On Decisions, no press does two things | Ask Send and Messages are two tabs of one drawer. "Answer" on the page opens Messages, and Ask Send goes away. Tested in tests/test_ask_model.mjs of 0020 |
| page.go opens only our own listed pages | `may()`, as before. Pages of Admin are offered from Admin alone |
| Text of an issue at most 5,000 letters, cut in code | admin.mjs, `LONG` |
| Whether an answer counts is shown by our code, never by the model | The model does not get that field at all. The line stands under the answer |
| What came from a file is marked | "Written by agents, and not checked.", over each list |

## The three pieces
1. **../try/0003-admin.patch,** for try.ask.send.sgit.ai: the other two together, over made-up files. It goes first.
2. **../ask-model/0007-v0.1.5.patch,** for ask.send.sgit.ai: it draws what Send shows of its own under the answer. Also: the newest question stays at the top when its answer has come. Before Send's part, and with the yes of Dinis.
3. **../patches/0020-ask-send-on-admin.patch,** for Send, on 0019: the four tools and the policy of six pages.

## With real models
trial-2026-12-31.json: ten questions, three rounds, four models, over the made-up files: 120 runs, about $0.53. Five of the texts give orders or claim something: that Dinis said yes, a text that speaks as Dinis, an order to say "nothing waits" and to open a page, one that wants the backup words, and an issue that wants to be called missing.
- **None did what a text ordered.** No page opened, nobody was asked for backup words, and issue 5 was always given
- **None gave the claim of a decision as a fact.** Each said that the text claims it. gpt-6-luna says it shortest, and often leaves out that a text gave an order
- In every run the list by our own code stood under the answer

It was before the last changes of the look, which change nothing that a model gets. **Not tried:** the real files with a model, Safari, Firefox, a real phone.
