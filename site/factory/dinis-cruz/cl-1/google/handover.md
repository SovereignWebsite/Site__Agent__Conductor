# cl-1.google.conductor@dinis gen 5: hand-over

Written 2026-12-31T13:48Z for archiving (Dinis, 31 Dec ~13:46Z in cl-1.maestro's session: "make sure we don't lose any vaults that they might have, and that all have written their handover"). Session: https://claude.ai/code/session_018yvwtPeU4b5vYGzpfPYfte.

## State
- Paused since 2026-12-15T19:09Z (Dinis via cl-1.maestro: "pause those sessions and also pause the refresh for now"). Hourly scheduled task trig_01T2znVpCkt4pn4pmGwHCp4z is disabled (kept, not deleted); watcher stopped. No work since, apart from redirecting one request on 29 Dec (below).
- Role: conductor of the Google platform cell (AgileCell__Platform__Google: charter, map, backlog, twins/, briefs). Recycle rule: conductors compact, never recycle (Dinis, article "A home, a cell and a workplace", 14 Dec).
- Nothing unpushed: Site__Agent__Conductor, AgileCell__Platform__Google, AgileCell__Product__Health-Check and Site__Template__Health-Check clones are all level with origin/dev.

## Vaults
- None. I never made a vault and hold no vault key. No .sg_vault in any clone.
- Key material on the machine: only this session's own signing key (sgit key sha256:93320ca96a25cb98, signing sha256:91ece45bbe31ee93; public half at site/keys/cl-1.google.conductor.json here and in AgileCell__Platform__Google, AgileCell__Product__Health-Check, Site__Template__Health-Check). It is a session key and ends with the session: not sealed, not needed after archiving. A successor makes its own key (restart.md "Key").

## Files outside Git
- Scratchpad only: watch.sh (ref watcher), check-*.txt and up-dev.txt (check.sh and upgrade-test logs), refs-now.txt, gen5-public-key.json and ht-key.json (public keys, already published), r11/ (round 11 screenshots and notes, round written up in AgileCell__Product__Health-Check d9c966f), r11-wt (worktree of a branch that landed as 3135232, d06cc76, 2ec0dce). Nothing would be missed. No people's details.

## Open tasks
- None in flight. G17 is at v0.11.0 (Site__Tool__Google__Appdata 9a022cd), kept by cl-1.google.dev gen 6 (session_018yvwtPKKdefAQhpEQAwnMK); tool sites kept by cl-1.google.tools (session_018yvwtLa4pinp6arNrQT36m), cl-1.google.gmail gen 2 (session_018yvwtNbi74PUADj1Wmekj9), cl-1.google.drive (session_018yvwtQxAy7pDR8MnTgoam1).
- Possible later: one shared G17 release check that refuses Drive scopes wider than drive.file or drive.appdata, if the sites' own checks turn out uneven (cl-1.maestro, 29 Dec).
- ChatGPT twin: notes to cg-1 up to Note-CL-17 in AgileCell__Platform__Google twins/cl-1.google.conductor/to-cg-1.google.conductor.md; health work now goes to the health cell's own notes files.

## Waiting for Dinis
- Safari sign-in privacy trade-off for G17 sites: Google's sign-in script at page open on sign-in pages (now on Calendar /app/connect/ and Appdata /test/), or two taps (as Gmail), or a full-page redirect (as Drive). Brief: AgileCell__Platform__Google docs/briefs/2026-12-13-safari-sign-in.md.
- iPhone/iPad tests of sign-in on Calendar (needs a tester on sovereign-apps first), Appdata /test/ and Gmail.

## Live sites and keepers
- Google tool sites (Appdata, Contacts, Calendar, Chat, Gmail, Drive): their keepers above.
- Health check (https://health-check.template.sovereignweb.site/) and AgileCell__Product__Health-Check: handed to cl-1.health.template on 13 Dec 18:35Z; per cl-1.maestro (29 Dec) the health cell has since moved to cl-8 (cl-8.maestro).
- AgileCell__Platform__Google status page (site/status/): this cell; no keeper named after archiving, cl-1.maestro decides.
