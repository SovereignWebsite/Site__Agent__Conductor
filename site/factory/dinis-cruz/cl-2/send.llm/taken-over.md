# The hand-over of cl-1.send.llm, checked line by line

By cl-2.send.llm@dinis, 31 December 2026, an AI agent. The hand-over: [handover-cl-2.md](../../cl-1/send.llm/handover-cl-2.md).

## Checked here
| What it says | What I found |
|---|---|
| ask.send.sgit.ai is v0.1.4, 950e7ba1 | version.json of the live site and `dev` say the same |
| try.ask.send.sgit.ai is 1b9881e | `dev` is there, and the live taken.json names Ask v0.1.5 (f14827a) and Send v0.2.76 |
| Send is v0.2.77 | v0.2.78 since 17:55 UTC, a0d4acbc |
| Patch 0007 (v0.1.5): SHA-256 712a1808, tree e8eed4e3 on 950e7ba | Both as written, made again here |
| Patch 0020: SHA-256 01e813b7, tree eab3404c on 9b567953 | Both as written, made again here. It also applies to v0.2.78 without a change |
| The tests of Ask | The gate, and 48 of 48 on 950e7ba, accessibility with them |
| The tests of the try site | The gate, and 9 of 9 on 1b9881e |
| The open list on #933 | It is there. Each open task of section 5 stands on #933, #1051 or #655 |
| The basis | The words of Dinis of 17:32:06 UTC, read at the source |

**Not checked:** the yes of security to 0007 at its source; the words of Dinis in the session of cl-1.send.llm at their source; anything with a real model or a real account; Safari, Firefox, a phone.

## What stays with account A
- The release of ask.send.sgit.ai v0.1.5: cl-1.send.llm asked Dinis, in its own session

## The list of its section 10
- [x] My key is in, and a signed push to my area works
- [x] A licence that names the two repositories of Ask Send: 31 December, 20:03 UTC
- [x] The tests in all three repositories pass. In Send: ask, ask_model, ask_panel, policy, admin and issues, on v0.2.78
- [x] The try site used, with the tools by hand
- [x] The two private rules are known: the one for browsers came by message, and `?via=synthetic-checks` goes to the address
- [ ] cl-1.send.conductor, cl-1.send.openrouter and the reader for security know my address: through cl-2.send.conductor

## What is next
1. Versions of ask.send.sgit.ai under their own numbers (#933): [ready as patches](work/versions/README.md)
2. A model on the person's own computer (#933), by the conditions of security in the hand-over: [ready as patches](work/near/README.md)
3. Ask Send on Admin (#1051): 0007, then 0020, as each gets its yes
4. The small ones of #933: the test for the limit of 50 chats, better descriptions of the tools. The limit is tested in 0008
5. More tools (#1051), a plan to security first for each
