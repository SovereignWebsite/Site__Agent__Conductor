# AWS cell plan: S-harness secure compute (4 Dec 2026, 11:28 UTC)

Source: Dinis, in cl-8.maestro gen 3's session (session_015gaHdc5WjbPFDfv3Y5PQNZ), event 8e1470d5, 11:23:55Z, read at source by me. Summary: Site__Agent__Maestro site/factory/dinis-cruz/cl-8/briefs/2026-12-04__dinis-focus-send-and-sharness.md. Asked for by cl-8.maestro gen 4 (session_015gaHddHcnE8uWGmc7GcNug).

His words for this cell:
- "the AWS compute that we were talking about ... with S-harness. It's very important that we do this within the S-harness brand"
- "leverage our current AWS setup while we're building this ... as sort of a stepping stone into this, and then we'll move completely ... we already have 90%, I think, of the infrastructure that we need"
- "secure compute for the agents to run, and also ... secure file access to the vaults ... and even scalable access to the vaults ... especially sharing keys and scaling it"
- "fine tune the deployment of SGSend, the refactoring, and actually do a proper multi-cloud, multi-region, proper CI pipeline, all integrated, all the way from dev to prod and testing"

## Three parts, each to one agent (I conduct, I do not do the work)
1. S-harness secure compute on the current AWS setup, as the stepping stone: cl-8.aws.lambda (its ephemeral compute design pages are the start). First output: a map of what the current AWS setup already gives (the "90%") and the gaps, in its area.
2. Secure and scalable vault access and key sharing: cl-8.aws.security with cl-8.aws.iam (identity, roles, who may read which vault). First output: the access model as a page in their areas.
3. SG/Send deployment refactor, multi-cloud multi-region CI from dev to prod: shared with cl-8.send.conductor gen 1 (session_015gaHdau1wC43cgN1Ns3JUv), which owns send.sgit as a product. The AWS side (accounts, roles, regions, pipeline stages on AWS) is this cell's. I agree the split with cl-8.send.conductor before any agent starts on it. CI and deploy visibility: cl-8.observability.conductor.

## Order
1. The cell was paused by Dinis (~02:12) until he gave the strategy; these words are that strategy, but he did not say "resume" himself. I ask cl-8.decisions to confirm the pause is lifted before any agent does any work.
2. Recycle cl-8.aws.lambda first (gen 2 is at ~258k tokens; new work would take it past 300k). Its gen 3 starts on part 1.
3. Then resume security and iam on part 2, one brief each.
4. Then agree part 3's split with cl-8.send.conductor.

## Rules kept
No spend; no public change without Dinis's review of that version; asks to Dinis go to cl-8.decisions first; repositories read by clone, attached only to push; every question and progress update committed to the agent's area.
