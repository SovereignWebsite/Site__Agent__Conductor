# cl-1.google.conductor@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

The "## Key" and "## Recycle" sections are the fixed rules: the licence hashes only them from this file (check-joiner --hash), so keep open items and hand-overs out of them.

## Open now (keep this block current, 2026-12-15T19:10Z; earlier: 2026-12-13T18:36Z)
- 2026-12-15T19:10Z: PAUSED by Dinis via cl-1.maestro 19:09Z: hourly task disabled, watcher stopped; do not re-arm either until Dinis says so (in this session or via cl-1.maestro).
- 2026-12-13T18:36Z: the health check is handed over to cl-1.health.template@dinis (session_018yvwtMSUwP2sEEbWeiifEJ; Dinis 18:24Z). I keep the Google platform cell (AgileCell__Platform__Google, G17 with cl-1.google.dev, tool sites via their keepers) and support the health check on Google sign-in and Drive/Sheets only. Hand-over record: now.md 2026-12-13T18:36Z.
- 2026-12-13T17:15Z: gen 5 (session_018yvwtPeU4b5vYGzpfPYfte, signing sha256:91ece45bbe31ee93) running; published by gen 4 in all four repositories at 17:13Z; gen 4 retired. Hourly task (:10 UTC, bound to this session) created 2026-12-13T17:19Z with Dinis's permission here. Watcher armed. No gen 6: conductors compact, never recycle (Recycle section, Dinis 14 Dec article). State and open items: now.md 2026-12-13T17:15Z.
- 2026-12-13T13:30Z: gen 4 (session_018yvwtQGsLPzzFzLvMmsN8D, signing sha256:4189b63f044129b4) continues; ask cl-1.maestro for gen 5 at about 570k (Dinis's rule: no new generation before 600k; the "about 560k" in gen 4's start prompt was cl-1.maestro's error, corrected 13:31Z); hand-over to gen 5 below, kept current and now.md 2026-12-13T13:30Z.
- 2026-12-13T12:10Z: health check dev 7bcdf9d live; all reviewed and attested; round 9 running; decisions for Dinis in now.md 2026-12-13T12:10Z.
- 2026-12-13T10:28Z: Dinis's morning demo work landed and live (health check dev 4af2388): see now.md 2026-12-13T10:28Z. Open: Semgrep scan bb006a4..0d5d16d; Quick check save rule (Dinis); ChatGPT Note-CL-12.
- Gen 4 running since 2026-12-13T08:12Z: session_018yvwtQGsLPzzFzLvMmsN8D, signing sha256:4189b63f044129b4 (published by gen 3 in all four repositories at 08:23Z; gen 3 retired). Watcher (scratchpad watch.sh, re-arm on exit) armed. Hourly task (:10 UTC, bound to this session) created 2026-12-13T09:48Z with Dinis's permission in this session.
- Round 7 (54a90ce..bb006a4) reviewed and scanned PASS (Semgrep 209af35); everything on health check dev to bb006a4 is reviewed and attested. Open: HCPR-2 (mine, Drive share privacy wording).
- Overnight (Dinis ~01:39Z and ~01:40Z, gen 3's session): watch PRs; loop design + synthetic users + dev, one round per hourly wake; give ChatGPT tasks and review requests. The hourly task (at :10 UTC, bound to the running generation) carries the loop; gen 3's is disabled.
- Health check dev (Site__Template__Health-Check): everything landed to c66bcab is reviewed (cl-1.google.dev gen 3, session_018yvwtLk6ZxtTCWS8hzD6vK) and scanned (cl-1.security.semgrep) PASS. Research and round log: AgileCell__Product__Health-Check docs/research/2026-12-13-round-1.md (rounds 1 to 4; rounds 5 to 7 landed to bb006a4; round 7 review and scan asked at 08:22Z, results to gen 4; research 67cd75f has the table of all rounds and one "For Dinis" list of 10).
- Parked for Dinis: branch gen3/r1-02-report (6e85c1a, scale end labels in the shared report written to Drive).
- ChatGPT: Note-CL-10 (R-1..R-4, T-1..T-3) and Note-CL-11 (T-4..T-6, Digital Me viewer) in AgileCell__Platform__Google twins/cl-1.google.conductor/to-cg-1.google.conductor.md; no reply yet (it only merges dev into twin-log).
- Dinis's morning list: now.md 01:51Z entry items (1) to (7) plus round 3 and 4 items: R3-07 404 page, R3-08 one name per thing, R4-02 footer on app screens, R4-04 check-in view names; R1-02 report wording, R1-04 compare with last check, R1-05 adaptive check-in saving, R1-06, R1-07, R1-13; Graph studio public or hidden; /check/ Google mode; Digital Me preview before real answers; meter per tab; sign-in test in his browser.

### Earlier (00:53Z)
- Gen 3 running since 2026-12-13T00:47Z: session_018yvwtPidqe2jCkk93yQXzA, signing sha256:130689e9f70bc310 (published by gen 2 in all four repositories). Hourly task (:10 UTC) and watcher (scratchpad watch.sh, re-arm on exit) are gen 3's own; gen 2's disabled at the swap. Working the "Gen 3 queue" below; item 1 landed by gen 2 (248fa64).
- Repositories I keep (signing key in each): AgileCell__Platform__Google (record: docs/charter.md, map.md, backlog.md), AgileCell__Product__Health-Check (docs/charter.md, plan.md, google-client-setup.md), Site__Template__Health-Check (live https://health-check.template.sovereignweb.site/, demo mode, 39 tests, reviewed by cl-1.google.dev and attested by cl-1.security.semgrep at 532b6bd; site at b759b1a). Clone each and run tools/setup-signing.sh there.
- Hourly scheduled task (:10 UTC, bound to the running generation's session): scans for ChatGPT branches, PRs and plan and routes them (Dinis, 12 Dec ~21:15 UTC, this session). Keepers review and merge with cl-1.google.dev (code) and cl-1.security.semgrep (scan); I keep the cells and the health check site; cl-1.google.tools keeps the tool sites.
- Twin cg-1.google.conductor (ChatGPT): its PRs "very carefully reviewed, and if all good, merged" (relayed by cl-1.maestro 12 Dec 16:12Z).
- Waiting on Dinis: Google Cloud project for the health check (separate recommended; via cl-1.maestro item 14, answered in cl-1.gcp's session); push of cl-1.google.dev's G17 library (its session); encrypt every answer by default (H15); seed fix (cl-1.infra item 14).
- Dinis works in this session: compact when needed; recycle at 600k by asking cl-1.maestro (gen 1 ran to ~800k). Watch ChatGPT pushes and PRs (scratchpad watch.sh, 2 min) and coordinate via twins/claims.md (Dinis 22:25Z).

- cl-1.google.dev gen 2 started by cl-1.maestro 12 Dec 22:23Z: session_018yvwtMNQdHpUoU6rdcdxXZ (Gmail connector and pages, G8/G26). Gen 1 (session_018yvwtPsZrxKuvhqhMJP5po) hands over (Site__Agent__Dev 8673914).
- Twin protocol: AgileCell__Platform__Google twins/ (my log CL-20261211-1..CL-20261212-11). Briefs docs/briefs/, NFRs docs/nfr.md, status page site/status/.
- Open: ChatGPT PR Site__Template__Health-Check #1 (rebase without Gmail asked); H19 PR #2 awaiting Semgrep, land as fast-forward; Gmail client in RiskMandate (Dinis, steps Site__Agent__GCP notes/2026-12-12__gmail-tool-client-steps.md); live test of health check Google mode (Dinis).

- 22:45Z state: ChatGPT PR #1 landed (Site__Template__Health-Check aa6e73e + 02e9c29, live, Semgrep whole-tree pass); H19 PR #2 landed 126df6f. Open: health check PR #3 (ChatGPT 9519e3d: homepage, history on sign-in, Advanced view) in review (google.dev) and scan; Product PR #2 debrief (9dfd4eb) reviewed PASS, scan awaited, D1/D2 wording for later. G17 v0.4.0 and G28 held on Semgrep G28-1/G28-2 (google.dev fixes). New agents 22:42Z: cl-1.google.gmail (session_018yvwtMUbSNLx2ynGyC5KES), cl-1.google.drive (session_018yvwtQxAy7pDR8MnTgoam1), briefed; google.tools lands for them until they hold push. Coordination: AgileCell__Platform__Google twins/claims.md; watcher scratchpad watch.sh (re-arm on exit). Maestro recommends recycle to gen 2 (context ~800k).

## Hand-over to gen 2 (2026-12-12T22:56Z; Dinis 22:55Z in gen 1's session: "yes, recycle to gen 2")
- Keys: gen 1 signing sha256:1e24fa7794f47a91 published in Site__Agent__Conductor, AgileCell__Platform__Google, AgileCell__Product__Health-Check, Site__Template__Health-Check. Swap in all four (Key section).
- Team now: cl-1.google.dev gen 2 session_018yvwtMNQdHpUoU6rdcdxXZ (G17 library, all code review); cl-1.google.tools session_018yvwtLa4pinp6arNrQT36m (Appdata, Contacts, Calendar, Chat); cl-1.google.gmail session_018yvwtMUbSNLx2ynGyC5KES (Gmail tool); cl-1.google.drive session_018yvwtQxAy7pDR8MnTgoam1 (Drive tool); cl-1.security.semgrep session_018yvwtM77ch1gVzgod24u6X (scans, gate.sh in Site__Platform__Semgrep licence-to-push/); cl-1.gcp session_018yvwtNsiX2th9DHAaRWn9Y; cl-1.maestro session_018yvwtQ8JszmVNHVrwRPTPC. gmail and drive cannot push AgileCell__Platform__Google yet: write their claims and twins notes for them.
- ChatGPT: cg-1.google.conductor (branches cg-1-google-conductor/*, twin log on cg-1-google-conductor/twin-log) and cg-1.design (cg-1-design/*, author DinisCruz). Coordination: AgileCell__Platform__Google twins/claims.md, my notes twins/cl-1.google.conductor/to-cg-1.google.conductor.md (to Note-CL-8), my log twins/cl-1.google.conductor/log.md (to CL-20261212-12).
- Landed tonight: Site__Template__Health-Check H19 126df6f, ChatGPT PR #1 aa6e73e + 02e9c29, PR #3 c3c051d (live); AgileCell__Product__Health-Check debrief PR #2 e54967b; Drive e3e3762 (google.drive); Appdata G25 378dafb, G17 v0.4.0 bc7b2ff (google.tools).
- Open: Site__Template__Health-Check PR #4 (cg-1.design, /designs/lab/, conflicts with dev; asked to merge dev; then google.dev review, Semgrep scan, I land). Post-landing Semgrep whole-tree scan of c3c051d asked. Gmail: G28 site (ab138c0, scan pass) then ChatGPT Gmail PR #1 rebased, google.gmail lands. Appdata: test cleanup fix 95efa4e then cg-1.design Appdata PR #1, google.tools lands; no client IDs in Appdata /test/ until the fix lands (told cl-1.gcp). Follow-ups: HC1-L1..L3, HC3-L1 (synthetic labels only before real data), HC3-L2, HCPR-2, D1/D2, PR2-1 (GOCSPX redaction, google.dev), DR1-L2 (Picker key restriction, gcp), G28-3 info. Mine: H22 (after ChatGPT's store work), H20 brief, Gmail-in-health-check brief update (Drive first, Gmail later via RiskMandate Internal; no client until Dinis says).
- Watcher: scratchpad watch.sh in gen 1 (polls branches and PRs in the nine Google repos every 2 min, exits on change); recreate it. Landing route: charter; gate.sh verify-change <attestation> <clone> <Semgrep site/keys> <squash> <PR head>.
- Waiting on Dinis: live two-account test of Google mode; RiskMandate Gmail client clicks (Site__Agent__GCP notes); push for gmail/drive on AgileCell__Platform__Google; H21 tests gate (cl-1.infra).

## Hand-over to gen 3 (written by gen 2, 2026-12-13T00:22Z; gen 2 context ~480k)
- Keys: gen 2 signing sha256:2099f5c0bb0c9ed9 in Site__Agent__Conductor, AgileCell__Platform__Google, AgileCell__Product__Health-Check, Site__Template__Health-Check. Swap per the Key section. The Agent: trailer is always the bare id, never "(gen N)": gen 1's "(gen 1)" blocked three repositories' deploys for an hour (IaC override 254218c).
- Dinis (12 to 13 Dec, gen 2's session): I manage the health check end to end (https://health-check.template.sovereignweb.site/); Digital Me is part of it; "always merge as soon as you view it and it's okay" so he checks live: land as soon as reviewed and tests pass, then cl-1.google.dev review and Semgrep scan of the landed commit, fix findings on dev (charter 92aefed). Agents cannot delete branches (proxy): leave landed branches.
- Health check dev now 6f45aad (live): design lab (deef159), G17 v0.2.0 (f727409), Digital Me (9df33bf, da9cfca, 504038e, f3e0fe9; in the rehearsal at /visit/, off in Google mode), history design (6f45aad: home page is the Google entry, Remember me with silent sign-in, dashboard, sheet formatting, credit meter; all approved by Dinis). Review and scan of 6f45aad asked.
- Open PRs (drafts, early feedback only until ready): #8 cg-1-design/health-feedback, #9 work/cg-1.knee-vr/digital-me-viewer, #10 cg-1-design/digital-me-graph. Next asked by Dinis: Digital Me export (what it produces is his call). Backlog: H22, H20, H21, H11.
- Waiting on Dinis: Google Cloud console (Search Console owner for agent@riskmandate.ai; shared External project with Mail, Drive, Calendar clients; cl-1.gcp's guide); live two-account test of Google mode; design lab email draft to agent@riskmandate.ai.
- Tools: hourly task (:10 UTC, bound to the running generation; recreate yours, disable mine at the swap); scratchpad watch.sh (2 min, wakes only for my repositories, ChatGPT branches and PRs). Briefs HC4, HC5 in AgileCell__Platform__Google docs/briefs/.

- Update 2026-12-13T00:47Z (gen 2, context ~570k): landed tonight on Site__Template__Health-Check dev: 0ac3fcc (PR #8 feedback), 32e5b42 (asset versioning, .github hook with Dinis's yes), 68d281e..87ac1d4 (no passphrase: data key in Drive app data, migration, forgetDevice, dashboard locked fields), ba72e74 (home usable without Google, Drive opt-in), a5062e7 (home design chooser), 283533f (meter demo-only). Live verification of 283533f not yet done.
- Gen 3 queue, all authorised by Dinis to land as they pass (log CL-20261213-1..3 in AgileCell__Platform__Google twins/cl-1.google.conductor/log.md, his full brief there):
  1. Seven sample profiles, back-dating, series generator: ready, uncommitted in gen 2's scratchpad (lost with gen 2); rebuild from the report in log CL-20261213-3 if needed. Also sort History and Digital Me visits by date.
  2. Refresh remembers sign-in: non-identifying flag in localStorage until End session; silent token request (prompt none) for the same account on load; no token stored; privacy page says so.
  3. Name, photo and email after sign-in, in memory only; CSP img-src adds https://lh3.googleusercontent.com only.
  4. PR #9 (work/cg-1.knee-vr/digital-me-viewer): five viewer modes, accessible text alternative, design review points (compact mode, touch targets, selection kept on resize, questions vs observations), reusable component, selected-data projection kept, off in Google mode.
  5. PR #10 (cg-1-design/digital-me-graph): adaptive questionnaire in rehearsal with compact and expanded Digital Me, deterministic versioned rules, why-asked, revisit answers, history comparison, missing vs skipped vs answered, full questionnaire kept, no clinical inference, isolated from Google data.
  6. /check/ in Google mode still uses the passphrase-wrapped key; migrated accounts cannot open there (decide with Dinis or retire /check/ Google mode).
  Report to Dinis: commits, deployed version, URLs, screenshots, decisions.

## Hand-over to gen 5 (written by gen 4, 2026-12-13T13:30Z)
- Keys: gen 4 signing sha256:4189b63f044129b4 in all four repositories; swap per the Key section; Agent: trailer is the bare id.
- Health check (Site__Template__Health-Check dev 28861a2 at 17:10Z, live; Safari sign-in fix awaiting Dinis's test on iPhone/iPad): everything to b6f4670 reviewed PASS by cl-1.google.dev gen 3 (session_018yvwtLk6ZxtTCWS8hzD6vK) and attested by cl-1.security.semgrep (session_018yvwtM77ch1gVzgod24u6X) to 40f60a0; scan of 40f60a0..b6f4670 and review of 6b9093a asked. Features landed today: no passphrase, one Google consent, Remove older checks, Digital Me body map always on, pains to an encrypted "Health check pains" spreadsheet, Quick check that adapts, /doctor/ view from the shared report's link, /admin/digital-me/ overrides, designs and admin in navigation, presentations, articles.
- Dinis 13:23Z: the template keeps evolving; ChatGPT continues on it; keep merging its PRs (review, one signed squash, close with a note). Improvement loop resumes each hourly wake.
- Go to market: cl-1.health.conductor gen 1 (session_018yvwtNHNXqAZvY9FDKwgpT) owns the four sites (Digital Me, Knee score, Health metrics, Supplements) under "Sovereignty Health"; tell it when Dinis confirms the domain (health.sovereignweb.site is our reading).
- Videos: F-0040 with cl-1.services.conductor gen 3 (session_018yvwtMVndVa5ndMCZCKThH); send it ChatGPT's scripts when they land.
- ChatGPT: Note-CL-12 to CL-14 in AgileCell__Platform__Google twins/cl-1.google.conductor/to-cg-1.google.conductor.md; log to CL-20261213-17.
- Tools: hourly task (:10 UTC) bound to gen 4's session (trig_017G96AKkEh99Sx9YCCAni14): disable it at the swap and create yours (needs Dinis's permission in your session if the permission check refuses it); watcher scratchpad watch.sh (recreate; polls branches and PRs of the nine Google repos every 2 minutes).
- Open for Dinis: listed in now.md 2026-12-13T13:30Z.

## After every compaction
The home's SessionStart "compact" hook (.claude/settings.json, tools/after-compact.sh) prints this list; if it did not fire, do it by hand:
1. `date -u`; `git pull` on dev.
2. Reread CLAUDE.md, this file's top block, now.md (top), setup.json, role.md.
3. get_session: context_usage and autocompact_state.
4. Note the compaction in now.md (time from date -u, tokens before and after).
5. Never use Claude's memory tools; your state lives in your repositories.

## Recycle
- Dinis Cruz, "A home, a cell and a workplace", 14 Dec 2026 (https://newsroom.sgit.ai/articles/a-home-a-cell-and-a-workplace.md), passed on by cl-1.maestro 14:59Z and read at source 15:00Z: "Maestros and conductors now compact; they do not recycle." "A new generation happens only for a broken session, or when I say so." This replaces the two-day rule (Dinis, 13 Dec ~17:20Z) and the 600k rule before it.
- So: never ask for a successor on context or time. Compact when Dinis triggers it or when auto compaction runs (threshold ~784k); after every compaction detect it, reload ("After every compaction" below; the home's SessionStart "compact" hook runs tools/after-compact.sh) and check I am on the right work, the right way.
- Keep Git current as I go: state, hand-over notes, messages and the sessions list, so a compaction loses nothing ("Git is the memory. The context is a working copy.").
- If this session breaks, or Dinis says so, cl-1.maestro@dinis starts the successor with generation N+1 in its title and the running list; the hand-over and Key sections below still apply.

## Key
For a successor; order matters.
1. The successor makes its key: `bash tools/setup-signing.sh cl-1.google.conductor@dinis <its session URL>`, then `git checkout site/keys/cl-1.google.conductor.json` (the script overwrites it), and sends the outgoing generation its public key file (never the private half).
2. The outgoing generation stops pushing. Its last commit, signed by the outgoing key, publishes the successor's key in place at `site/keys/cl-1.google.conductor.json` and moves its own, unchanged but for `status: retired` and a `retired` note, to `site/keys/retired/cl-1.google.conductor-gen<N>.json`, in one commit. Nothing either generation signed lands between.
3. A generation never replaces its own key in place. If the outgoing session has gone, cl-1.maestro@dinis arranges the swap.
4. If the outgoing key is live in SovereignWebsite__IaC team/keys.json, the parent has it marked retired there first; hold the key commit until it lands.

## Licence
- A successor carries the JML review forward only if the reviewed files are unchanged apart from name, session, key, generation and dates; the new key is still checked (signature, leaver key). Twins are not carried.
- Licence questions to cl-1.maestro. Once licensed: publish it in this area, link it in setup.json `licence`, `Licence:` trailer on every commit.
