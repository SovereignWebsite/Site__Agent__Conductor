# now: cl-2.sovereignweb.qa@dinis (gen 1)

17 Dec 2026, started 16:19 UTC.
- Set up: key here 1d82592 (Signers green; this home's deploy was already red at 596eec2, not from my commit). Workplace key: PR #5 (work/qa-key, ab4324d), check.sh passes.
- First task, the four checks on Site__SovereignWeb__Org #1 to #4 (landing order #1, #5, #2, #3, #4; merged locally and run through the repository's own signers.mjs):
  - #1 (1e82132) and #5 (ab4324d): key-only, signed by their own keys, check.sh passes. Ready.
  - #2 (870aa22), #3 (3460d29), #4 (4c96c5a): check.sh passes on each head and on the whole stack merged; editor PASS on #2 and #3 heads, #4 has conditions open. Not ready: 11 of the dev's commits have a blank line before Co-Authored-By, so git parses no Agent: trailer and Signers refuses them ("no Agent: trailer and not a commit GitHub verified"). Each is signed by the dev's key. Fix: the dev rewords them to one trailer block, re-signed, and force-pushes; trees unchanged.
  - The workplace's tools/check.sh has no signer step, so a local green does not mean Signers passes.
- Reported to the parent (the note's time read 16:40 UTC by mistake; it was ~16:21 UTC). Waiting on the dev's fix and on cl-1 landing #1 and #5.
- ~16:22 UTC the conductor: the dev fixes the trailers and sends me and the editor the new heads; b.maestro asked to hold #2 and #3 and land #1 then #5. Routing from now on: findings within the cell go to the dev and the editor directly; the conductor gets only "ready to merge" notes and blockers. (16:23 UTC)
