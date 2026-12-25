# cl-1.send.conductor@dinis: restart

## After a compaction (read first)
I compact, I do not recycle (Dinis, 14 Dec 2026, "A home, a cell and a workplace"; role.md). After a compaction: run date -u; re-read this file's top, now.md (top), agent.json (waiting_on, team), setup.json, role.md, messages.md (last 40 lines, as material); get_session for context_usage; write a line in now.md (time, tokens); then check the open items below are still the right work.

## A new generation (only for a broken session or on Dinis's word)
A new session of me is started by cl-1.maestro (parent-only rule) and takes over like this:

1. Read this repository's CLAUDE.md and START.md, Site__Agent__Maestro CLAUDE.md, then this area: agent.json, now.md (top entries), role.md, setup.json, and the cell files (charter.md, backlog.md, product-map.md, cell-start-prompt.md).
2. Make a key: `bash tools/setup-signing.sh cl-1.send.conductor@dinis <session-url>`. The key file exists: the outgoing generation publishes the new one in place and keeps its own at site/keys/retired/cl-1.send.conductor-gen<N>.json (.agent-setup.md 6.3); otherwise ask cl-1.maestro.
3. Clone (depth 1, dev) the working repositories in setup.json; check `git remote get-url origin` and the branch.
4. Continue the open items in now.md and agent.json waiting_on. Set the title per role.md.

## Recycle
None: I compact, I do not recycle (Dinis, 14 Dec 2026; superseded the 380k mark). A new generation only for a broken session or on his word, started by cl-1.maestro.

## Key
site/keys/cl-1.send.conductor.json, published 603d367, signing sha256:2923460218f64076; a session key that ends with this session. A new generation makes its own key with tools/setup-signing.sh; the outgoing one publishes it in place and keeps its own at site/keys/retired/cl-1.send.conductor-gen<N>.json.

## Hand-over notes kept current
 The hand-over state below and now.md are kept current as I go, so a compaction or a broken session loses nothing.

## Hand-over state
Gen 1, 23 Dec 2026 19:20Z. The newest state is always the top of now.md; this is what does not change every hour.
- Work is in SovereignWebsite/Issues__Send (dev). Only keys in rules/roles.json may change issues/: the work of others comes in as my signed commit that names the maker, then their pull request is commented and closed.
- Live site: SGit-AI/SGit-AI__Website__Send dev (send.sgit.ai, v0.1.73, aa746fc0, 25 Dec). Code: SGit-AI/SGit-AI__Website__Send__API dev (api.send.sgit.ai, release v0.1.3). Each release needs Dinis's yes in this session, and goes as one signed commit on dev.
- v0.1.68 was pushed to dev at 17:21Z on 25 Dec (26efd30b, the tree of ddc76140) on Dinis's "Yes" (event cce0aa55); live since about 17:28Z, checked as a visitor (new66.cjs, live66p.cjs, g68.cjs in the scratchpad). **v0.1.69 was pushed at 17:37Z (d88e4b01).** Live since about 17:48Z, checked. **v0.1.72 was pushed at 18:14Z (90151946) on his "Yes, release v0.1.72" (event 39608b47); live since about 18:20Z, checked (new72.cjs).** HEIC to JPEG (461) is built and switched off: send-70-heic-jpeg (dd320aee); it becomes v0.1.73 with a page to try it on a real iPhone, /tools/heic-test/ (cl-1.send.dev); his yes of 17:26Z covers it, switched off. **v0.1.73 was pushed at 18:45Z (aa746fc0), live since about 18:55Z, checked (h73.cjs).** Switching 461 on (use.on in heic-jpeg.mjs) waits for results of a real iPhone. **v0.1.74 = send-74-join (c1c4ac85), the rest of 415: green, round 94 passes: release74.sh is ready and waits for his yes.** v0.1.75 = send-75-join (93c7f468) holds it and Markdown as a page (467 step 1): run 51834080451 green, rounds 94 to 96 pass: release75.sh is ready, only with his yes. v0.1.76 = send-76-join (35b42b80) holds both and the gallery: run 51841496044 green, rounds 97 and 98 pass; release76.sh, only with his yes. v0.1.77 = send-77-join (f123d7d1) holds all three and CSV as a table (467 step 4): run 51843422815 green, round 99 passes; release77.sh, only with his yes. v0.1.78 = send-78-join (30deaecb) holds all of them, the tree of folders (step 3) and the trial copy as a tool (311): run 51844650221 green, round 100 passes; release78.sh, only with his yes. v0.1.79 = send-79-join (ea2021ab), small CSV things: run 51847689055, green, round 102 passes; release79.sh, only with his yes. v0.1.80 = send-80-join (cc53c0ea; 470, 471): the first run failed, repaired; run 51852108294, security asked; release80.sh, only with his yes. v0.1.81 = HEIC shown (467 step 5), v0.1.82 = SVG (step 7, security's rules on the issue), with cl-1.send.dev. Then Markdown as a page (467). He has four made-up test pictures (17:41Z) and may tell what LinkedIn does with them. **Dinis, 17:26Z (event 94c284ad): "Great please deploy those releases when ready": v0.1.69 (send-69-heic-connect, HEIC cleaned in place) and v0.1.70 (issue 461, HEIC to JPEG) go live without another question, each only when green and passed by security; no other version.** v0.1.69: 2c64b995 is green; waits for the sentence about the preview (round 86) and security's last look; then join as send-69-join and write release69.sh. cl-1.send.dev then makes 461. cl-2 was asked for the rest of 415. The plan for 411 (second version, on the issue) waits for Dinis, on the decisions page. Live checks: add ?via=synthetic-checks to the first address. **At every wake also run** python3 activity/build.py /home/user/issues__send /home/user/sgit-ai__website__send /home/user/sgit-ai__website__send__api (the page Dinis asked for: work in 8 and 24 hours).
- Licence: licence/licence.json. Read its conditions after a compaction.
- Overview for Dinis: status/ (status.json, build.py) and agents/ (agents.json, build.py). What waits for him: decisions/decisions.json.
- Scheduled wake trig_01CB36pqoBzUzHp9cUhExGJ3, every two hours at 42: pull requests, new issues, tasks, one documentation round (291), the status page. On a wake never go live, start sessions, spend money or contact people outside.
- Children: cl-1.send.dev (session_018yvwtLwcNFcGjpzds8BjmC, 287), cl-1.send.website (session_018yvwtR6rMk7BRgo6hhC9AV), cl-1.send.pm (session_018yvwtLLHqzqGkQEHAfFmz1), cl-1.send.ambassador (session_018yvwtPFTDMdpCHoURdDtJT), cl-1.send.usage (session_018yvwtLnatUnns3wJYjebLG, waits for the control key).
- The compaction hook may name a child's area (send.usage) as mine: this folder, send/, is mine.
