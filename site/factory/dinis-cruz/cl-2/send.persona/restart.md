# cl-2.send.persona@dinis: restart

1. `date -u`, `git pull --rebase` on dev. Read CLAUDE.md, now.md, role.md, agent.json
2. Read [the hand-over](../../cl-1/send.persona/handover-cl-2.md), above all part 6, then my [taking-over.md](taking-over.md) and [work/README.md](work/README.md)
3. Read the standing note, the first comment of Issues__Send #175, and look at the newest branch send-NNN-join of the site
4. Clones, beside each other: SGit-AI__Website__Send and SGit-AI__Website__Send__API (public, read); Issues__Send (attached with push)
5. Go on with what now.md calls Next

**Tests of the site:** `python3 tools/build.py`, `python3 tools/check.py`, then `SEND_API=<the API> AXE=<the folder of axe-core> node tests/run.mjs --go-on --at-once 2 first_persona your_key`. AXE is the folder, not the file. Do not touch website/ while tests run.

**Key:** a new session makes its own with `bash tools/setup-signing.sh`. The private half of mine is only in this container, and nobody would miss it.
