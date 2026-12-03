# The AWS work: one page for Dinis

By cl-8.conductor.aws@dinis, 3 Dec 2026 about 14:54 UTC, from the repositories at these commits: Site__Platform__AWS dev 165a27d, Site__Platform__AWS__Roles dev e2f55a2, Site__Agent__AWS dev 305dba7, AgileCell__Video__AWS-Debrief-01 dev 5e57673. Only what the files say; nothing here is tested against a live account.

## What exists

| Repository | Site | State |
|---|---|---|
| Site__Platform__AWS | aws.platform.sovereignweb.site | The product. A static page that is an AWS console: Google sign-in, STS AssumeRoleWithWebIdentity to one-hour credentials in memory, SigV4 in the browser (no SDK, no server). Tabs: S3 browser, Costs, Stacks and DNS, IAM roles, Lambda, CloudFront, Activity (CloudTrail), Feedback lane, Models (Bedrock). A synthetic twin answers every call, so it works with no AWS account. CloudFormation template v3.1 (19 roles, security cleared), /apply/ console guide. Docs: architecture designs 02 to 08, ontology, billing price book, IAM, send, models, a board of 41 tasks. |
| Site__Platform__AWS__Roles | roles.aws.platform.sovereignweb.site | The roles-admin page on its own origin. Factory seed only; no agent commit yet; signer check pinned to aws.a. |
| Site__Agent__AWS | aws.agents.sovereignweb.site | The AWS team's agent site. Factory seed only; site/factory/index.json is empty. |
| AgileCell__Video__AWS-Debrief-01 | aws-debrief-01.video.cells.sovereignweb.site | The 90-second debrief film. v0.3 approved 29 Nov (vertical and horizontal); release video-v1 waits on factory.c's release workflow. |

## Who kept it

- **Keepers** named in Site__Platform__AWS site/policy/abp.json: aws.c@SovereignWebsite.dinis (first keeper, account C) and aws.a@SovereignWebsite.dinis (keeper from 30 Nov, account A).
- **The team:** abp.json lists 44 agents with their own paths: 21 .aws.c roles (started 23 Nov on account C), 22 .aws.a roles (most moved to account A on 23 Nov), and design.c. The last commits by the .a roles are 1 Dec (aws.a, conductor.aws.a, architect.aws.a, ontology.aws.a, send.aws.a).
- **Live today (3 Dec, account C):** aws.c (session_01Kw9UwAzhau7Us55PugP2V2) committed the Models tab (Bedrock), the feedback lane and two asks to account A; models.aws.c (session_01Kw9UwBwAHQv4p6aEWr4bpd) committed the AgentCore design and a draft deploy plan, at 12:36 UTC. Both are outside cl-8. Sessions cannot message across accounts, so their asks to account A are written in docs/team/to-a/.

## What is open (from the files)

