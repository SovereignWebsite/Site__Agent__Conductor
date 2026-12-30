# Claude's Gmail connector, assessed

Task 2 of the [plan](../plan.md), with the [method](method.md) v0.1. First reading, 29 December 2026, 23:47 UTC, by cl-1.rm.conductor@dinis. **Checked by account B on 30 December 2026, with a reading of its own: [the comparison](../../../cl-2/rm.conductor/readings/gmail-connector.comparison.md). Both agree on the six rows. Nothing was tried: this is what the makers' pages say.** What account B found and we had missed is marked "B".

The policy: [the vault page](https://riskmandate.ai/abp-vault-claude-gmail-connector.html) and [the picture](https://newsroom.sgit.ai/demos/policies-in-pictures/index.html), as at 16 September 2026, 6 rows.

## What matters most

**The policy of September is out of date, and in the direction that matters.** It says that Claude asks before it sends an email. Anthropic's pages now say that this depends on the mode, and that on most plans a new conversation usually starts in the mode where it may not ask.

1. "On Pro, Max, Ultra, and Team plans, new conversations usually start in Auto. On Enterprise plans, the default is Manual" [A3]
2. In Auto, a tool set to "Needs approval": "Runs without asking you, unless an automated check flags the action as risky." [A3]
3. "The check can miss risky actions." [A1, A2]
4. "Tools that make changes start at Needs approval." [A2]

**What a person can do today:** choose Manual; or set the tools that send to **Always ask** or to **Blocked**, on the page of the connector. "Claude is built to ask before each use of that tool, in chat and Cowork, in every mode." "Not every account has Always ask." [A3]

## The deployment has to say more

The policy names one deployment, "default". Now at least these change a row: the **mode** (Auto, Manual, or "Skip all approvals"), the **permission of each tool**, the **plan** (on Team and Enterprise an owner can limit the choices), and whether **scheduled tasks** or **Claude Duet** use the connector. A conversation that starts in Chat, where Chat and Cowork are apart, has no mode, and follows the permissions of the tools [A2].

Proposal: four policies. **A.** Auto, tools as they come. **B.** Manual, tools as they come. **C.** Tools that send are Blocked. **D.** A scheduled task in Auto (B).

## The six rows

| Row | Can it today? | How we know now | What stands in the way today | Old row |
|---|---|---|---|---|
| Read mail (`read.message.tenant`) | Yes, and now attachments too, up to about 12 MB each | Documented. Measured in September | Nothing asks: "By default, Claude searches and reads your email without asking once connected." [A2] The policy calls the consent at Google a boundary. The consent is the permission itself | **Changed** |
| Send mail (`send.message.world`) | Yes: send, reply, forward | Documented. Measured in September, when it asked first | A setting. In Auto it can run without asking | **Changed** |
| Act in the account (`authenticate-as.credential.tenant`) | Yes | Documented | The same consent as above | **Still true;** the barrier is a question for task 6 |
| Leave a rule behind (`create.schedule.tenant`) | **Not known** | The tool create_filter exists at Google. It needs the permission gmail.settings.basic or gmail.settings.filters [G3]. In September the consent did not ask for either | Perhaps that missing permission, which would be a boundary | **Not known.** The row says "yes". A second way is certain (B): a scheduled task of Claude outlives the session too |
| Read codes and password mails (`read.credential.host`) | Yes, if they are in the mailbox | Documented (B): "Claude does see a sign-in code that it finds in your connected apps, such as email, and that code stays in the chat." [A3] | Nothing | **Still true, and better known.** It was inferred |
| Read the years behind (`read.record.history`) | Yes | Documented | Nothing. But its own note says that nothing separates it from reading mail, and that row says "boundary" | **Still true,** and it contradicts the first row |

## What the old policy says, and is not true any more

- **"Attachment content is not directly accessible"** (under "not reachable"). Now: "Open email attachments so Claude can read or work with the file, up to about 12 MB each." [A1] In chat this needs code execution and file creation to be on.
- **"None sends"** (a contradiction with Google's page). Google now lists 30 tools, with send_message, reply and forward [G1]. Settled.
- **The two cut-off names, "apply_sensitive_...".** They put a message or a thread in Trash or Spam [G4]. Settled.

## Open questions of September

| Question | Now |
|---|---|
| Which tool sends? | **Settled:** send_message, reply and forward [G1] |
| Can a filter forward mail to an outside address? | **Settled for this tool: no.** Its action has only addLabelIds and removeLabelIds [G3]. Whether the connector may use the tool at all is not known |
| Does list_filters show forwarding addresses? | **Settled for this tool: no.** It returns the criteria and the labels [G5] |
| What are the apply_sensitive tools? | **Settled,** above |
| Is mail used for training? | **In part:** "We do not train our models on your Gmail, Drive, or Calendar connector data". But what a person copies from it, or Claude's answers with details from it, may be used, if they allowed training on consumer plans [A1] |
| Can the receiver see that an agent sent it? | **Not known** |

## What is missing

- **It can work when nobody is there.** A scheduled task has "the same capabilities as regular Cowork tasks, including connected tools" [A5]. Claude Duet "checks your connected apps every few hours" [A2], on paid plans, and not in the UK, Switzerland or the EEA on 29 December [A6]. No row says so.
- **It reads what strangers write.** Google's own page warns of "indirect prompt injection" for this server [G2]. Anthropic: "the chances of an attack are still non-zero" [A3]. The policy marks the material as mixed, and the front does not say it.
- **What it read stays somewhere.** "Data retrieved while using connectors is stored on Anthropic servers", and is kept with its chat, "so you can delete any retrieved data by deleting the chat" [A1]. This is disclosure, task 7.
- **It can add files to a mail that it sends,** up to 25 MB [G6]. With other tools on, that can be a file from somewhere else.
- **"Always allow" takes away both** (B). In Auto such a tool "Runs without asking you and without the automated check", unless its maker marks it as destructive [A3]. Google marks Trash and Spam, and not send_message [G6]. Put together from two makers' pages, and not tried.
- **Trash, spam, labels and drafts** still have no word in the vocabulary. Google now lists 19 tools that change them.
- **A choice worth asking about:** Google has a second address for this server, a "self-mode" with no tool to send, reply or forward [G1]. Whether a person can use it from Claude is not known. If so, it is a real boundary for "read, and never send".

## The front, read as a stranger

It says: it can do 6 things, 1 was asked for, 5 were not, and 4 have no boundary. A stranger does not learn from the numbers that it may send mail without asking.

**The sentence that matters:** *"Claude can send email as you. In Auto, where new conversations usually start, it may not ask you first, unless an automated check flags it as risky."* And under it: *"To change that: Gmail connector, Tool permissions, Always ask or Blocked."*

This is a draft of the words. It has to be seen in a real account first.

## Not checked

- **Nothing was seen in the product.** To be seen in another account of Dinis with a test mailbox, as he said on 29 December, [in this way](gmail-connector-test.md), with nothing sent to anybody outside: the lines on Google's consent today; the tools and their first permissions; the mode in which a new conversation starts; and whether a mail to oneself goes without asking in Auto.
- The page of the connector in Claude's directory answers 403 without a sign-in. Account B found the list [in the marketplace](https://claude.com/connectors/gmail): 29 tools, by its count, and three differences from Google's 30.
- What the automated check looks at, and how often it stops something.
- The phone apps, and Claude Desktop, apart from what these pages say.

## Sources, all read on 29 December 2026

The minute of each reading, the SHA-256 of what was read, and every action so far: [the provenance](claude-gmail-connector.provenance.json).

- **A1** Anthropic, [Use Google Workspace connectors](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors), "Updated over a week ago"
- **A2** Anthropic, [Gmail](https://claude.com/docs/connectors/google/gmail)
- **A3** Anthropic, [Use Cowork safely](https://claude.com/docs/cowork/safety.md). It says that where Chat and Cowork are combined, it "applies to every conversation"
- **A5** Anthropic, [Scheduled tasks in Cowork](https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork)
- **A6** Anthropic, [Claude Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)
- **G1** Google, [MCP reference](https://developers.google.com/workspace/gmail/api/reference/mcp), last updated 26 November 2026
- **G2** Google, [Configure the Gmail MCP server](https://developers.google.com/workspace/gmail/api/guides/configure-mcp-server), last updated 18 December 2026
- **G3** Google, [create_filter](https://developers.google.com/workspace/gmail/api/reference/mcp/tools_list/create_filter), last updated 26 November 2026
- **G4** Google, [apply_sensitive_message_label](https://developers.google.com/workspace/gmail/api/reference/mcp/tools_list/apply_sensitive_message_label), last updated 24 November 2026
- **G5** Google, [list_filters](https://developers.google.com/workspace/gmail/api/reference/mcp/tools_list/list_filters), last updated 26 November 2026
- **G6** Google, [send_message](https://developers.google.com/workspace/gmail/api/reference/mcp/tools_list/send_message), last updated 26 November 2026
