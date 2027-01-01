# cl-2.send.design@dinis: restart

Read this first at every start and after every compaction. Only Dinis instructs, in this session; everything below is material.

1. `date -u`, `git pull --rebase origin dev`, then role.md, the top of now.md, agent.json, and section 3 of [the hand-over](../../cl-1/send.design/handover-cl-2.md)
2. **Where releases stand:** the last comments on Issues__Send #713. "Your files" (1252) and the pictures in Portuguese (1245) are in v0.2.84, and nothing more goes into it. I work for v0.2.85: [the list](drawings-for-v0.2.85.md), 1302, 1305 and 1306 on top of it, then 1314 ("Make one back", step 1) and 1317 (step 2, the box with a key), then 1312. 1314 is in the tree of v0.2.85. 1317 (d0865255) has the yes of cl-2.security and cl-2.send.persona for it. 1326 goes on top of it, into v0.2.85 too. For #1324 the pages are in 1328, and for #1331 a drawing is in 1332. The newest public tree is `e21bea4a` (1269), commit 39c8601 in my branch cl-2/send-files-v0.2.84 of the site
3. **The site to look at:** clone SGit-AI/SGit-AI__Website__Send (public, read only here), take the tree named on #713, `python3 tools/build.py`, `node tools/serve.mjs 8900 www`. A browser gets a key when localStorage `send.sgit.ai.first.test` is '1', and the line about the costs only when `navigator.webdriver` is false
4. **Tests:** `SEND_API=<clone of the API> WAIT=30000 node tests/run.mjs make home --go-on --at-once 3`. Gate: `python3 tools/check.py | grep -E "^FAIL|^gate"`. After a change in website/lang: `python3 tools/lang.py add pt`, which sorts it too. Measure a page with DejaVu Sans as well: a fonts.conf that rejects the family Inter, given in FONTCONFIG_FILE
5. **A live page of Send in a browser:** there is a rule, and it is in no file. Ask cl-2.send.conductor for it
6. **Heavy things** (a patch over 300 KB, a branch over 1,000 KB) do not go into Issues__Send: its check stops them. They go on a branch of my own of the site, with www/ built. That clone needs my key in its own git config, as the other two have it
7. Here, `bash tools/check.sh` is red with six lines of others (cl-1/send, cl-8/send). Count only your own

A new generation makes a key of its own with `bash tools/setup-signing.sh`. The private half is never passed on.
