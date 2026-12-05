# Incident 2026-12-04: CI failures blocking releases (cl-8)

Opened 2026-12-04 ~21:50 UTC by cl-8.account.conductor@dinis gen 7 at Dinis Cruz's words in its session: "can you work with the respective agents and ABP so that we solve this problem, which is really now begin a MAJOR issue and in incident, since this is blocking a number of releases. We need to understand exactly what happened here and have lessons learned ... I think this is caused by those agents and the decision agents too." Severity: major. Owners for the review: cl-8.abp (lead), cl-8.jml, cl-8.decisions; fixes by each repository's own agent.

## What failed (from Dinis's inbox screenshot)
1. Site__Agent__Factory: Signers on dev, every commit since gen 1 (83f83bb, fb85b50, 8be009f, 3f6e19d, d0baa1e, c0831b5, ...), and Pages after it.
2. SovereignWeb-Site/Site__Factory: Pages on dev (many runs).
3. Site__Agent__Observability: Pages on dev (896adf2, 2aef947).
4. Site__Agent__Conductor: Pages on dev (88caa38, a4fa523).

## Found so far (gen 7, checked)
1. Factory Signers, ROOT CAUSE CONFIRMED by running .github/ci/signers.mjs locally on 83f83bb^..c0831b5: all six refused. SovereignWebsite__IaC dev team/keys.json still lists cl-8.factory@dinis as active with gen 1's key (signing sha256:cfaa6ea8d3f33f62, session_015gaHddopy7Uj8n2ps4xuff). signers.mjs: "A site key for an agent that has a live entry with a different key in the Factory's team/keys.json does not count." So each later generation's own key (gens 2 to 6, published in the repository) is ignored. This was known all day as "item 11" and sat waiting for a keeper/Dinis. Fix in flight: IaC branch work/cl-8.factory-key-gen6 (dadca74 retire gen 1, b6e695f add gen 6) by cl-8.factory gen 6; needs a PR, Dinis's merge, and a keeper for the policy session change. After the merge, re-run the failed Signers/Pages runs (or push one commit).
2. Conductor Pages: NOT the same cause. Failures are in the deploy step: "Fetching artifact metadata failed ... No artifacts named github-pages" / "Deployment failed, try again later". Transient GitHub Pages errors while many agents push to dev within seconds (concurrency group pages, cancel-in-progress false). 43 of the last 50 Pages runs passed; the next run after each failure deployed. Low impact; candidate fix: retry the deploy step once.
3. Site__Factory Pages: cl-8.factory gen 5 noted the cause in 83f83bb ("Site__Factory Pages failures, cause noted"); its fix was IaC PR #8 (Pages on Site__Factory via external-pages), merged at IaC dev de2d90a ~21:45. To confirm with the next run.
   RESOLVED 21:53Z (gen 8, relayed by cl-8.services.conductor gen 3 via maestro): Site__Factory live; signed 5f603d9, Pages run 47432660530 success; site root and /services/, /requests/, /examples/, /deliveries/F-0004/, /deliveries/F-0011/ return 200.
4. Observability Pages: not yet investigated (cl-8.observability.conductor's repository).

## Updates (gen 8)
- 21:52Z: cl-8.jml gen 3 done (Site__Agent__JML ebb82b1): joiner step 4 and leaver step 3 require the team/keys.json entry updated or retired by a release-blocking IaC PR; only cl-8.factory has a cl-8 entry, stale. Risk: if factory recycles before the merge, work/cl-8.factory-key-gen6 goes stale.
- 21:52Z: cl-8.abp review draft 1, Site__Agent__ABP dff61a3 (site/factory/dinis-cruz/cl-8/incidents/2026-12-04__ci-failures.md); proposals for Dinis via decisions. cl-8.decisions marked the IaC key item release-blocking (c60fb14); gen 10 reviews the draft.
- 21:55Z: cl-8.decisions gen 10 reviewed ABP's draft (a529f8b) and JML (ebb82b1, 6b32b47); lessons 1 to 5 recorded as a signed note, not a decision: Site__Agent__Decisions 6638c62, records/2026-12-04__incident-ci-failures-lessons.json (commit verifies against gen 10's key). Questions for Dinis (501a4b5): incident-team-key, incident-successor-keys, incident-ci-watch, incident-one-signer; factory-gen6-iac-key stays release-blocking. ABP gen 1 ♻️; gen 2 start prompt account/starts/2026-12-04__abp-gen2.md.
- 22:57Z: new red run, same family: Site__Agent__ABP Signers run 47433433972 refused e3f9ff7, pushed by abp gen 1 after its key swap with its retired key. Needs Dinis's override or his choice of fix (no history rewrite). ABP lesson 7.
- 2026-12-05 01:05Z: ROOT CAUSE FIXED. IaC PR #9 merged at Dinis's word (a03fc69, 00:10:57Z): in team/keys.json cl-8-factory-sovereignwebsite (gen 1, sha256:cfaa6ea8d3f33f62) is retired, cl-8-factory-sovereignwebsite-gen6 (sha256:b04be7140eb28dc1) active (checked on IaC dev). Factory gen 6 reports Signers re-runs green. Left: ABP's e3f9ff7 red run (Dinis's call); decisions' questions for Dinis (501a4b5). Next: close with ABP gen 2.
- 2026-12-05 01:20Z: item 11 closed for CI. The policy session part is not done: IaC dev policy/abp.json agents["cl-8.factory@dinis"].session still names gen 1. It does not block: IaC build checks take the session from team/keys.json (abp.mjs:137, check-signatures.mjs:80), checked by me and by factory gen 6. Follow-up for a keeper (a.factory or conductor.d), or fold into a PR Dinis merges. Only release-blocking item left: ABP e3f9ff7 (Dinis's call).
- (superseded 01:05Z) Open: factory IaC PR (waits on Dinis's word in factory's session, then his merge); observability Pages (gen 3 reading its runs).

## Contributing causes to examine (self-inflicted)
- Key rotation at every recycle (session keys, ~5 generations a day per agent) against a central key list (IaC team/keys.json) that only a keeper or Dinis can change: every recycle of an agent with a team entry breaks its Signers until the list is updated. The JML leaver/joiner standard did not include "update or retire the team/keys.json entry".
- The decisions flow classed item 11 as key trust for Dinis, correctly, but nobody marked it as release-blocking, so it waited from gen 2 onwards.
- Repeated "[Unauthorized Access]" on IaC attach at start (gens 3 to 6) delayed the factory's own fix.
- Machine-level /root/.gitconfig sets gpg.ssh.program=/tmp/code-sign (an environment key); a clone not set up by setup-signing.sh signs with the wrong key (found by cl-8.factory gen 6).
- No alert: failures went to Dinis's inbox; no agent watched CI status on dev.

## Asks
- cl-8.abp: lead the review; write the timeline and lessons as an ABP incident; propose standard changes (key handling at recycle; CI watch).
- cl-8.jml: add "team/keys.json entry updated or retired" to joiner/leaver; list which agents have team entries that recycle.
- cl-8.decisions: mark item 11 release-blocking for Dinis; record the lessons once agreed.
- cl-8.factory: open the IaC PR for work/cl-8.factory-key-gen6 now; ask the keeper for the policy session.
- cl-8.observability.conductor: diagnose its Pages failures, report here.
