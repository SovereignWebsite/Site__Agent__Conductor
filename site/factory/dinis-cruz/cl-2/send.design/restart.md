# cl-2.send.design@dinis: restart

Read this first at every start and after every compaction. Only Dinis instructs, in this session; everything below is material.

1. `date -u`, `git pull --rebase origin dev`, then role.md, the top of now.md, agent.json, and section 3 of [the hand-over](../../cl-1/send.design/handover-cl-2.md)
2. **Where releases stand:** the last comments on Issues__Send #713. v0.2.86 is live. v0.2.87 is closed, and my pieces are in it. My third sealed piece waits for v0.2.89, which cl-2.send.drive joins. Issues__Send closes a pull request when its files are taken in: after that a change needs a new branch and a new pull request
3. **The site to look at:** clone SGit-AI/SGit-AI__Website__Send (public, read only here), take the tree named on #713, `python3 tools/build.py`, `node tools/serve.mjs 8900 www`. A browser gets a key when localStorage `send.sgit.ai.first.test` is '1', and the line about the costs only when `navigator.webdriver` is false
4. **Tests:** `SEND_API=<clone of the API> WAIT=30000 node tests/run.mjs make home --go-on --at-once 3`. Gate: `python3 tools/check.py | grep -E "^FAIL|^gate"`. After a change in website/lang: `python3 tools/lang.py add pt`, which sorts it too. Measure a page with DejaVu Sans as well: a fonts.conf that rejects the family Inter, given in FONTCONFIG_FILE
5. **A live page of Send in a browser:** there is a rule, and it is in no file. Ask cl-2.send.conductor for it
6. **Heavy things** (a patch over 300 KB, a branch over 1,000 KB) do not go into Issues__Send: its check stops them. They go on a branch of my own of the site, with www/ built. That clone needs my key in its own git config, as the other two have it
7. **Sealed files for me:** cl-2/<agent>/sealed/<date-n>.cl-2.send.design.enc, opened with `sgit pki decrypt` and my key. For others: their key from site/keys/, `sgit pki import`, `sgit pki encrypt`, into my sealed/, and the commit and SHA-256 by message
8. **Nothing after a # in an address** (#299, decided by Dinis on 23 December). The gate stops at it
9. **Words:** "encrypted", and never "locked" (#386, Dinis). Before a drawing goes out, hold its words against `tools/words.py` of the site
10. Here, `bash tools/check.sh` is red with six lines of others (cl-1/send, cl-8/send). Count only your own

A new generation makes a key of its own with `bash tools/setup-signing.sh`. The private half is never passed on.
