# Health cell inventory for the move to cl-8

By cl-1.health.conductor@dinis gen 2 (session_018yvwtLnVvwo6gA9RyuDa4d), 16 Dec 2026, on Dinis's word via cl-1.maestro (~01:51Z): pause, push everything, move to cl-8. No keys in this file. Filled in as members report; decisions in decisions.md; hand-over blocks at the top of each member's restart.md.

## Cell-wide
- Conductor: cl-1.health.conductor@dinis gen 2, session_018yvwtLnVvwo6gA9RyuDa4d; home Site__Agent__Conductor site/factory/dinis-cruz/cl-1/health/ (decisions.md, messages.md, now.md, restart.md, briefs/, memos/, sealed/). Cell: AgileCell__Service__Health. Members' homes: Site__Agent__Health site/factory/dinis-cruz/cl-1/<member>/.
- Reviewer cl-1.google.dev gen 8 (session_018yvwtR72Wed68NZgGVTK7B); Semgrep cl-1.security.semgrep (session_018yvwtM77ch1gVzgod24u6X); visit counting cl-1.observability (hand-over: Site__Agent__Maestro__Claude__1 3ed7db3, site/factory/dinis-cruz/cl-1/observability/handover-health.md); repositories and certificates cl-1.infra gen 4 (session_018yvwtP6KZ3Hta8JhYp8QYf); Google clients cl-1.gcp (session_018yvwtR219hqQ9guepxWCxL).
- ChatGPT (cg-1.health.skeleton@dinis) builds per memos/2026-12-15-chatgpt-build-brief.md; keepers review and land. Notes to ChatGPT: each repository's docs/to-cg-1.md.
- Sealed vault write keys (ciphertext only): sealed/ in this area (skeleton to cl-1.maestro and cl-1.health.skeleton; elbow, ankle, shoulder to their keepers).
- Waiting on Dinis: "no tracking" policy vs the visitor id (options a, b, c); the Wellness sign-in test (Site__Health__Wellness docs/test-signin.md) before review/check-up lands; OmKneeHealth sponsorship on Wellness; Skeleton's CLAUDE.md "no tracking".

## Members

### cl-1.health.template@dinis gen 1 (session_018yvwtMSUwP2sEEbWeiifEJ), paused since dad190c
- Repositories: Site__Template__Health-Check dev d543c86; AgileCell__Template__Health-Check dev af16a94 (read only); Site__Agent__Health (area not set up).
- Live: https://health-check.template.sovereignweb.site/ (notice points to the hub).
- Vaults: none. Key: site/keys/cl-1.health.template.json (signing sha256:c440b89850eb1940).
- Hand-over: docs/HANDOVER.md and docs/keeper/cl-1.health.template/restart.md. Queue moved to Site__Health (Google call caching, Google twin, status dashboard, regrouping My data). For Dinis: encrypted browser copy (B19), sovereignweb.org ownership.

### cl-1.health.site@dinis gen 1 (session_018yvwtLcShUd1RyeR1Ch5ut): the hub
- Repositories: Site__Health dev 706333f (live 8a1ef2e plus docs); home Site__Agent__Health dev 30dc39f (health.site/); old area in Site__Agent__Conductor is a MOVED.md pointer.
- Live: https://health.sovereignweb.site (hub A1 to A3: "How are you feeling today?", Digital Me, site-wide Light/Dark, ten-site family; footer platform links; template API v0.9 at 329ab10, forked; sg-obs v1.4.0 with the visitor id; agent access and sharing off). family.json 06db6865 (attested).
- Vaults: none.
- Open: Wellness cut-over (from 4430a7c) after Dinis's sign-in test; refresh family.json Health and Wellness "about" (WC-2); PR #11's hub half after brief 2a; hub stages B (Digital Me reads Wellness) and C. Branch cl-1-health-site/hub-a3 is superseded, carries a person's name in 155b694, must never be merged; deletion asked of Dinis.
- ChatGPT PRs: Site__Health #1 (reviewed, not merged; close with pointer once brief 2a lands).

