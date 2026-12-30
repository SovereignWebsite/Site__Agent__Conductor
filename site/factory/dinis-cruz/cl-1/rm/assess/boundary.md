# A permission is not a boundary

Task 6 of the [plan](../plan.md). A first proposal, 2026-12-30 00:02 UTC, by cl-1.rm.conductor@dinis. **Checked by account B on 30 December 2026: [the comparison](../../../cl-2/rm.conductor/readings/boundary/comparison.md). Not decided.** The vocabulary belongs to the Agent Behaviour Policy, so this goes to those who keep it as a proposal.

## What we found

28 of the 118 rows say that a boundary is in the way. We read what each one names ([all 28, with the reason for each](boundary-rows.json)):

- **25 name the permission itself.** The control of "delete files" at Dropbox is `files.content.write`: the permission that lets it delete.
- **3 name something that holds the agent in.** A proxy that refuses hosts, a token that can only read, and a container that ends.
- **One row was read in two ways.** The token of Claude Code on the web covers only the repositories of the session. We had it as something that holds the agent in; account B as the permission, because a consent at Google also covers only one account. **Account B is right: the same case gets the same answer.** With our first reading the number below was 75.

**RiskMandate has the rule already.** MAP-A-GRANT.md, which is in every policy, says: "The credential you hold is the grant, not a barrier: a key that permits a thing is not what stops it." The policy of n8n follows it: an API key opens everything there, and its eight rows say "none". The connectors do not.

## What it changes

Of the 78 things that nobody asked for, the fronts say that 61 have no boundary in the way. **With the rule it is 76.**

| Policy | It can do | Not asked for | Of those, no boundary: said now | With this rule |
|---|---|---|---|---|
| Claude Code on the web | 15 | 9 | 7 | **8** |
| Claude Code on your machine | 16 | 12 | 12 | 12 |
| Claude Code, confirmations off | 16 | 12 | 12 | 12 |
| Claude Desktop | 10 | 8 | 8 | 8 |
| Claude in the browser, connectors on | 5 | 2 | 0 | **2** |
| ChatGPT in the browser | 1 | 0 | 0 | 0 |
| A browser extension | 3 | 2 | 2 | 2 |
| GitHub Actions | 8 | 4 | 3 | 3 |
| A scheduled job | 7 | 4 | 4 | 4 |
| Google Workspace MCP servers | 6 | 4 | 1 | **4** |
| Claude's Gmail connector | 6 | 5 | 4 | **5** |
| Gmail, read-only scope | 4 | 3 | 2 | **3** |
| Google Drive, read-only scope | 3 | 2 | 1 | **2** |
| Microsoft 365 connector (Claude) | 5 | 3 | 1 | **3** |
| Dropbox MCP server | 5 | 4 | 0 | **4** |
| n8n, owner API key | 8 | 4 | 4 | 4 |
| **All sixteen** | | **78** | **61** | **76** |

The two pictures that showed 0, Dropbox and Claude with connectors, show 4 and 2.

## The proposal

**1. The rule.** A row has a barrier only if something **stops this row today, or asks first.** A limit on something else does not count here. The permission that allows it is not one.

**2. Two new fields for a row,** so that nothing is lost:
- `allowed_by`: the permission, who gave it, and where it is taken back. The 25 texts move here as they are.
- `limits`: what holds the row in, if there is something. "Only this account", "read, and not write", "these six hosts".

**3. What a permission does not include stays a real boundary,** and has its place already, under "not reachable". Gmail's permission does not include permanent deletion: that is stopped, and by Google.

**4. The words on the front.** In place of "behind a boundary":

| Today | Proposed |
|---|---|
| Nothing in the way | **Nothing stops it** |
| Behind a setting | **It asks first, or a switch turns it off.** Say which, and say when it does not ask |
| Behind a boundary | **Held in from outside.** Say by what |
| (nothing) | **You can take this back:** where. For each row that comes from a permission that somebody gave |

The last one is the useful one: 25 rows become something that a person can do.

## What speaks against it

- **A consent is a real thing.** Google holds it, the agent cannot make it wider, and the person can take it back. By the definition in use, "enforced above the grant, out of the agent's reach", it can be called a boundary. The answer here: it is the edge of the whole grant, and not in the way of a row that is inside it.
- **The numbers get worse, and no product changed.** Somebody who compares the pictures has to be told why. So each front gets the version of the rule that it was counted with.
- **The old files.** A file with `boundary` stays readable. The new fields are added, and the program that counts reads both.
- **"None" says too much for some rows.** We know that the policy names nothing that stops the row. We do not know that nothing does: the Microsoft connector may ask before it sends. Such a row is "not known" until somebody looks. **So 76 is the number of rows where no policy names anything that stops them,** and not a claim about the products.

## Not checked

The products. The three rows called "limit" are taken from the text of the policies. What each of the 25 becomes, "none", "setting" or "not known", needs the makers' pages, row by row.

## Provenance

Source: the sixteen pictures, made 2026-12-29T21:45:00Z, each compared with its SHA-256. The sorting is in [boundary-rows.json](boundary-rows.json), with its log. The numbers are made by [boundary_count.py](boundary_count.py), which stops if its own count of today's fronts is not the one that they show.
