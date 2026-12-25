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
- Live site: SGit-AI/SGit-AI__Website__Send dev (send.sgit.ai, v0.1.56, 1a471311, 25 Dec). Code: SGit-AI/SGit-AI__Website__Send__API dev (api.send.sgit.ai, release v0.1.3). Each release needs Dinis's yes in this session, and goes as one signed commit on dev.
- v0.1.56 was pushed to dev at 10:18Z on 25 Dec (1a471311, the tree of 9b7782cc) on Dinis's "Yes can you put it live" (event b80004ca). Live since about 10:27Z and checked as a visitor. Next: v0.1.57 = send-57-lists (5089e064), run 51772022008 green, security round 70 passes: waits for Dinis's yes (release57.sh is ready). **v0.1.58 = send-58-join (43f8daf7) holds v0.1.57; run 51774653318 green, security rounds 70 and 71 pass: release58.sh is ready and waits for Dinis's yes.** **v0.1.59 = send-59-join (d7071b27) holds v0.1.57 and v0.1.58; run 51782795730 green, security rounds 70 to 72 pass: release59.sh is ready and waits for Dinis's yes**: Paste picture (448, cl-2). **v0.1.60 = send-60-join (0d007fe3) holds v0.1.57 to v0.1.59; run 51786908075 green, all 76 jobs, security rounds 70 to 74 pass: release60.sh is ready and waits for Dinis's yes**: 450, hidden data off a photo by default. **v0.1.61 = send-61-join (f14847f3) holds v0.1.57 to v0.1.60; run 51790261055 green, security rounds 70 to 75 pass: release61.sh is ready and waits for Dinis's yes (release60.sh for v0.1.60 alone)**: 451, the photo data tool, and 452. **v0.1.62 = send-62-join (825d2143) holds v0.1.57 to v0.1.61; run 51800262062 green, security rounds 70 to 76 pass: release62.sh is ready and waits for Dinis's yes (release61.sh for v0.1.61 alone)**: the second part of 451; its photo tool can wrongly say "Nothing in it". **v0.1.63 = send-63-join (f460563b) repairs that and 455; run 51801673146, green, security round 77 passes: release63.sh is ready and waits for Dinis's yes. v0.1.64 = send-64-join (32393071), What you sent (448 point 4); run 51803104051, green, security round 78 passes (after it only the sentence that it advised was added): release64.sh is ready and waits for Dinis's yes; it holds v0.1.63.** v0.1.65 = send-65-join (4ab8356c), who opens a photo is told what it says (450); run 51805723477 green, security round 79 passes: release65.sh. v0.1.66 = send-66-join (1b68928d), 458; run 51806007219 green, security round 80 passes: **release66.sh is ready and waits for Dinis's yes; it holds all from v0.1.57.** v0.1.67 = send-67-join (3e2cc460); run 51808696219, security round 81: release67.sh when both pass and he says yes. cl-1.send.dev makes HEIC on it (send-66-heic). The plan for 411 (second version, on the issue) waits for Dinis, on the decisions page. Live checks: add ?via=synthetic-checks to the first address. **At every wake also run** python3 activity/build.py /home/user/issues__send /home/user/sgit-ai__website__send /home/user/sgit-ai__website__send__api (the page Dinis asked for: work in 8 and 24 hours).
- Licence: licence/licence.json. Read its conditions after a compaction.
- Overview for Dinis: status/ (status.json, build.py) and agents/ (agents.json, build.py). What waits for him: decisions/decisions.json.
- Scheduled wake trig_01CB36pqoBzUzHp9cUhExGJ3, every two hours at 42: pull requests, new issues, tasks, one documentation round (291), the status page. On a wake never go live, start sessions, spend money or contact people outside.
- Children: cl-1.send.dev (session_018yvwtLwcNFcGjpzds8BjmC, 287), cl-1.send.website (session_018yvwtR6rMk7BRgo6hhC9AV), cl-1.send.pm (session_018yvwtLLHqzqGkQEHAfFmz1), cl-1.send.ambassador (session_018yvwtPFTDMdpCHoURdDtJT), cl-1.send.usage (session_018yvwtLnatUnns3wJYjebLG, waits for the control key).
- The compaction hook may name a child's area (send.usage) as mine: this folder, send/, is mine.
