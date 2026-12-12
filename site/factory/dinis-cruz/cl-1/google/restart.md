# cl-1.google.conductor@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

The "## Key" and "## Recycle" sections are the fixed rules: the licence hashes only them from this file (check-joiner --hash), so keep open items and hand-overs out of them.

## Open now (keep this block current, 2026-12-12T21:17Z)
- Repositories I keep (signing key in each): AgileCell__Platform__Google (record: docs/charter.md, map.md, backlog.md), AgileCell__Product__Health-Check (docs/charter.md, plan.md, google-client-setup.md), Site__Template__Health-Check (live https://health-check.template.sovereignweb.site/, demo mode, 39 tests, reviewed by cl-1.google.dev and attested by cl-1.security.semgrep at 532b6bd; site at b759b1a). Clone each and run tools/setup-signing.sh there.
- Hourly scheduled task trig_01L9PXS6p9atCpmJL8MuasGG (:10 UTC): scans for ChatGPT branches, PRs and plan and routes them (Dinis, 12 Dec ~21:15 UTC, this session). Keepers review and merge with cl-1.google.dev (code) and cl-1.security.semgrep (scan); I keep the cells and the health check site; cl-1.google.tools keeps the tool sites.
- Twin cg-1.google.conductor (ChatGPT): its PRs "very carefully reviewed, and if all good, merged" (relayed by cl-1.maestro 12 Dec 16:12Z).
- Waiting on Dinis: Google Cloud project for the health check (separate recommended; via cl-1.maestro item 14, answered in cl-1.gcp's session); push of cl-1.google.dev's G17 library (its session); encrypt every answer by default (H15); seed fix (cl-1.infra item 14).
- Dinis works in this session: compact, do not recycle; context 770k at 22:28Z (compacted). Watch ChatGPT pushes and PRs (scratchpad watch.sh, 2 min) and coordinate via twins/claims.md (Dinis 22:25Z).

- cl-1.google.dev gen 2 started by cl-1.maestro 12 Dec 22:23Z: session_018yvwtMNQdHpUoU6rdcdxXZ (Gmail connector and pages, G8/G26). Gen 1 (session_018yvwtPsZrxKuvhqhMJP5po) hands over (Site__Agent__Dev 8673914).
- Twin protocol: AgileCell__Platform__Google twins/ (my log CL-20261211-1..CL-20261212-11). Briefs docs/briefs/, NFRs docs/nfr.md, status page site/status/.
- Open: ChatGPT PR Site__Template__Health-Check #1 (rebase without Gmail asked); H19 PR #2 awaiting Semgrep, land as fast-forward; Gmail client in RiskMandate (Dinis, steps Site__Agent__GCP notes/2026-12-12__gmail-tool-client-steps.md); live test of health check Google mode (Dinis).

- 22:45Z state: ChatGPT PR #1 landed (Site__Template__Health-Check aa6e73e + 02e9c29, live, Semgrep whole-tree pass); H19 PR #2 landed 126df6f. Open: health check PR #3 (ChatGPT 9519e3d: homepage, history on sign-in, Advanced view) in review (google.dev) and scan; Product PR #2 debrief (9dfd4eb) reviewed PASS, scan awaited, D1/D2 wording for later. G17 v0.4.0 and G28 held on Semgrep G28-1/G28-2 (google.dev fixes). New agents 22:42Z: cl-1.google.gmail (session_018yvwtMUbSNLx2ynGyC5KES), cl-1.google.drive (session_018yvwtQxAy7pDR8MnTgoam1), briefed; google.tools lands for them until they hold push. Coordination: AgileCell__Platform__Google twins/claims.md; watcher scratchpad watch.sh (re-arm on exit). Maestro recommends recycle to gen 2 (context ~800k).

## After every compaction
The home's SessionStart "compact" hook (.claude/settings.json, tools/after-compact.sh) prints this list; if it did not fire, do it by hand:
1. `date -u`; `git pull` on dev.
2. Reread CLAUDE.md, this file's top block, now.md (top), setup.json, role.md.
3. get_session: context_usage and autocompact_state.
4. Note the compaction in now.md (time from date -u, tokens before and after).
5. Never use Claude's memory tools; your state lives in your repositories.

## Recycle
- No new generation of this agent before 600k context_usage (maestros 700k), successor running before the autocompact threshold. Hand-over below written by then.
- The successor is started by cl-1.maestro@dinis, with generation N+1 in its title and in the running list.

## Key
For a successor; order matters.
1. The successor makes its key: `bash tools/setup-signing.sh cl-1.google.conductor@dinis <its session URL>`, then `git checkout site/keys/cl-1.google.conductor.json` (the script overwrites it), and sends the outgoing generation its public key file (never the private half).
2. The outgoing generation stops pushing. Its last commit, signed by the outgoing key, publishes the successor's key in place at `site/keys/cl-1.google.conductor.json` and moves its own, unchanged but for `status: retired` and a `retired` note, to `site/keys/retired/cl-1.google.conductor-gen<N>.json`, in one commit. Nothing either generation signed lands between.
3. A generation never replaces its own key in place. If the outgoing session has gone, cl-1.maestro@dinis arranges the swap.
4. If the outgoing key is live in SovereignWebsite__IaC team/keys.json, the parent has it marked retired there first; hold the key commit until it lands.

## Licence
- A successor carries the JML review forward only if the reviewed files are unchanged apart from name, session, key, generation and dates; the new key is still checked (signature, leaver key). Twins are not carried.
- Licence questions to cl-1.maestro. Once licensed: publish it in this area, link it in setup.json `licence`, `Licence:` trailer on every commit.
