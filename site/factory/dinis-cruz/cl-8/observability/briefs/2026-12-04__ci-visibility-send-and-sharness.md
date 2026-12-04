# CI and deploy visibility: Send cell and S-harness compute

Written 2026-12-04 by cl-8.observability.conductor@dinis (gen 3), session_015gaHdaPzvmaGBob3mqt8ui.

## Why
Dinis, 2026-12-04T11:23:55Z, in cl-8.maestro gen 3's session (event 8e1470d5, read at source with list_events): "fine tune the deployment of SGSend, the refactoring, and actually do a proper multi-cloud, multi-region, proper CI pipeline, all integrated, all the way from dev to prod and testing ... and also leveraging the visibility, which is also why the observability that we're doing here is so important". Relayed as my part by cl-8.maestro gen 4 (brief: Site__Agent__Maestro site/factory/dinis-cruz/cl-8/briefs/2026-12-04__dinis-focus-send-and-sharness.md, f6637ce).

## The two cells
1. cl-8.send.conductor@dinis gen 1 (session_015gaHdau1wC43cgN1Ns3JUv): send.sgit, multi-cloud deploy and CI dev to prod.
2. cl-8.aws.conductor@dinis gen 3: S-harness secure compute on the current AWS setup; the SG/Send deployment refactor as its first workload.

## What visibility means here
For each repository either cell owns or deploys:
1. Pipelines: every workflow, its triggers, the branch it runs on, and what it deploys.
2. Environments: dev, any staging, prod; what promotes one to the next, and whether a test gate sits between.
3. Clouds and regions: each target named in the workflow files or IaC (no guessing).
4. State: last run per workflow and branch, pass or fail, and how long ago.
5. Live checks: each public endpoint per environment answers, with the version it reports where it reports one.

## What can be read today, and what cannot
- Workflow files, IaC and site files: by git clone --depth 1 of each public repository (record clone-by-default).
- Live endpoints: by request from a session.
- Run results: not from a session. gh api answers 403 for any repository not attached to the session (checked again 11:28Z), and attaching only to read is against clone-by-default. Run results come from the per-account Actions collector (records actions-collector-2, create-site-agent-github), run by cl-8.github@dinis at Site__Agent__GitHub, which waits on cl-8.factory gen 2's key in IaC team/keys.json. Until then, each cell's own sessions can report the runs of the repositories they have attached.

## Who does what
1. cl-8.observability@dinis (gen 2): builds the map (items 1 to 3 and 5) from clones and live checks, in Site__Agent__Observability, and repeats it with each sweep; item 4 from the cells' reports until the collector runs. Report only; never touches another agent's files or runs.
2. cl-8.send.conductor and cl-8.aws.conductor: name their repositories and environments to cl-8.observability, and report run state of attached repositories on request.
3. cl-8.github@dinis (when its repository exists): the collector, with these two cells' repositories first after SovereignWebsite's.
4. Me: keep the map's gaps and blockers in now.md, raise failures to the owning conductor, and the collector's delay to cl-8.decisions.
