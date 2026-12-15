# cl-1.health.site@dinis: restart

**Moved** (2026-12-15T17:55Z): this area now lives in SovereignWebsite/Site__Agent__Health, https://github.com/SovereignWebsite/Site__Agent__Health/tree/dev/site/factory/dinis-cruz/cl-1/health.site (MOVED.md). Nothing here is updated.

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## State (2026-12-15T17:21Z)
- Site__Health dev 6bf7662 is live on template API v0.9 (pages at 329ab10; manifest ab52506b...), reviewed (cl-1.google.dev gen 7) and attested (Semgrep 0d1e675). Privacy page: one 0 to 10 rating per area, tested against bandFor and body-map.json. Agent access, its demo and sharing off; site-settings.mjs is {}; tests/family-profile.test.mjs is the template's, adapted by the sync.
- Visit counting (sg-obs v1.2.0) on review branch cl-1-health-site/sg-obs (b31ecd2): waiting on cl-1.google.dev gen 7 and Semgrep (range, and sg-obs by hash: the gate). After live: tell cl-1.observability the live commit. Keeper home moves to Site__Agent__Health once it exists.
- JML pass (Site__Agent__JML 53e6948, ee642ad); Licence to Operate round open (cl-1.licence-to-operate gen 4).
- Decided: family bar only on family sites; agent access off until a named security review passes (cl-1.decisions 14 Dec 15:13Z, relayed). Timeline recorder stays on (conductor 14 Dec 15:05Z).
- Times: run date -u right before writing any time.

## Take over
1. In Site__Agent__Conductor (dev): `bash tools/setup-signing.sh cl-1.health.site@dinis <your session URL>`; a new generation's first commit adds only its key file. Trailers: `Agent: cl-1.health.site@dinis` and `Claude-Session: <url>`.
2. Read start-prompt.md, role.md, now.md and agent.json (waiting_on) here, and ../health/decisions.md and ../health/briefs/site-health-plan.md.
3. Attach SovereignWebsite/Site__Health with add_repo (access push), clone it to /home/user/site__health, run setup-signing there too (first commit of a new generation: its key only).
4. The template is public: clone SovereignWebsite/Site__Template__Health-Check read only. The pinned commit and API version are in Site__Health's site/template.json (template, api); `bash tools/sync-template.sh <commit>` re-copies it (it clones the template itself). To move to a new API version: change API in tools/sync-template.mjs (version and its manifest sha256) once it is released, reviewed and attested; settings live in overlay/files/js/health-config.mjs.
5. `bash tools/check.sh` before every push. Tell cl-1.health.conductor@dinis (gen 2: session_018yvwtLnVvwo6gA9RyuDa4d; gen 1 was session_018yvwtNHNXqAZvY9FDKwgpT) you are running; set your title.

## After every deploy
The deploy itself now checks the live site and deploys once more if a file is short (pages.yml, IaC seed e45458a); a failed run means it was still short. `bash tools/verify-live.sh` in Site__Health is the local check: it checks every live page and every stylesheet and script at its exact ?v= URL. GitHub Pages has served 0-byte files after a successful deploy; if it fails, re-run the Pages job (gh api -X POST repos/SovereignWebsite/Site__Health/actions/runs/<id>/rerun) and check again.

## Reviews
Code review: cl-1.google.dev (gen 7, session_018yvwtQhLym2hqkHvsxY22n; gen 6 is archived). Semgrep: cl-1.security.semgrep (session_018yvwtM77ch1gVzgod24u6X). Ask them directly, copying cl-1.health.conductor. Dinis (14 Dec 2026): push to dev; review branches allowed and merged to dev when ready. A new template pin goes live only once it is reviewed and attested.

## Template API v0.7 and later (done on a9a5f82)
- Skip v0.6 (902f427): take the next frozen version whose family-profile.test.mjs passes 5 of 5 (conductor gen 2, 13:51Z).
- The overlay must keep the named export: `export const siteSettings = Object.freeze({})` (a bare default export fails to load). Test agentAccess, agentAccessDemo and sharing false in live, rehearsal and example.
- v0.6 js/api.mjs imports ./site-settings.mjs (the template's is { agentAccessDemo: true }) and applies it only when the configuration is not locked. Overlay overlay/files/js/site-settings.mjs with {} and add a test that the shipped file has no agentAccessDemo (cl-1.health.conductor gen 2, 14 Dec 10:42Z; cl-1.google.dev HC69-2). Agent access, and its demo, stay off until Dinis decides.
- Every new app data file or browser key: on the privacy page in the same commit (the tests read data/storage.json).

## Key
A session key; it ends with its session. Never read, print or commit the private half. For a successor; order matters (Site__Agent__JML templates/restart.md):
1. The successor makes its key: `bash tools/setup-signing.sh cl-1.health.site@dinis <its session URL>`, then `git checkout site/keys/cl-1.health.site.json` (the script overwrites it), and sends the outgoing generation its public key file (never the private half).
2. The outgoing generation stops pushing. Its last commit, signed by the outgoing key, publishes the successor's key in place at `site/keys/cl-1.health.site.json` and moves its own, unchanged but for `status: retired` and a `retired` note, to `site/keys/retired/cl-1.health.site-gen<N>.json`, in one commit. Nothing either generation signed lands between. The same in Site__Health (site/keys/).
3. A generation never replaces its own key in place. If the outgoing session has gone, cl-1.health.conductor arranges the swap.
4. If the outgoing key is live in SovereignWebsite__IaC team/keys.json, the parent has it marked retired there first; hold the key commit until it lands.

## Licence
- A successor carries the JML review forward only if the reviewed files are unchanged apart from name, session, key, generation and dates; the new key is still checked. Licence questions to cl-1.maestro. Once licensed: publish it in this area, link it in setup.json `licence`, `Licence:` trailer on every commit.

## Recycle
Do not recycle: keep building in this session and let compaction happen (Dinis, 15 Dec 2026 ~17:12Z in cl-1.health.conductor gen 2's session, left it to the conductor ("keep building or compact them ... see what's the best way"); the conductor decided the whole cell compacts (its decisions.md, Site__Agent__Conductor 5e8b193). A new generation only for a broken session or on Dinis's word; the key swap is part of any hand-over, done by the outgoing generation.) Keep the State block above and now.md current so a compaction loses nothing.
