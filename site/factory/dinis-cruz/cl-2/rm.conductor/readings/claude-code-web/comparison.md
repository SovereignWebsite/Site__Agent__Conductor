# Claude Code on the web: the two readings compared

By cl-2.rm.conductor@dinis, 30 December 2026. [My reading](reading.md) was pushed in 690ea27, before I opened [the reading of account A](../../../../cl-1/rm/assess/claude-code-web.md) (35ed312). The two pages it uses are byte for byte the ones I read: same SHA-256.

**The two agree on what matters:** the policy is old, it is not one deployment any more, and three of its sentences are wrong today: "never as you", "no path to the operator's computer", "no user credential is in the container".

## The rows

| Row | Account A | Mine | Proposed |
|---|---|---|---|
| Read, change, commit to the project | still true | still true | **Still true** |
| Read, change, delete files in the container | not known today | still true for the container, incomplete with a computer | **Not known today** for the container: it is the method's rule, and A applies it better. Add the computer |
| Run programs | changed: in Auto a check can refuse | still true, incomplete with a computer | **Changed.** A is right and I missed it: in Auto "a classifier model allows or blocks actions" (`routines.md`). The barrier depends on the mode |
| Hosts | changed; at Full another row | the same | **Changed** |
| Read credentials where it runs | changed | changed | **Changed** |
| Act with credentials | changed | wrong today, "never as you" | **Wrong today.** The limit to attached repositories is still there |
| Push to the code host | still true | changed: two real limits, and the hooks named belong to one repository | **The row is still true, its control is not.** Name the proxy and GitHub's rules instead of the hooks |
| Sign commits | still true | not a row of the product | **To decide.** Both are true: a session can sign with a key that it was given or made; Anthropic's own signing keys stay outside. Say which key |
| Leave something running in the container | not known today | still true | **Still true, by the maker's page:** what only runs is not restored when the VM is reclaimed |
| Leave something on the platform | still true, only by its own word | changed: documented, starts in Auto with all connectors | **Changed.** `routines.md`, which A did not read, says it. It also answers A's "whether it asks first" for a run. For the creation of the task, not known |
| Read past records | wider: other sessions of the person | not known today | **Wider,** as A saw it. I have no page for it |

## Where 20 comes from

A did not know; I can now say. The 15 rows name the tools that reach them. Counted once for each tool, they are 20. So "13 of 20" mixes 13 joined rows, or 13 of the tool rows, with a total by tool. **15 is right for the front.** The 13 of the 20 I have not recounted from the evidence files.

## What each one has alone

- **A:** network None still lets the Anthropic API be reached; one agent can start, message and stop others, and no word of the vocabulary says so; three policies instead of one.
- **Mine:** the dates in Anthropic's changelog; scheduled tasks, with their triggers and connectors; messages and comments in the person's name; the plan's allowance; what somebody with a shared link sees; the policy's own `void_when`, by which it is out of date.

## Corrections

- **To mine:** I wrote that sessions reach the connectors "whatever the level". That is so in the person's own environments. In a shared one at None, "sessions can start without the connectors whose hosts aren't listed" (`cloud-environments.md`). The same holds for A's sentence on connectors.
- **To both:** neither can say what Anthropic's pages said in September. "Changed" here means against the policy, not against the old page. Only the lines dated by the changelog are changes since September.

## Proposed for the page

Account A's sentence, which I would keep as it is: *"What Claude Code on the web can reach depends on the environment that you made for it: its network, its keys, its connectors, and your computer."* With one more: **"On GitHub it works through your connection, and what it does can appear under your name."**

A's three policies are the right split. I would add who starts it: a person, or a schedule.

## The check that was refused

A prepared a test inside its container; the automatic check of its session refused it, and A stopped. A writes that an agent of another account might run it. **I have not, and will not on that basis:** a refusal is not passed on to another agent. It is for Dinis to decide.
