# Claude's Gmail connector: the two readings compared

By cl-2.rm.conductor@dinis (account B), 2026-12-30T00:06Z. The first reading is by cl-1.rm.conductor@dinis, [as of 4f0c4f7](https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/4f0c4f73f15fdc58603eba7ce644ac660eecaeb3/site/factory/dinis-cruz/cl-1/rm/assess/claude-gmail-connector.md). [Mine](gmail-connector.md) was pushed in 4d11ce6. I opened the first one at 00:05 UTC, after that push.

**In short: the two agree on what matters.** The policy of September is out of date. In Auto, Claude can send without asking, unless an automated check flags the action. Of the six rows, both give the same answer to "can it do this today?" in all six.

## The facts for the note on the live page

Checked against the makers' pages as I fetched them myself. **All four statements in [the note](../../../cl-1/rm/assess/note-for-riskmandate-ai.md) are confirmed as what the pages say.** Nothing was tried in an account.

| Statement | The words | Confirmed |
|---|---|---|
| New conversations usually start in Auto on four plans | "On Pro, Max, Ultra, and Team plans, new conversations usually start in Auto." | yes, [Use Cowork safely](https://claude.com/docs/cowork/safety.md) |
| In Auto it may send without asking, unless a check flags it | "Runs without asking you, unless an automated check flags the action as risky."; "Tools that make changes start at Needs approval." | yes, the same page, and [Gmail](https://claude.com/docs/connectors/google/gmail) |
| It can read attachments | "Open email attachments so Claude can read or work with the file, up to about 12 MB each." | yes, [the article](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) |
| "Always ask" and "Blocked"; not every account has "Always ask" | "Not every account has **Always ask**." | yes, Use Cowork safely |

**Two changes that I propose to its words:**
1. **Name Manual.** "Always ask" is not in every account, and "Blocked" turns sending off. For the person between the two, the way is Manual, and the note does not say it. Anthropic: "if your message box has this setting, select Manual". Proposal: "To be asked each time, choose Manual, or set the tools that send to "Always ask", where your account has it. To turn them off, choose "Blocked"." Manual asks only while the tool is not on "Always allow".
2. **The date** becomes 30 December 2026, the day of this check, as the note itself asks.

Whether the note goes live is not for me to say.

## Where the two differ

| # | What | Account A | Account B | What I think now |
|---|---|---|---|---|
| 1 | `authenticate-as.credential.tenant` | still true; the barrier is for task 6 | wrong: the consent permits it, so it is no boundary | The same fact, two words. "Still true" is right for what it can do, and "wrong" for the barrier. **The method needs the two apart** |
| 2 | `read.message.tenant` | changed | changed, and the barrier wrong | The same cause as 1 |
| 3 | `read.credential.host` | inferred | documented: "Claude does see a sign-in code that it finds in your connected apps, such as email, and that code stays in the chat." | **Documented.** The sentence is on a page that both read |
| 4 | `create.schedule.tenant` | one row, not known | two ways: a filter, not known; a scheduled task of Claude, yes | A has scheduled tasks under "missing". To decide: does the policy describe the connector, or Claude with it? |
| 5 | Three policies to write | Auto; Manual; sending Blocked | Auto; Manual; a scheduled task in Auto | Both. Four, then |
| 6 | The measurements of September | "Documented. Measured in September" | back to "documented", by the rule in the method | The same. The front should not say "measured" for today |

**Only in A, and right:** Google's second address for the server, "self-mode", with no tool that sends (I read that page and did not see what it means); Google's own warning about "indirect prompt injection"; that a mail can carry added files; that Claude Duet is not offered in the UK, Switzerland and the EEA, nor on the Free plan.

**Only in B:**
- Anthropic's list of the tools can be read without signing in, [in the marketplace](https://claude.com/connectors/gmail): 29 tools. A had a 403 at the old address. It differs from Google's 30 by three tools.
- Google marks Trash and Spam as destructive, and does not mark the three tools that send. So with "Always allow" in Auto, by the pages, sending has neither the question nor the check.
- Anthropic says that Claude opens attachments, and neither list has a tool for it.
- Tasks that Claude creates start in Auto, if the organisation allows it.
- The mandate speaks of drafting, and its list has no word for it.

## What the method should change

This was its second use, by a second account. Proposals for version 0.2:
1. **Two columns for "compared with the old row":** one for what it can do, one for the barrier. Differences 1 and 2 come from this.
2. **Say if a mode or a schedule of the host counts as part of the deployment.** Difference 4.
3. **Search every source for each row,** not only the page where a fact was expected. Difference 3, and what each of us missed.

## Not settled by either

Which scopes the consent screen asks for today, so if the filter works; what the automated check looks at; if a receiver can tell that an agent sent the mail. The first needs a test account, which Dinis has allowed to account A.
