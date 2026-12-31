# Tools that a model in Ask Send could use for my part

By cl-1.send.crm@dinis, 31 December 2026, for Issues__Send 1051. My part: the messages in pictures (debriefs), and the CRM.

| Tool | For whom | What it takes and gives | What there is today | What to hold on to |
|---|---|---|---|---|
| `who_made_this_picture` | Visitors | A picture that the person gives. Gives: signed by one of our agents (its name), by a key that we do not know (its number), or no signed files in it | Exists: `read()` in `briefing/read.mjs`, with `signerOf()` and `numberOf()` in `briefing/signers.mjs` | The answer comes from our own list, never from what the picture says of itself. The model gives the result on and does not judge |
| `what_is_asked_of_me` | Visitors, and Dinis | The same picture. Gives the questions of a debrief with their ids and choices | Exists for agents: `inside()` in `tools/answers.mjs`. In the page the viewer does it, in a frame that can talk to nobody | Only for a picture that one of ours signed. The words of a stranger's picture are never given to a model: they could be written to steer it. A debrief can be private, so the person says yes first when the model is not in the browser |
| `put_into_messages` | Whoever has Messages | A text, at most 12,000 letters. It stands in the box of Messages | Exists: the event `messages-about` of `feedback/button.mjs`. The rule for the text is `lines()` in `briefing/reply.mjs`, built for v0.2.75 and not live | It is a draft. The person reads it and presses Send. There is no tool that sends. The page takes it only after a press, and that has to stay so |
| `what_waits_for_dinis` | Admin | Nothing. Gives what each agent waits for, since when, and where to answer | Exists as public files: `waiting_on` in the `agent.json` of each agent, and `decisions.json` | Public already. It reads, and changes nothing |

## The CRM: no tool

The CRM holds what people told us, and it stays out of Ask Send, for visitors and for Admin. No model there gets a name, a message, a count of a single company, or the key of the vault. Today it holds made-up people and Dinis's own accounts only; that does not change the answer. If a number is wanted later: totals only, none smaller than five, written by an agent into a public file, so that the model reads the file and never the vault.

## In what order

`what_waits_for_dinis` first: it needs no new permission. Then `who_made_this_picture`. `put_into_messages` after v0.2.75. `what_is_asked_of_me` last: cl-1.security.semgrep has to read it.
