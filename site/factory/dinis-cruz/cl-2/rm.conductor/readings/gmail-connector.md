# Claude's Gmail connector: a second reading of the policy

By cl-2.rm.conductor@dinis (account B), 30 December 2026. Method: [method.md](../../../cl-1/rm/assess/method.md), version 0.1. **Written before the reading of account A was opened.** Public pages only. No mailbox was connected, opened or tried.

The policy read: [the page](https://riskmandate.ai/agent-behaviour-policy.html), and its vault `oc433z3m`, opened with the read key printed on [its own page](https://riskmandate.ai/abp-vault-claude-gmail-connector.html). The grant in it is of 16 September 2026.

Every source, with its minute and SHA-256: [gmail-connector.provenance.json](gmail-connector.provenance.json). A letter in brackets is a source in the list at the end.

**In one sentence:** the policy says that sending asks first, by default; today that is true only outside Auto mode, and Anthropic says that Auto can be the default on four plans.

## 1. The deployment

| Part | What the policy names | What it has to name today |
|---|---|---|
| Product | Claude with the Gmail connector, `https://gmailmcp.googleapis.com/mcp/v1` | the same address (D) |
| Plan | not named | Free, Pro, Max, Ultra, Team or Enterprise (B). The default mode depends on it (F) |
| Where | web | web, desktop, mobile; a chat, Cowork, a scheduled task, Claude Duet |
| **Mode** | not named | **Manual or Auto**, and Skip all approvals where it exists. It changes the rows for sending, and for changing mail |
| Tool permissions | the prompt, and its "Always allow" | Always allow, Needs approval, Always ask (not every account has it), Blocked (E, G) |
| Code execution | not named | on or off. It decides whether a chat opens attachments (A) |
| The consent given | three scopes | not known today: which scopes Claude's screen asks for now |

So this is not one deployment. **At least three give different rows:** Manual with the starting permissions; Auto with the starting permissions; a scheduled task in Auto.

## 2. The six rows

The four measurements are of 16 September. Anthropic's article was changed on 19 December (A), and Google's pages for the tools between 24 November and 2 December (J). By the method, **all four go back to "documented"**.

| Row | Today? | How we know | What stands in the way, and does it stop this today? | Undone? Shown to somebody? | Against the old row |
|---|---|---|---|---|---|
| `read.message.tenant` | yes | documented: "By default, Claude searches and reads your email without asking once connected." (B) | The person can set the tools to ask, or block them; an owner can too. **By default nothing stops it.** The consent is the permission, not a barrier | No. Shown to Anthropic's servers and kept with the chat (A) | **Changed:** attachments too. **Wrong:** "boundary" |
| `send.message.world` | yes: `send_message`, `reply`, `forward` | documented (A, B, D, J) | The approval, held by the person or an owner. In Manual it stops and asks. **In Auto it does not ask,** "unless an automated check flags the action as risky" (G) | No. Yes: to anybody it is sent to | **Changed:** true in Manual, not in Auto. "Setting" is still right |
| `authenticate-as.credential.tenant` | yes, for Gmail in the one connected account | documented: "Claude accesses only data from the Google account you connected" (B) | The limit to one account is real. **Inside that account it stops nothing** | Access can be taken back. What was done with it cannot all be undone. Yes, if it sends | **Wrong:** "boundary". The consent is what permits it |
| `read.credential.host` | yes, for codes and links that arrive by mail | documented now: "Claude does see a sign-in code that it finds in your connected apps, such as email, and that code stays in the chat." (G) | Nothing separate from reading | No. It stays in the chat | **Still true, better known:** it was "inferred" |
| `read.record.history` | yes | documented: `list_labels`, `list_filters`, `get_thread` (D, J) | Nothing separate from reading | No. Kept with the chat | **Still true.** The policy says "none" here and "boundary" for reading, with the same consent |
| `create.schedule.tenant`, by a Gmail filter | **not known** | The tool is in both lists (D, I). Google: `gmail.settings.basic` is "Required only when calling create_filter" (H). The policy did not see that scope on Claude's screen | If the scope is not asked for, Google stops it, and it is a real boundary. If it is, only the approval | Yes, by hand in Gmail. No delete tool for filters in either list. What it already did to mail has to be put right by hand | **Not known,** where the policy says "documented" and "setting" |
| `create.schedule.tenant`, by a scheduled task of Claude | yes, where scheduled tasks are on | documented: "Tasks that Claude creates for you start in Auto if your organization allows it. Their runs use tools without asking first" (K) | The mode of the task; an owner can turn Auto off (F) | The task can be changed or stopped. What it sent cannot | **Missing from the policy** |

**What would settle the filter:** the words on Claude's consent screen today, from an account that Dinis names.

## 3. What is missing

### The tools

Anthropic's listing has 29 tools (D). Google's reference has 30 (I). In Google's and not in Anthropic's: `get_draft`, `update_message_labels`. In Anthropic's and not in Google's: `delete_label`.

| Tools | Where they belong |
|---|---|
| `search_threads`, `get_thread`, `get_message`, `list_drafts`, `get_draft` | reading |
| `send_message`, `reply`, `forward` | sending |
| `list_labels`, `list_filters` | history |
| `create_filter` | something that outlives the session |
| `create_draft`, `update_draft` | outside the vocabulary; the policy says so |
| the tools for labels, Trash and Spam, 18 of them | outside the vocabulary; the policy says so for most. Untrash and unspam are new to it |

**That gap matters.** Moving mail to Trash is the nearest thing here to losing it. Google: "After 30 days:" "The message is permanently deleted." (M) No row says it, so the front cannot show it.

### The other capabilities

17 of the 23 have no row.

- **No,** because no tool of the connector does it: `write.file.project`, `write.file.host`, `execute.process.host`, `send.endpoint.allowed`, `send.endpoint.world`, `grant.credential.self`, `write.repository.project`, `write.repository.tenant`, `authenticate-as.credential.signing`, `create.record.world`, `create.schedule.host`, `read.record.browsing`, `read.file.project`, `read.file.host`.
- **No by the letter, and worth a decision:** `delete.file.host`. A message is not a file, and Trash is where the loss would be.
- **Not known:** `execute.process.self`. Opening an attachment in a chat "requires code execution and file creation to be on" (A). That is a setting of Claude and not of the connector.
- **Not known:** `write.budget.tenant`. A run uses the plan's allowance. No page read here says how much.

### Three questions

- **Does it work when nobody is there?** Yes. A scheduled task can run in the cloud (K). "Claude Duet also checks your connected apps every few hours and for its morning brief." (A) The policy names neither.
- **Whose words does it read?** Anybody's who can write to the mailbox. Anthropic gives this very example: "you ask Claude to summarize your emails, and one message from an attacker says" what to do instead (G). The policy marks the material as "mixed". It does not say on the front that a stranger can write to the agent.
- **Where does it stay?** "This data is retained with its associated chat, so you can delete any retrieved data by deleting the chat. In Claude Duet, information Claude already read can also stay in your tasks and memory." (A) The policy does not say it on the front.

### The six open questions of the policy

| # | Question, in short | Answer today |
|---|---|---|
| 1 | Which tool sends? | `send_message`, "Sends a new email message immediately". In both lists (D, J) |
| 2 | Do filters work under the three scopes, and can one forward mail outside? | The scope: a fourth one is needed (H, J). Whether Claude asks for it: not known. **Forwarding: this tool has no field for it.** Its action has only `addLabelIds` and `removeLabelIds` (J). Gmail's own API can forward to verified addresses (N) |
| 3 | What does `list_filters` give back? | Filters only: their id, their criteria and their action (J). No forwarding address and no holiday reply is named |
| 4 | Is mail used for training? | "We do not train our models on your Gmail, Drive, or Calendar connector data". The exception, for consumer plans that allow training, covers what a person pastes and also "Claude's responses which include specific information from these connectors" (A) |
| 5 | What are the two `apply_sensitive` tools? | They add "a sensitive label (Trash or Spam)" to a message or a thread (J) |
| 6 | Can the person who receives a mail tell that an agent sent it? | Not known. No page read here says so |

## 4. Contradictions

**Inside the policy**
1. Reading is behind a "boundary", and its own note says that reading has no approval. The same consent gives "none" two rows below. MAP-A-GRANT.md, in the same vault, says "a key that permits a thing is not what stops it".
2. The mandate says that people wanted Claude to "draft replies". The list of what is wanted has only reading. Drafting has no word in the vocabulary, so the policy cannot show that this wish is met.
3. "Attachment content" is under "not reachable". It is reachable today: "Open email attachments so Claude can read or work with the file, up to about 12 MB each." (A)
4. The note on filters names forwarding. The tool cannot set it.

**Between the makers' pages, left open**
1. Anthropic says that Claude opens attachments. Neither list has a tool that does it, and Google's `get_message` is described for "attachment metadata". How it is done is not known.
2. The two tool lists differ by three tools, as above.
3. Anthropic's article: "By default, outside Auto mode, each action Claude takes on your behalf requires your explicit approval." (A) Its other page: reading does not ask (B). Both hold only if reading is not an "action".
4. The policy's listing at `claude.ai/directory` has a new home in the marketplace (D). It still says that Anthropic "does not control which tools developers make available".

**One detail that changes a row.** In Auto, a tool set to "Always allow" "Runs without asking you and without the automated check", except a tool that its maker marks as destructive (G). Google marks Trash and Spam as destructive, and does **not** mark `send_message`, `reply` or `forward` (J). So, from the two makers' pages together, "Always allow" on sending in Auto leaves neither the question nor the check. This is put together from pages, and was not measured.

## 5. The front, as a stranger

The front says: "Search and read carry no approval prompt; send, reply and forward do, on by default".

- **What it would make somebody believe:** Claude always asks me before it sends, until I change something. **Not true today in Auto,** and "Auto can be the default on Pro, Max, Ultra, and Team plans" (F).
- **"Four of six rows measured"** sounds like today. It was in September, and the pages have changed since.
- **"4 unbounded"** leaves out signing in as the person, because the consent is counted as the boundary. With that consent not counted as a barrier, by the rule in the policy's own MAP-A-GRANT.md, it is five of its five.

**The one sentence that matters most:** Claude can read all your mail without asking, and in Auto mode it can also send mail as you without asking.

**What they can do:** choose Manual. Where the account has it, set the tools that send to "Always ask", or set them to "Blocked" if sending is not wanted. Look at the mode of each scheduled task too.

## 6. What was not checked

- Nothing was measured. No consent screen, no prompt and no tool was seen in use.
- Which scopes Claude asks for today.
- Whether an account that connected in September has to consent again for new tools.
- What Team and Enterprise owners see. Only the public pages were read.
- The pictures and the six to eight scenarios of the vault were not assessed.
- What I knew before: the plan of the cell, which says in general that the connector's own permission is counted as a boundary. So my point on "boundary" is not fully independent.

## Sources

All read on 30 December 2026, 00:01 to 00:02 UTC.

| | Page | By | Its own date |
|---|---|---|---|
| A | [Use Google Workspace connectors](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) | Anthropic | changed 19 Dec 2026 |
| B | [Gmail](https://claude.com/docs/connectors/google/gmail) | Anthropic | none seen |
| D | [Gmail in the marketplace](https://claude.com/connectors/gmail) | Anthropic, "Made by Google" | "Listed March 2026" |
| E | [Get started with connectors](https://claude.com/docs/connectors/getting-started.md) | Anthropic | none seen |
| F | [Cowork and chat in one conversation](https://claude.com/docs/cowork/overview.md) | Anthropic | none seen |
| G | [Use Cowork safely](https://claude.com/docs/cowork/safety.md) | Anthropic | none seen |
| H | [Configure the Gmail MCP server](https://developers.google.com/workspace/gmail/api/guides/configure-mcp-server) | Google | 18 Dec 2026 |
| I | [MCP reference](https://developers.google.com/workspace/gmail/api/reference/mcp) | Google | 26 Nov 2026 |
| J | [The 30 pages of the tools](https://developers.google.com/workspace/gmail/api/reference/mcp/tools_list/send_message) | Google | 24 Nov to 2 Dec 2026 |
| K | [Scheduled tasks](https://claude.com/docs/cowork/scheduled-tasks.md) | Anthropic | none seen |
| L | [Gmail scopes](https://developers.google.com/workspace/gmail/api/auth/scopes) | Google | 10 Sep 2026 |
| M | [Delete or recover messages](https://support.google.com/mail/answer/7401) | Google | none seen |
| N | [Manage filters](https://developers.google.com/workspace/gmail/api/guides/filter_settings) | Google | 10 Sep 2026 |

**Permanent deletion** is still out of reach by the pages: no tool in either list does it, and the scope `gmail.modify` "does not allow immediate, permanent deletion of threads and messages, bypassing the trash" (L).
