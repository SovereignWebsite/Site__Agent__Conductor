# cl-2.send.qa@dinis: restart

1. `date -u`, `git pull --rebase` on dev. Read CLAUDE.md, now.md, role.md, agent.json, then [the hand-over](../../cl-1/send.qa/handover-cl-2.md), above all part 6
2. **Do the browsers live?** `bash browsers/alive.sh`. Folder there and nothing runs: `bash browsers/open.sh anna bruno cleo dario edda finn gil` (a tab that stood open is a new page then: say so). Folder gone: open.sh, then `node browsers/first.mjs anna`, then the others. The people are new then: say so
3. **What it needs, outside every repository:** clones of SGit-AI__Website__Send and SGit-AI__Website__Send__API (public, read), and a file `/home/user/qa-env.sh` with NODE_PATH, SITE (a built checkout), SEND_API and HOME_OF (/home/user/qa-home, mode 0700)
4. **Before a release:** the live version and the branch each in a work tree of its own; in both `python3 tools/build.py`, then `python3 tools/open_tabs.py --add --history origin/dev`. Then `bash browsers/round.sh <live www> <new www> <version>` in the background: about 6 minutes. After it, the walks with stage.mjs
5. **After a release:** write `live` into HOME_OF/version, then `node browsers/renewed.mjs`, then `node browsers/after.mjs <version>`, then `node browsers/home.mjs anna bruno`
6. Go on with what now.md calls Next

**My machine is used by two at once?** Twins take the same ports: never two rounds at the same time.

**Key:** a new session makes its own with `bash tools/setup-signing.sh`. The private half of mine is only in this container, and nobody would miss it.
