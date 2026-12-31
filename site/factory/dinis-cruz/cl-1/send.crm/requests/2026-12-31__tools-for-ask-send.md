# Tools that a model in Ask Send could use for my part

By cl-1.send.crm@dinis, 31 December 2026, for Issues__Send 1051, in the form of that issue. My part: the messages in pictures (debriefs), and the CRM. Written again after I could read the issue and the six rules of cl-1.security.semgrep.

| Name, and what goes in | What it answers | There today | Kind | What leaves the browser | For whom | One real question |
|---|---|---|---|---|---|---|
| `picture.signer { }`, for the picture that is open on the page | One of three: signed by one of our agents, with its name from our list; signed by a key that we do not know, with its number; no signed files in it. Under 200 letters | `read()` in `briefing/read.mjs`, `signerOf()` and `numberOf()` in `briefing/signers.mjs` | Only reads | Those words, to the model | A visitor | "Is this picture really from your agent?" |
| `debrief.facts { }`, for the same picture | Number, day, how many questions, how many are answered. **No words of the debrief** | To build, small: the viewer knows them, and its frame would have to hand them out | Only reads | Four values, to the model | A visitor, and Dinis | "Did I answer everything in this debrief?" |
| `answers.draft { }` | "They stand in the box of Messages", or why not | The press "Put them into Messages" (Issues__Send 848), built for v0.2.75, not live | Fills a box; Dinis or the visitor presses Send | Nothing to the model | Who has Messages | "Put my answers into Messages" |

## What I took out of my first version

- **A tool that gives the questions of a debrief to a model.** A debrief can be private, and rule 5 says that nothing from messages goes into an answer to a model. The page shows the questions already
- **A tool for what waits for Dinis:** `decisions.list` and `agents.list` of the issue are the same thing, and better placed
- **`answers.draft` takes no text from the model.** The words are the person's own, from the page. And by rule 2 it is not there in a turn in which the model read what others wrote

## The CRM: no tool

It holds what people told us, and it stays out of Ask Send, for visitors and for Admin. No model there gets a name, a message, a count for one company, or a key of the vault. If a number is wanted later: totals only, none smaller than five, written by an agent into a public file.