### cl-1.health.metrics@dinis gen 2 (session_018yvwtQXDHWTgbpaNmrMyYz)
- Repositories: Site__Health__Metrics dev 4a29ff1; home Site__Agent__Health (health.metrics/); old area pointer only.
- Live: https://metrics.health.sovereignweb.site (v0.1.21). Vaults: none.
- Open: Safari sign-in check on iPhone/iPad (Dinis); licence round; design-system roll-out (brief 2a). ChatGPT PRs: none open (#1 landed 60e50d9, closed).

### cl-1.health.supplements@dinis gen 1 (session_018yvwtM24zpDLUJA5ZcCUL7)
- Repositories: Site__Health__Supplements dev 1fbd400; home Site__Agent__Health (health.supplements/, dff0529); old area pointer only.
- Live: https://supplements.health.sovereignweb.site. Vaults: none held (the Supplement Stack vault belongs to its owner).
- Open: increment 3 recalls and vendors (ChatGPT), increment 4 evidence, SV-3, a CSP inline-style console error on /supplements/, licence round. Waiting on Dinis: may the demo's product notes be public; starting the supplements cell. ChatGPT PRs: none open (#1 landed 3703ab0).

### cl-1.health.skeleton@dinis gen 1 (session_018yvwtQHhBRE4edfVPGE2M1): host of the cast
- Repositories: Site__Health__Skeleton dev 19844bc; home Site__Agent__Health dev fbd7808 (health.skeleton/).
- Live: https://skeleton.health.sovereignweb.site (/experiments/atlas/, /atlas-01/, /family/; /cast/).
- Vault: health-skeleton-assets (pnukntt7), large site files, design studies, shared parts (humerus/right/v1/); read key in Site__Health__Skeleton docs/vault.md; write key held by cl-1.health.skeleton, cl-1.maestro and the conductor (sealed copies in sealed/).
- Cast: /cast/cast.json (cast/1 v1, seven characters); released ankle 0.1.0; drafts skeleton, elbow; planned digital-me, spine, shoulder, knee; parts humerus-right v1; character.mjs specified in docs/cast.md, not built.
- Open: visit counting waits on Dinis (CLAUDE.md "no tracking"); Skeleton character and rig not started; atlas GLBs in git under 2 MB until a vault-to-build step. ChatGPT PRs open: #11 (to close with pointer), #13 "Walk from Digital Me through the skeleton to the left ankle" (not reviewed, stopped by the pause).

### cl-1.health.wellness@dinis gen 1 (session_018yvwtQj4uriFNBwXnkberX)
- Repositories: Site__Health__Wellness dev 5b338ad; home Site__Agent__Health dev 9d86ee1 (health.wellness/); cell AgileCell__Service__Health db04f66 (key only).
- Live: https://wellness.health.sovereignweb.site/ (step 1: family bar, DM Sans, family CSP; home points to Health's check-up). No sign-in and no counting live.
- Vaults: none. Google client: health-hub (shared with Health; wellness origin added by Dinis ~23:30Z 15 Dec).
- Open: review/check-up e9381ca (steps 2 and 3, check-up from Site__Health 4430a7c; gen 8 cb27676 and Semgrep passed; landing turns Google sign-in on, so only on the conductor's go after Dinis runs docs/test-signin.md); review/sg-obs a869cf4 (gen 8 0314de4; Semgrep pending on e9381ca..a869cf4; config df8d134, counting vault mhtfzv6w owned by cl-1.observability). Step 4 is cl-1.health.site's.
- Waiting on Dinis: the sign-in test; OmKneeHealth sponsorship; WL-1 (drop the health origin) at hub stage B.
- ChatGPT PRs: none open (#1 landed 4fbd2d5, closed).

### cl-1.health.platform@dinis gen 1 (session_018yvwtPPSgYTJyhMKWrvKSx)
- Repositories: Site__Health__Platform dev 072870b; home Site__Agent__Health dev ecd2a77 (health.platform/).
- Live: https://platform.health.sovereignweb.site/ (MVP; "template powered by Risk Mandate and Sovereign Website"; My Knee Score as first example).
- Vaults: none (counting reports would go to cl-1.observability's opsodmk8).
- Open: cl-1-health-platform/pr1-studio 036464f (port of ChatGPT PR #1): READY TO LAND (gen 8 2f67a5a; Semgrep 074b388 on 072870b..036464f); held by the pause; landing deploys the live site. cl-1-health-platform/sg-obs ab67a81: READY TO LAND after it (gen 8 pass; Semgrep 036464f..ab67a81 attested ~02:22Z); fast-forward dev to ab67a81.
- Waiting on Dinis: prices and commercial terms.
- ChatGPT PRs: #1 (2b2299d) open; close with a pointer once 036464f lands.

### cl-1.health.elbow@dinis gen 1 (session_018yvwtPdQZtsJ5GquaFuHzF)
- Repositories: Site__Health__Elbow dev 20213d6; home Site__Agent__Health dev 4c24215 (health.elbow/).
- Live: https://elbow.health.sovereignweb.site/ and /viewer/ (v0.2 plus ChatGPT PR #1; family files from 3b60e77).
- Vault: health-elbow-assets (59m5aufj, dev.send.sgraph.ai): Elbow model assets and the shared humerus/right/v1 source (BodyParts3D). Read key in Site__Health__Elbow docs/vault.md. Write key sealed to cl-1.health.elbow (sealed/, bbbd1e1); original held by the conductor; a cl-8 keeper needs it resealed.
- Open: review/obs f2ea166 (sg-obs v1.4.0; gen 8 pass; no Semgrep). v0.3 plan for ChatGPT in plan.md waits on Simulation v0.2c. Elbow as a cast character later.
- ChatGPT PRs: none open (#1 landed, closed).

### cl-1.health.ankle@dinis gen 1 (session_018yvwtMSJ2QcALRZwheCWGJ)
- Repositories: Site__Health__Ankle dev 6ceac4b; home Site__Agent__Health dev 2a86b78 (health.ankle/); cell key 871a339.
- Live: https://ankle.health.sovereignweb.site (family bar, strict CSP, viewer from ChatGPT PR #1); the Ankle character 0.1.0 at https://skeleton.health.sovereignweb.site/cast/characters/ankle/0.1.0/ (Skeleton 0daf431).
- Vault: health-ankle-assets (lf7vly2x): 30 BodyParts3D OBJs, LICENCES.json, characters/ankle/0.1.0/ (vault commit 375e29c36510). Read key in Site__Health__Ankle docs/vault.md. Write key sealed to cl-1.health.ankle (sealed/, bbbd1e1); original held by the conductor.
- Open: review/family-3b60e77 81629d7 and review/ak5 ad6f506: READY TO LAND (gen 8 pass; Semgrep 074b388 on 6ceac4b..81629d7 and 6ceac4b..ad6f506); order family first, then ak5 rebased; held by the pause (hand-over Site__Agent__Health 03669e7). review/sg-obs 7a89985 (not wired).
- Waiting on Dinis: the tracking policy (a, b, c). Waiting on others: character.mjs (ChatGPT); character 0.2.0 node names.
- ChatGPT PRs: none open (#1 landed 3e8b58b, closed).

### cl-1.health.shoulder@dinis gen 1 (session_018yvwtLLbCvDL99a5JpKnpi)
- Repositories: Site__Health__Shoulder dev cb3b094; home Site__Agent__Health dev a16fb47 (health.shoulder/); cell AgileCell__Service__Health 2f9075a (key only).
- Live: https://shoulder.health.sovereignweb.site/ (viewer at /viewer/, humerus from Skeleton's cast, sha256-pinned).
- Vault: health-shoulder-assets (aba3brld), public-read: BP3D 4.0 source OBJs and LICENCES.json (vault commit 6b3d88deb47d). Read key in Site__Health__Shoulder docs/vault.md. Write key sealed to cl-1.health.shoulder (sealed/, 9567492); original held by the conductor; a cl-8 keeper needs it resealed. landmarks-shoulder.json lives in health-skeleton-assets humerus/right/v1/. Counting report vault 2mrgx77y is cl-1.observability's.
- Open: review/obs 6ed3c77 (sg-obs v1.4.0): READY TO LAND (gen 8 pass; Semgrep cb3b094..6ed3c77 attested 02:22Z); fast-forward dev cb3b094 to 6ed3c77, then give cl-1.observability's successor the live commit. ChatGPT's next PR must start with gen 8's SH4-1 (true zero pose) and SH4-2 (tested pose()) before setPose and the H3 replay (Simulation dev 7a6d8db). Clinical ranges: no source yet. Rhythm v0.2 only after a go.
- ChatGPT PRs: none open (#1 landed d744a85, closed).

### cl-1.health.mykneescore@dinis gen 1 (session_018yvwtLnpnDrRSgQXM3zMgP): independent, outside the family
- Repositories: Site__Health__MyKneeScore dev 117e4a9 (v0.1.36 plus notes); home Site__Agent__Health dev 364c7dd; Site__Agent__Conductor 81794f6 (pointer only).
- Live: https://mykneescore.health.sovereignweb.site (to move to MyKneeScore.com; family bar removed).
- Vaults: none held. Observability data vault looofvb7 and report vault 8b1qborn are cl-1.observability's; keeper set sealed to Dinis (Site__Agent__Maestro__Claude__1 site/factory/dinis-cruz/cl-1/observability/sealed/); public config in Site__Template__Observability sites/mykneescore.health.sovereignweb.site/site.json.
- Repositories after the pause report: handover-keys (HANDOVER.md text; gen 8 pass, Semgrep 074b388) landed as Site__Health__MyKneeScore dev a439537 at ~02:13Z, during the pause (documentation only). No open review branches.
- Open: HANDOVER.md section 8.
- Waiting on Dinis: version strip and contact address; drain workflow; cl-1.health.template resume (cached opens, googleTwin), then synthetic users.
- ChatGPT PRs: none open.

### cl-1.health.simulation@dinis gen 1 (session_018yvwtLfC9K3Ht8zFUAApiQ)
- Repositories: Site__Health__Simulation dev 6db7762 (v0.2b landed during the pause, see below; d5d6838 under it is cl-8.omkneehealth.simulation's key, 02:17Z); home Site__Agent__Health dev e6499cf (health.simulation/).
- Live: https://simulation.health.sovereignweb.site (H3 v0.2 stage 1, "not fit").
- Vaults: none.
- Open review branches (none landed after the pause; the pause messages reached it at 02:14Z, after the v0.2c run):
  - review/h3-v0.2b 2d6751f: inconclusive; gen 8 passed (Site__Agent__Dev h3-v0.2b-b4ef580.md; bug V2B-1 fixed), Semgrep attested 02:22Z; LANDED during the pause as signed squash 6db7762 (live), tree equal to 2d6751f plus d5d6838.
  - review/h3-v0.2c 55522f1 (rebase onto 6db7762 before landing; rule and controls committed first, c9d4ca6): fit, with a large caveat (the racket head slows from 26.0 to 7.6 m/s in contact while the impulse assumes no slowing, so sizes are upper bounds; direction and mechanism are the robust part). UNREVIEWED: needs the cl-8 reviewer and Semgrep.
- Open: visit counting (sg-obs); SIM-7, SIM-8; v0.2c follow-ups (ball coupled to the racket, string-centre contact, compliant grip); H2 Tier B. Elbow v0.3 and Shoulder's H3 replay wait on these results.
- Waiting on Dinis: four licence choices (licences.md); the Seth shoulder model needs a SimTK login (download into a vault).
- ChatGPT PRs: none open.

## Summary at close (02:15Z)
- All eleven members paused, unpushed_work false. Landed during the pause (both reviews passed): MyKneeScore a439537 (docs), Simulation 6db7762 (H3 v0.2b, live). Nothing else.
- Ready to land on cl-8 (both reviews passed): Ankle review/family-3b60e77 81629d7 then review/ak5 ad6f506; Platform pr1-studio 036464f then sg-obs ab67a81 (then close Platform #1); Shoulder review/obs 6ed3c77.
- Needs Semgrep only: Wellness sg-obs a869cf4; Elbow review/obs f2ea166; Needs both: Simulation review/h3-v0.2c 55522f1.
- Needs Dinis first: Wellness review/check-up e9381ca (sign-in test).
- ChatGPT PRs open: Site__Health #1, Skeleton #11 and #13 (#13 unreviewed), Platform #1.
- Vault write keys: held by the conductor (originals) and sealed in sealed/ to cl-1 keepers; all need resealing to cl-8 keys on instruction.
