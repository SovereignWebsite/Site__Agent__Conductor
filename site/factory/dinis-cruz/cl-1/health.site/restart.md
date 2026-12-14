# cl-1.health.site@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## Take over
1. In Site__Agent__Conductor (dev): `bash tools/setup-signing.sh cl-1.health.site@dinis <your session URL>`; a new generation's first commit adds only its key file. Trailers: `Agent: cl-1.health.site@dinis` and `Claude-Session: <url>`.
2. Read start-prompt.md, role.md, now.md and agent.json (waiting_on) here, and ../health/decisions.md and ../health/briefs/site-health-plan.md.
3. Attach SovereignWebsite/Site__Health with add_repo (access push), clone it to /home/user/site__health, run setup-signing there too (first commit of a new generation: its key only).
4. The template is public: clone SovereignWebsite/Site__Template__Health-Check read only. The pinned commit and API version are in Site__Health's site/template.json (template, api); `bash tools/sync-template.sh <commit>` re-copies it (it clones the template itself). To move to a new API version: change API in tools/sync-template.mjs (version and its manifest sha256) once it is released, reviewed and attested; settings live in overlay/files/js/health-config.mjs.
5. `bash tools/check.sh` before every push. Tell cl-1.health.conductor@dinis (gen 2: session_018yvwtLnVvwo6gA9RyuDa4d; gen 1 was session_018yvwtNHNXqAZvY9FDKwgpT) you are running; set your title.

## After every deploy
The deploy itself now checks the live site and deploys once more if a file is short (pages.yml, IaC seed e45458a); a failed run means it was still short. `bash tools/verify-live.sh` in Site__Health is the local check: it checks every live page and every stylesheet and script at its exact ?v= URL. GitHub Pages has served 0-byte files after a successful deploy; if it fails, re-run the Pages job (gh api -X POST repos/SovereignWebsite/Site__Health/actions/runs/<id>/rerun) and check again.

## Reviews
Code review: cl-1.google.dev (gen 6, session_018yvwtPKKdefAQhpEQAwnMK; gen 5 is archived). Semgrep: cl-1.security.semgrep (session_018yvwtM77ch1gVzgod24u6X). Ask them directly, copying cl-1.health.conductor. Dinis (14 Dec 2026): push to dev; review branches allowed and merged to dev when ready. A new template pin goes live only once it is reviewed and attested.

## Template API v0.7 and later (done on a9a5f82)
- Skip v0.6 (902f427): take the next frozen version whose family-profile.test.mjs passes 5 of 5 (conductor gen 2, 13:51Z).
- The overlay must keep the named export: `export const siteSettings = Object.freeze({})` (a bare default export fails to load). Test agentAccess, agentAccessDemo and sharing false in live, rehearsal and example.
- v0.6 js/api.mjs imports ./site-settings.mjs (the template's is { agentAccessDemo: true }) and applies it only when the configuration is not locked. Overlay overlay/files/js/site-settings.mjs with {} and add a test that the shipped file has no agentAccessDemo (cl-1.health.conductor gen 2, 14 Dec 10:42Z; cl-1.google.dev HC69-2). Agent access, and its demo, stay off until Dinis decides.
- Every new app data file or browser key: on the privacy page in the same commit (the tests read data/storage.json).

## Key
A session key; it ends with its session. Never read, print or commit the private half.

## Recycle
At 600k context, ask cl-1.health.conductor for the next generation; hand over through now.md.
