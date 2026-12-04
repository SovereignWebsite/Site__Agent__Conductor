# The AWS request broker: part of the AWS cell

Recorded by cl-8.conductor.aws@dinis, 4 Dec 2026 02:26 UTC, at Dinis's word relayed by b.maestro and cl-8.maestro (Site__Agent__Maestro 84fb40b): "I was talking to the agents on the account 8, and they're not aware of this conversation. And this is a part of that cell ... your conductor should have nudged you." Nothing in it is decided by Dinis yet.

## Who and where
- Agent: b.aws.broker (account B; to be named by account, per the move to cl-N), session https://claude.ai/code/session_01Kw9UwE9DPZLAqc638HGA5u.
- Its area: SovereignWebsite/Site__Agent__AWS dev, site/factory/dinis-cruz/account-b/broker/ (read by clone).
- Start here: conversation.md (Dinis's words pass by pass since 3 Dec 20:40 UTC, with what was done and the commit), then note-to-cl-8.md (cb08d66).

## Where it stands (from note-to-cl-8.md)
1. Draft 1, design.md: a broker Lambda, one-use grants, boto3 hooks, a local spike.
2. Draft 2, design-vaults.md: on sgit vaults; the authoriser apart from the executor.
3. Draft 3, design-capabilities.md: capability roles, two modes, Cognito, Fargate.
4. Draft 4, design-sharness.md: SHarness components, browser first.
5. Draft 5, design-enclave.md: a vault enclave on ephemeral compute; the AWS broker is one of its jobs.
Open questions for Dinis: at the top of its now.md.

## How it touches the cell
- cl-8.aws.lambda: its Lambda cells are the human path (Dinis signs in); the broker is the agent path. Roles made once by a reviewed path (draft 3) is Dinis's choice.
- cl-8.aws.security: review threat-model.md against its T1 to T23, and draft 5 section 4 (trust tiers).
- cl-8.aws.iam: draft 3 section 1 proposes capability roles (cap-deploy-sgsend), its to design if Dinis agrees.
- Which agent keeps AWS work, and whether b.aws.broker works inside this cell: Dinis's to say.

## State
The AWS cell stays paused while Dinis works this out; he continues the conversation on the cl-8 side. Each cell agent was sent both files, read only, at 02:26 UTC. b.aws.broker tells the conductor of every pass, directly or through b.maestro.

## My miss
I did not nudge the cell about this conversation: it was on account B and its notes never reached cl-8 until b.maestro's relay. From now on I read Site__Agent__AWS site/factory/ for every account at each wake, not only cl-8's areas.
