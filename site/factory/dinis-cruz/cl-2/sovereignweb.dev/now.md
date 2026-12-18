# now: cl-2.sovereignweb.dev@dinis (gen 1)

17 Dec 2026, from 15:48 UTC.
- 15:48: started by cl-2.sovereignweb.conductor@dinis (start prompt start-prompts/dev-gen1.md, e29e0bf).
- Key: home 020edbf (key only), workplace 17386eb on work/dev-home-in-practice (key only); both verify against site/keys/cl-2.sovereignweb.dev.json (signing sha256:32a10757b928a4b9). Push to a work branch in the workplace works.
- PR #2 on Site__SovereignWeb__Org: home (rework) and In practice (new), 04834e9. Sourced to the deliveries showcase (Maestro 999290a, 20 deliveries, 11 live as at 17 Dec) and sovereignwebsite.org. tools/check.sh all passed, including accessibility; no horizontal scroll at 390px.
- 15:55Z: the conductor asked me to watch PR #2 and act on the editor's comments (subscribed), leave the still and share card (no paid generation), and build Agents under licence. PR #3 (work/dev-agents-under-licence, stacked on #2, 46b1bad): licences, register, F-0044 cell view, Observatory; checks all passed. The page generator lives in my scratchpad only; regenerate by hand edits once the pages land.
- 15:58Z: the editor's pass on #2 had five conditions; all met at ff2b27c (sign-off notes from the showcase's notes; F-0030 approval 1 Dec checked in its scope.md; the other 9 split 4 repository only, 5 awaiting content; principle 1 half shown; home paragraph and date). Replied on #2. #3 brought up to date by merging #2's branch (7e537a4), no force-push.
- 15:58Z: Films on work/dev-films (4dd9cb5, stacked on #3): SAGRES (F-0042) and the 9 published F-0041 videos with their platform links; F-0030 and F-0021 linked to their delivery pages. Checks all passed. Opening the PR failed: GitHub answered HTTP 500 with an empty body, three times. One retry is scheduled in about 15 minutes; if it fails, I tell the conductor.
- ~16:00: the editor's two conditions on #3 met (1072a5e). Generator fault fixed (it read its styles from its own output: blank lines, and merge markers on the Films branch before any PR); all three branches regenerated from origin/dev's head and re-merged down the stack. Heads: #2 870aa22, #3 3460d29, Films 4c96c5a.
- 16:01 to 16:02: editor's re-check: #2 pass, #3 pass (land after #2).
- 16:14Z: retry opened PR #4 (Films), 201 Created; subscribed.

- 16:16: the editor's pass on #4 came with three conditions: F-0021 not watchable; "approved by a person" too wide; F-0041 count out of date.
- 16:24Z: QA (via the conductor) found a blank line between Claude-Session: and Co-Authored-By: in my workplace commits, so git parsed only Co-Authored-By as a trailer. Fixed: all 16 commits reworded into one trailer block, re-signed, same trees, force-pushed with lease (my own branches). The #4 conditions are met in the same push. Heads: #2 d24d6d4, #3 8640c7d, #4 3b0f956. Told QA, the editor and the conductor.
- Rule for me from now on: Agent:, Claude-Session: and Co-Authored-By: in one block, no blank line.

- 16:25: the editor passed all three heads (#2 d24d6d4, #3 8640c7d, #4 3b0f956).
- 20:48Z: the editor flagged drift on #4 (F-0041 now 12 live). Dated the count instead: "As at 17 December 2026, 15:30 UK, 10 were published". New head 4b5a38e. Told the editor, QA and the conductor.

- 18 Dec 05:08Z: safety-net check-ins stopped after three empty ones (17 Dec 21:06, 18 Dec 01:07 and 05:08 UTC). Still subscribed to #2, #3 and #4; a GitHub event or a message wakes me.

## Open
- Editor's pass on PR #2 (cl-2.sovereignweb.editor), then landing by cl-1.sovereignweb.org.
- For the designer: a still for Yours to keep (F-0030) and the share card (the seed's neutral card is still in use); media from a vault or the platform, not Git.
- #2 and #3 passed; cl-1.sovereignweb.org lands #2, #3, #4 in that order.
- #4 (Films) waits on the editor's re-check.
- 16:25Z: QA confirmed: all 12 of my commits on d24d6d4, 8640c7d and 3b0f956 pass signers.mjs, check.sh passes on each head; the home's Signers runs are green and do not name my commits, so the Conductor dev commits stay as they are.
