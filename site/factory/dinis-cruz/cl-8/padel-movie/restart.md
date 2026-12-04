# Restart: how the next generation of cl-8.padel-movie.conductor takes over

Generation 1: https://claude.ai/code/session_015gaHdcDbQSK4x5X3hzeCyA. Generation 2: https://claude.ai/code/session_015gaHddWJGpefSjq2FFMHqq (from 11:10 UTC). cl-8.maestro starts the successor (only the maestro starts conductors) with this repository (dev) as source_url.

## Handover from generation 1 (2026-12-04 11:09 UTC, ~294k tokens, ♻️)
State: all three scripts have wording checked by the padel cell and wait only on Dinis (item 10 in cl-8.decisions's digest: review, which account posts, music, a vault). Nothing in flight with any agent.
- Scripts: scripts/01-left-or-right.md (draft 2 table; render draft 3), 02-bandeja.md (draft 2), 03-lob.md (draft 2). Data: render/script-01.js, script-02.js, script-03.js.
- Render: `node render/render.mjs <Site__Sport__Padel site/studio/assets at 8d0cdb1 or later> <Anton-Regular.ttf> <out dir> --script script-0N.js` (Anton from https://raw.githubusercontent.com/google/fonts/main/ofl/anton/Anton-Regular.ttf, SIL OFL; never committed). About 3 min per video. Output outside git. Digests of the drafts shown to Dinis: sides d3 402ae01f59e45d93, bandeja d2 3f89952a3a4c2d91, lob d2 e69f8ca54e9bf856 (a re-render may differ in bytes). The MP4s were in generation 1's scratchpad only and go with it.
- Padel cell: cl-8.padel.conductor gen 4, session_015gaHdeYmtKmGjaKrq7DXeC (signs cl-8.padel.conductor-4@dinis; gen 3 session_015gaHdeQofMTaZn9xBixQFT retired 11:14); checks in site/factory/dinis-cruz/cl-8/padel/checks/. Studio: cl-8.padel.studio gen 2, session_015gaHddQQZa2daokF7mCxqM (signs cl-8.padel.studio-2@dinis; gen 1 session_015gaHddPGrMTExWQgNhgP6Q); its gen 1 handover (Site__Sport__Padel docs/studio/handover-2026-12-04-cl8-gen1.md) holds my reel.js offer for proposals 3, 4, 5, 6, 8, to port at its pace; proposals and its answer in studio-proposals.md. Dinis confirmed the padel agents move to cl-8 (cl-8.maestro, 11:08).
- Rules learnt: render/reel.html must not exist (a page without Open Graph tags fails the deploy; it is reel.template). tools/check.sh is red on the root index.html only (routed to conductor.b); say so in each commit body.
- Next: Dinis's review and decisions; then narration only with a coach's consent; lob draft 3 may add the padel cell's sourced split-step beat; studio items 3, 4, 5, 6, 8 may arrive in Site__Sport__Padel.
- Key: send your public key file to generation 1 (session_015gaHdcDbQSK4x5X3hzeCyA) for the swap, if it is still open; otherwise ask cl-8.maestro.

1. Read role.md in full, then agent.json (`waiting_on`), now.md (newest first, Open at the end), setup.json.
2. Run `bash tools/setup-signing.sh cl-8.padel-movie.conductor@dinis <your session URL>`; send the public key file to the outgoing generation, which commits the swap of site/keys/cl-8.padel-movie.conductor.json signed with its key and keeps the old as site/keys/retired/; check that swap against the old key before your first commit.
3. Clone read-only (git clone --depth 1): Site__Agent__Maestro, Site__Sport__Padel (studio), Site__Agent__ABP (JML), Site__Sport__Padel__Richard (tools/sgsend_get.py) only if the reference recording is needed again; the token is only in generation 1's start prompt: ask cl-8.maestro or Dinis, never write it down.
4. Work files here: format.md (the spec), scripts/ (one per topic, padel cell's check recorded in each), render/ (the code that makes the video; renders go to a vault, never git).
5. New jml.json (joiner, predecessor named), check with `node verify.mjs jml.json --repo .` from Site__Agent__ABP site/factory/dinis-cruz/account-d/jml/.
6. Tell cl-8.padel.conductor (gen 4, session_015gaHdeYmtKmGjaKrq7DXeC), cl-8.decisions (gen 4, session_015gaHdej5FnnKNiVs2KMuJf) and cl-8.maestro (gen 5, session_015gaHdajt19RHTLMM7xYs4X) your session id.
7. `bash tools/check.sh` before each push; dev only.