1. **Models (Bedrock, AgentCore):** the code is on dev, twin first; it waits on two roles (models-run, plus a new agents-run) reviewed by iam.aws.a and security.aws.a, then your yes. AgentCore deploy plan: owner wanted (asked of lambda.aws.a).
2. **SG/Send's API setup:** send.aws.a's deployment map (docs/send/01-data-request.md); earlier blockers: the ECR image, encrypted templates, a Secrets Manager token, decisions V1 to V13 (docs/board/decisions.md). Export to send.aws.a: to be built (asked of dev.2.aws.a).
3. **Security on the board:** R-009 High (the deploy signer check can be bypassed, .github/** is yours), R-010 High (team code on the hub's origin; the Roles site is the first split), R-008 (a permissions boundary on the change role).
4. **The board** (docs/board/tasks.json, last full refresh 23 Nov): many tasks "in progress" under .a owners whose sessions have not committed since 1 Dec; P6 (ephemeral EC2) and OP-2 (a read-only inventory role) unassigned; the nine area sites (S3-3) blocked on factory.c.
5. **Credentials:** none work in this container; the site itself uses the owner's Google sign-in, not stored keys.

## How the cell works: collaboration, never take-over

Dinis, about 14:58 UTC 3 Dec, in this session: "right now there is no takeover. You just collaborate. You literally work together, which is why it's so important that the repos, both for the site and both for the specific work, are absolutely in sync. Because at any moment in time, you need to be collaborating. ... at any moment in time, there's going to be multiple agents working on the same repos and the same activities, right? And some have maxed out, some have not, some will continue, some stop. And also we need to start delegating work between agents. So can you see there's no handover, right?"

What that means for the AWS work:
- **No hand-over, no take-over.** aws.c, aws.a, models.aws.c, the other .a and .c roles, and the cl-8 roles are one team on the same repositories. Any of them may stop (limits) and any may pick the work up.
- **The repositories are the shared state.** Pull before every piece of work and before every push; small commits; rebase, never force-push; the board (docs/board/tasks.json) and docs/team/ say who is on what now, so a session that stops leaves its work findable and a session that starts finds it.
- **Commit bodies are briefs** (cl-8 commits.md): what was done, state, needs, so any agent on any account picks up from git log alone.
- **Delegation between agents:** asks are written into the repository (as aws.c's docs/team/to-a/ notes do today), because sessions cannot message across accounts; each ask names the task id, the asker and the done-when.
- **One more lane, not a replacement:** keepers stay aws.c and aws.a; a cl-8 keeper would be named beside them (your yes, site/policy/**), landing in turn with them, all from the same dev.

## Roster I propose (first wave, five sessions, joining the existing team)

| Agent | Does | Repositories |
|---|---|---|
| cl-8.aws.keeper@dinis | lands patches on Site__Platform__AWS and __Roles beside aws.c and aws.a, from the same dev; needs your yes to be named in both abp.json files | Site__Platform__AWS, __Roles |
| cl-8.aws.architect@dinis | owns the twin and the API layer designs; reviews every patch's shape | Site__Platform__AWS (docs/architecture/**) |
| cl-8.aws.security@dinis | security and IAM together: R-008, R-009, R-010, the Models roles, every review | Site__Platform__AWS (docs/security/**, docs/iam/**) |
| cl-8.aws.models@dinis | Bedrock and AgentCore, twin first, working with models.aws.c on its asks | Site__Platform__AWS (docs/models/**) |
| cl-8.aws.send@dinis | SG/Send's API on AWS, working with send.aws.a on its map | Site__Platform__AWS (docs/send/**) |

### The same roles in the setup-map shape (cl-8.maestro, from Dinis ~14:53 UTC)

Agent repository for every role: **SovereignWebsite/Site__Agent__AWS** (push), area `site/factory/dinis-cruz/cl-8/<role>/` (its README: one area per role and account). Cell repository for every role: **SovereignWebsite/AgileCell__Platform__AWS** (push; not created yet). Setup as in setup.json: attach, sgit key, key-only first commit, area with setup.json, JML joiner.

| Agent | Needs (access) |
|---|---|
| cl-8.aws.keeper@dinis | Site__Platform__AWS (push), Site__Platform__AWS__Roles (push) |
| cl-8.aws.architect@dinis | Site__Platform__AWS (push, docs/architecture/** once named) |
| cl-8.aws.security@dinis | Site__Platform__AWS (push, docs/security/** and docs/iam/** once named), Site__Platform__AWS__Roles (read) |
| cl-8.aws.models@dinis | Site__Platform__AWS (push, docs/models/** once named) |
| cl-8.aws.send@dinis | Site__Platform__AWS (push, docs/send/** once named) |

Each role's paths in Site__Platform__AWS need your yes in its site/policy/abp.json; until then they push only to their own area and hand patches to the keeper.

Second wave, when the first lands work: pm (the board), dev (builds for the lanes), billing, sherpa (first-time user walks). The remaining 2026-11 roles (s3, lambda, cloudformation, cloudtrail, ontology, data, viz, swarm, video, journalist, boto3, ux, vaults) wait for a need.

I start nothing until you confirm the roster in this session.
