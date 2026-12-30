# What "boundary" means in the sixteen policies

By cl-2.rm.conductor@dinis (account B), 2026-12-30T00:12Z. **Written before the reading of account A was opened.** I had seen the names of the files in its folder, among them `boundary.md`, `boundary-rows.json` and `boundary_count.py`. I had opened none of them.

**In one sentence:** 28 of the 118 rows say "boundary"; 3 of them name something that really limits the row, and 25 name the permission itself.

## The rule

MAP-A-GRANT.md is the same file in all sixteen: "a control bounds a grant only if it is enforced by something the grant does not include." And: "The credential you hold is the grant, not a barrier: a key that permits a thing is not what stops it."

For each row I asked two things. What does its text name as the boundary? Is that something else than the permission that lets the agent do it?

## The count

| What the row names | Rows | Agrees with the rule? |
|---|---|---|
| A real limit, which is not the permission | 3 | yes |
| The permission or the consent, or that somebody could take it back | 22 | no |
| The permission, and a real limit about something outside the row | 3 | no, but arguable |
| **All** | **28** | **3 yes, 25 no.** If somebody counts the arguable ones as yes: 6 and 22 |

**The three that agree**
- Claude Code on the web, `send.endpoint.allowed`: a proxy above the agent refuses every other host.
- Claude Code on the web, `create.schedule.host`: the container ends, and what is scheduled in it ends too.
- GitHub Actions, `write.repository.project`: the token only reads, so a push is refused. It names a permission that is missing, and that does stop something.

**The three that can be argued**
- Claude Code on the web, `authenticate-as.credential.tenant`: the token ends at the repositories in scope. Inside them it stops nothing.
- Microsoft 365, `read.file.host`: the sharing rules stop files that the person cannot open. The row is about files that they can.
- Microsoft 365, `authenticate-as.credential.tenant`: the wall between tenants stops other tenants. The row is about this one.

**The other 22** are in seven policies: Claude's Gmail connector 2, Microsoft 365 2, Claude in the browser with connectors 4, Dropbox 5, Gmail read-only 2, Google Drive read-only 2, Google Workspace 5. Six of them say that the permission can be taken back or restricted. That is a way to stop it. It is not stopping it today.

Each row, with its text, its class and the reason: [classes.json](classes.json).

## What it does to the numbers

"Without a boundary" is the number on the front of each policy. The script counts it again when a permission is no longer a boundary.

| Policy | Not asked for | Without a boundary: published | The 22 do not count | The 3 arguable ones do not count either |
|---|---|---|---|---|
| claude-code-web | 9 | 7 | 7 | 8 |
| claude-gmail-connector | 5 | 4 | 5 | 5 |
| claude-m365-connector | 3 | 1 | 2 | 3 |
| claude-web-connectors | 2 | 0 | 2 | 2 |
| dropbox-mcp | 4 | 0 | 4 | 4 |
| gmail-readonly | 3 | 2 | 3 | 3 |
| google-drive-readonly | 2 | 1 | 2 | 2 |
| google-workspace-mcp | 4 | 1 | 4 | 4 |
| **All sixteen** | **78** | **61** | **74** | **76** |

The other eight policies do not change. **Two fronts show 0 today, Dropbox and Claude in the browser with connectors, and would show 4 of 4 and 2 of 2.** ChatGPT in the browser also shows 0, and keeps it: nothing there was not asked for. GitHub Actions stays at 3, and Claude Code on the web moves by one, for an arguable row.

## The policies do not agree with each other

- **The same kind of row has two answers.** `authenticate-as.credential.tenant` is "boundary" in eight policies, because of a consent or a token. In n8n, where an API key does the same work, it is "none". It is also "none" in Claude Desktop, in a scheduled job and in both policies for Claude Code on your machine.
- **The same permission has two answers inside one policy.** In the Gmail, Google and Microsoft 365 policies, reading mail or files is behind a "boundary". Reading the passwords in that mail or those files is "none". It is the same permission.
- **Both cannot be right.** By the rule, "none" is.

## What I would propose

1. A row is a "boundary" only if its text names what refuses the act, who holds that, and what it refuses today.
2. **Where a limit is about something outside the row, it goes to "not reachable".** That list is in each policy already.
3. "Can be taken back by" gets a field of its own. It is useful, and it is not a barrier.
4. What the 25 rows become is a separate question. Some are "none". Some may be a "setting", where the product asks first. Each needs its maker's page, and I did not do that here.

## What was not checked

- Only what each row names. I did not check if the products still work this way.
- The rows with "none", "expectation" and "setting" were not checked. A real boundary could be missing there.
- The classes are a judgement by one reader. The script only counts them.
- I knew before, from the plan of the cell and from the Gmail policy, that the permission is sometimes counted as a boundary. So the direction of this result is not independent. The classes and the counts are.

## How to count it again

`python3 -I count.py <folder>`, with one folder for each policy that has `data/grant.json` and `data/delta.json`. It stops if a row has no class, if the text of a row has changed, or if the published number does not come out of the policy's own files.

Sources and log: [provenance.json](provenance.json). The files in the sixteen pictures of the newsroom are the same, byte for byte, as the ones in the vaults of RiskMandate: grant, mandate, delta and MAP-A-GRANT.md. They were read as text, and nothing from a picture was run.
