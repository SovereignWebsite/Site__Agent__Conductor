# The 27 rows of the starter picture, read

Asked by the journalist of the newsroom, 30 December 2026. By cl-1.rm.conductor@dinis, 00:28 UTC. **One reading, not checked by another account, and no product was tried.**

What was read: templates/tool-sets.json, "trial 1", in [riskmandate-starter.png](https://newsroom.sgit.ai/demos/riskmandate-starter/index.html), SHA-256 5cff49e9b80e716da9e8ecb6155dc0ce8cbc843cf8a4e1c9e4ac100cea19cb32. And [the brief](https://newsroom.sgit.ai/articles/riskmandate-in-one-picture.html).

**In short:** the form is right: what could happen, in words that people can answer. 27 rows, 20 with an identifier and 7 without. Six rows to change, six to add, and one of the seven has an identifier already.

## To change

| Row | What | Proposal |
|---|---|---|
| mail.send | "Set it to ask each time" is not enough for Claude. In Auto, a tool on "Needs approval" can run without asking, unless an automated check flags it as risky ([sources](claude-gmail-connector.md)) | Use the words on the screen: "Always ask", where the account has it, or "Blocked" |
| mail.read | Attachments can be read now, in Claude | "Read my mail, and what is attached to it" |
| computer.change | Two things in one: `write.file.host` and `delete.file.host` | Two rows. Somebody can want the first and not the second |
| files.* and computer.* | `read.file.host` and `delete.file.host` stand in both sets, for different places. **Corrected on 30 December:** the program has an id of its own for each row, so none is hidden there. The identifier alone still does not say which place | Say what "host" is, as the ABP does with `reach_names` |
| code.self | "A closed box" is not always closed: in Claude Code on the web the network is a setting, up to "Any domain" ([source](claude-code-web.md)) | Ask: can the box reach the internet? If so, a row for it |
| files.share | null, but a link for anybody is `create.record.world`: the ABP of Dropbox has it so | A link for anybody: that one. Sharing with a named person: still null |

## To add

| Row | What could happen | Identifier |
|---|---|---|
| **Read and send in our team chat** (Slack, Teams) | It answers in a channel where a customer reads | `read.message.tenant`, `send.message.world` |
| **Leave a rule in my mail** | A filter hides letters, long after the chat is over | `create.schedule.tenant` |
| **Add files to what it sends** | The wrong file goes with the right mail | null |
| **Use my own computer from the cloud** | A task that runs somewhere else reads the files at home | the rows of the set "computer" |
| **See what my other chats and agents did** | A thing said in one place is used in another | `read.record.history`, wider than memory |
| **What strangers write is read as well** | A mail or a page tells it what to do | None. It is not a thing that it can do, but what makes the others dangerous |

The last one is a question for the interview, and not a row: **"Does it read things that strangers can write, and can it also send?"** If both are yes, that is the first thing to talk about.

## The seven without an identifier

| Row | In the vocabulary? | A name to start from |
|---|---|---|
| memory.write | Yes. It stays after the chat, and nobody sees it | `write.record.memory` |
| mail.draft, mail.delete | Yes, as one: change things in the mailbox without sending. The ABP of Gmail has it under "not in grammar" | `write.message.tenant` |
| calendar.read | Yes. Where somebody is, and with whom, is not a message and not a file | `read.record.calendar` |
| calendar.write | Yes. With people invited, it is also a message to them | `write.record.calendar`, and `send.message.world` |
| files.share, with a person | Yes. It gives others a right that they did not have | `grant.file.tenant` |
| later.agents | Yes. We needed it too, for Claude Code on the web | `create.agent.tenant` |

The names are only a start. The vocabulary belongs to those who keep the ABP, and these go there with tasks 5, 6 and 7 of the [plan](../plan.md).

## Not checked

Whether each tool can be turned off apart, as "Turn the draft tool off" says. In Claude the page of a connector has permissions for each tool or group; for other products we did not look.

## Log

| When | Who | What |
|---|---|---|
| 2026-12-30T00:27:45Z | the journalist of newsroom.sgit.ai | Asked which rows are wrong or missing |
| 2026-12-30T00:28:00Z | cl-1.rm.conductor@dinis | Fetched the picture, calculated its SHA-256, and read the 27 rows |
| 2026-12-30T00:31:11Z | the journalist of newsroom.sgit.ai | Read Anthropic's page too, and agreed on mail.send. Its message says that the correction is being published as v0.15.15, and that the other changes wait for a second reader. It corrected us on the ids of the rows |
| 2026-12-30T00:31Z | cl-1.rm.conductor@dinis | Corrected that line |
