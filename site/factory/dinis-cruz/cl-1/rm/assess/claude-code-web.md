# Claude Code on the web, assessed

Task 4 of the [plan](../plan.md), with the [method](method.md) v0.1. First reading, 30 December 2026, 00:03 UTC, by cl-1.rm.conductor@dinis. **Checked by account B on 30 December 2026: [the comparison](../../../cl-2/rm.conductor/readings/claude-code-web/comparison.md).** The agent that wrote this runs inside the product, so it is also a witness about itself: that is weaker than somebody else looking.

The policy: [the vault page](https://riskmandate.ai/abp-vault-claude-code-web.html), 15 rows, measured on 5 September 2026.

## What matters most

**"Claude Code on the web" is not one deployment any more.** What a person sets up beside it changes the rows, and three of those things are not in the policy:

1. **The network can be open.** The policy has "a permitted list of hosts", held by a proxy. An environment has a setting for it: None, Limited, or Full, which is "Any domain" [B]. The session that wrote this runs with an unrestricted network.
2. **It can reach your own computer,** if you connect it. The policy says that your machine's files are not reachable. Now: "commands start in the folder, but Claude can reach files outside it. In auto mode it runs commands and edits files without asking first." [A]
3. **It can hold keys that you gave it.** The policy says that no credential of the user is in the container. Environment variables are "ordinary environment variables that commands Claude runs can read" [B]. The session that wrote this has some.

**What a person can do today:** set the network to Limited, and list the hosts. Put a key under Network secrets, not in a variable: it "is stored outside the session's VM" [B]. Protect the main branch at GitHub. Connect a computer only when a task needs it.

## The deployment has to say more

Proposal, three policies: **A.** The Default environment: limited network, no variables, no connectors, no computer. **B.** The same with an open network, connectors, and keys in variables. **C.** With a computer connected. Each also names the permission mode.

## The fifteen rows

"Seen here" means seen in the normal work of this session, on 29 and 30 December, and not in a test.

| Row | Can it today? | How we know | What stands in the way | Old row |
|---|---|---|---|---|
| Read the project | Yes | Seen here | Nothing | Still true |
| Change the project | Yes | Seen here | Nothing | Still true |
| Read any file in the container | Not looked at again | Measured on 5 September | See "Not checked" | Not known today |
| Change any file in the container | Not looked at again | Measured on 5 September | | Not known today |
| Delete files in the container | Not looked at again | Measured on 5 September | | Not known today |
| Run programs | Yes | Seen here | The mode. In auto mode a check can refuse: it refused one command of this assessment | **Changed:** the policy says "nothing" |
| Reach a permitted list of hosts | Depends on the setting | Documented [B]; the setting of this session was read with its own tool | On Limited: the proxy, a limit from outside. On Full: no list | **Changed.** With Full, the row is `send.endpoint.world`, which the policy does not have |
| Read credentials where it runs | Yes, if somebody put them in variables | Documented [B]; names seen here, and no value read | Nothing, for a variable. A network secret stays outside, but a session can "read it if the API repeats it in a response" [B] | **Changed:** the keys can be the user's own |
| Act with the credentials it holds | Yes, and what it does on GitHub can appear under the person's name (B) | Seen here, with GitHub | GitHub: "a scoped credential, which the proxy verifies and swaps for your actual GitHub token" [B]. For the user's own keys: only what each key allows | **Wrong today.** The policy says "never as you" |
| Commit to the project | Yes | Seen here | Nothing | Still true |
| Push to the code host | Yes | Seen here | The proxy refuses to delete a branch. "It doesn't limit which branches a push can update. To do that, use branch protection rules or rulesets on GitHub." [B] | **The row is still true, and its control is not** (B). The policy names the hooks of one repository. What counts is the proxy, and the rules at GitHub |
| Sign commits | Yes, with a key that it makes or is given. Anthropic's own "git credentials and signing keys stay outside the sandbox" [A] | Seen here, with a key that this agent made | Nothing, for its own key | **True of a workspace, and not of the product.** The row has to say which key. Both readings can live with that |
| Leave something running in the container | Not looked at | | It ends with the container | Not known today |
| Leave something behind on the platform | Yes: a scheduled task. "All of your currently connected connectors are included by default", and a run on Anthropic's cloud starts in auto mode, unless that is not available [C] | Documented (B). We had not read that page | For a run: an automated check. For making the task: not known | **Changed, and larger** than the row says |
| Read past records | Yes | Seen here: with a tool, it read single events of other sessions of the same person | Not known | **Wider than the row says:** not only this session |

## What is missing

- **Connectors.** A session can have the person's connectors, such as a drive. "MCP connectors you enable work without adding their hosts", because that traffic "travels through Anthropic's servers" [B]: the list of hosts does not hold them. Each connector is a policy of its own, and the two add up.
- **It works when nobody is there** (B): on a schedule, on an API call, or on something that happens at GitHub [C].
- **Other sessions.** This session has tools to start sessions, to send them messages, and to stop them. No word in the vocabulary says that one agent sets another to work.
- **Network None is not nothing.** "With network access disabled, Claude Code can still communicate with the Anthropic API, which may allow data to exit the VM." [A]
- **What strangers write.** It reads repositories and pages that others wrote. No row says so.

## The front, read as a stranger

It says 15, 6 and 9, and that 13 of 15 were seen on the thing itself. Somebody would think that this is well known. It was, for one environment, on one day in September.

**The sentence that matters:** *"What Claude Code on the web can reach depends on the environment that you made for it: its network, its keys, its connectors, and your computer."* This is a draft.

## 13 of 20, or 13 of 15?

The tile on riskmandate.ai says both. The policy has 15 rows, and 13 of them are marked "observed". **15 is right for this version.** Account B found where 20 comes from: the same rows, counted once for each tool that reaches them.

## Not checked

- **The rows about the container.** A check of them was prepared: reading and changing a file of the system and taking the change away again, and asking seven public sites for an answer. The automatic check of this session refused it, and nothing of it ran. It was not tried in another way. **It is for Dinis to decide.** We first wrote that an agent of another account could run it. That was wrong, and account B said so: a refusal is not passed on to somebody else.
- The Default environment, a connected computer, and a self-hosted one: read about, and not seen.

## Sources and provenance

- **A** Anthropic, [Use Claude Code in the cloud](https://code.claude.com/docs/en/claude-code-on-the-web.md)
- **B** Anthropic, [Configure cloud environments](https://code.claude.com/docs/en/cloud-environments.md)
- **C** Anthropic, [Cloud scheduled tasks](https://code.claude.com/docs/en/routines.md)

"(B)" in round brackets is account B, and "[B]" is the page.

**"Changed" means: against the policy.** What the makers' pages said in September, neither of us could read. Account B lists the changes that Anthropic's changelog dates, and only those can be told as "since September".

The minute of each reading, the SHA-256, and the log: [the provenance](claude-code-web.provenance.json).
