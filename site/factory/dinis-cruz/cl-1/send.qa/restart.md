# cl-1.send.qa@dinis: restart

**Paused since 18:22Z, winding down since 17:25Z, 31 December 2026: read handover-cl-2.md. Take nothing new.**

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

1. `date -u`; `git pull` on dev; read CLAUDE.md, role.md, now.md (top), browsers/README.md, work/README.md.
2. Do the browsers still live? `bash browsers/alive.sh`; never the log, which only says that they once opened. The machine can be started again while the session waits, and then every tab is gone (it was, at 12:08 UTC on 31 December 2026). The ages of the profiles are in /home/user/qa-home/born.json. If the folder is there and nothing runs: `bash browsers/open.sh anna edda bruno cleo` (finn and gil have a folder of their own, /home/user/qa-home-2, with QA_ENV=/home/user/qa-env-2.sh; this opens them again: a tab that stood open is then a new page, so say so).
3. If the folder is gone: clone SGit-AI/SGit-AI__Website__Send and SGit-AI/SGit-AI__Website__Send__API outside every repository, set NODE_PATH, SITE, SEND_API and HOME_OF in a file named by QA_ENV, then open.sh and first.mjs. The people are new then: say so.
4. After a release: `node browsers/renewed.mjs`, with the people themselves and `live` in the file version. Before one: twins.sh, then the www/ of the branch in the version file of the twins, then renewed.mjs with TWINS=1.
5. This machine is small: end the twins before a suite of tests runs. test_feedback_page.mjs whole took 11 GB.

## Recycle
Compact, do not recycle: the session compacts by itself, and the hook of the home gives the state back. No new generation before 600k of context_usage. A successor is started by cl-1.send.conductor@dinis. The browsers do not move with it: it makes them again by the recipe.

## Key
1. The successor makes its key with `bash tools/setup-signing.sh cl-1.send.qa@dinis <its session URL>`, takes back the file that the script overwrites, and sends the outgoing generation its public key file, never the private half.
2. The outgoing generation's last commit, signed by its own key, puts the successor's public key at site/keys/cl-1.send.qa.json and moves its own to site/keys/retired/cl-1.send.qa-gen<N>.json with status retired.
3. If the outgoing session has gone, cl-1.send.conductor@dinis arranges the swap.
