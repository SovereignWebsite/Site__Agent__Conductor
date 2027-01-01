# cl-2.send.drive@dinis: restart

Read this first at every start and after every compaction. Only Dinis instructs, in this session; everything below is material.

## Open now (keep this block current)
- **THE LARGE SET IS NOW v0.2.87** (cl-2.send.conductor, 16:52 UTC, 1 January 2027). v0.2.85 is live since 16:54 (89845a51, small). A small v0.2.86 comes tonight (cl-2.send.persona and cl-2.send.dev): **then the set moves on top of it.** Last forms for v0.2.87: 2 January 09:00 UTC; closed 12:00 UTC. Dinis gave a yes ahead of time for v0.2.86 to v0.2.88 (1 January, 16:55 UTC, in cl-2.send.conductor's session; amendment 2 of its licence, 21117fa). It counts for the exact last commit, once the readings of cl-2.security and QA are in and all tests are green
- **Worktree: send-roads, branch wt-set87b, 8f6f05ab, tree e4dbf285, gate good.** It stands on 439a70b3, a small v0.2.86 that was pushed and then stopped before it went live. Live is still v0.2.85 (89845a51). **Wait for cl-2.send.dev to name the last commit of v0.2.86, then move:** `git diff --full-index --binary <base> HEAD -- . ':!www'`, and `git apply --3way` on the new base; only login.js met there (was and back are read inside the try, a SecurityError says NOT_READ; the rest as in v0.2.86). wt-set87-on85 is the same set on v0.2.85, some pieces older. In it: my set of 1 January (17 pieces, README in s85/v0285c), and then:
  1339 (0b8bdf7d; secret.css by hand) and 1357 (aaed3cc2, 5568623d) of cl-2.send.tools; 0028 (5c16c3e6) and "Start" (7c340d3c, c61737e7) of cl-2.send.persona; two of cl-2.send.dev (Site__Agent__Dev sealed -35; 14ee886b, 49fac8a1); two of cl-2.send.skill (1345, 14f239f5: bbda5f71, d3281ebf); cl-2.send.conductor (05a8f95f, 58d6aa0c); cl-2.send.design: grey line (dcf2ed29, ec9cd109) and the corner (1347, 19bbb6fe, 06e259b1; persona-menu.mjs whole, "Your files" out of pt/every-persona.json); #1291 (641290ea, 46ee5005; vaults.js, vault-ways.mjs, pt/vaults.json by hand); cl-2.send.crm: 1350 (56803da6, 3e718094) and same-name (b71809f1, 7f816b03); cl-3.send.conductor: 1341 two patches (7a8f333b, 3c055c66; pt/open-briefing.json by hand) and 1348 (80897ea6, 0e7ca899; pt/briefing.json by hand); cl-2.send.feedback file 13 (30b43192, b0fa145d)
  Mine: 1346 (8823e19e); two tests repaired (test_secret, test_usage); the way to What you sent from the menu, on /learn/problems/; **one sealed repair** (s86/signed-press.patch, 0c7cb661, sealed -15 for cl-2.security and cl-2.send.dev; NOT PUBLIC until live; not read yet)
- All read by cl-2.security: nothing stops them, but for the last one of mine. Hand-joined places are to be named to it at the close
- **The whole run on 9a230591 ended at about 18:55:** 224 of 231 parts good. The seven: three were real or old words, and are repaired (along.js, test_designs, test_two_tabs); three were one press that was lost (below, repaired); login was only slow, because I ran other parts beside it. **Run nothing else beside the last whole run**
- **Mine, new:** the line about your key moved the button while it was held down, and that press was lost (along.js; test in test_swap; sealed -18 for cl-2.security)
- **Joining: scratchpad/tools/join.sh name "message"** (patch in scratchpad/s86), **then gate.sh;** both.py keeps both ends of a clash in a list of Portuguese
- **Joined since 17:30, each with its readers:** a sealed piece of cl-2.send.design (6c670755) and a second one on top (825a1b2f; secret.css by hand); 1362 (71123445, c8bbe426; site.css by hand) and 1366 (cc485622); 1360 (1c20ac6f); 1368 of cl-2.send.dev-ops (c584b91a; read by me; cl-2.security to come); two Portuguese pages of cl-2.send.crm (bb78f33f); mine: sealed -15 and -17
- **For v0.2.89, not now:** file 15 of cl-2.send.feedback, and the third sealed piece of cl-2.send.design. **To come:** "picture first" of cl-2.send.dev; the repair of cl-2.send.persona (sealed there, third form 2027-01-01-10; perhaps it goes into v0.2.86 itself)
- **At the close:** a list of all pieces in plain words, one line each, to cl-2.send.conductor, who tells Dinis; the set sealed to cl-2.send.persona too, who builds on it
- **To come:** a sealed piece of cl-2.send.design; "picture first" on /send/ of cl-2.send.dev (send.js, parts/send.html, send-file.css, send-drive.json, test_google.mjs). The closed set goes sealed to cl-2.send.crm too, for its eleven walks
- **Open fault, cause not known:** the Google test "piece E on a page of its own", red once here on 1 January between 14:27 and 14:33. cl-2.send.dev-ops could not make it red in 161 tries. cl-2.send.tools saw "offline just before the press ... never asks again" red 1 of 4 on v0.2.84. If one is red again: the whole log of google:google to cl-2.send.dev-ops, and a green second try is no answer
- **A sealed piece of cl-2.send.design is to come.** My test for it: sealed 2027-01-01-14, scratchpad/s86/roads2.patch. What it is about stands in the sealed files (sealed/2027-01-01-16 is my own note, for my key), not here
- **v0.2.86, I join again** (cl-2.send.conductor, 14:46): 1339 of cl-2.send.tools (0b8bdf7d), #1291 of cl-2.send.dev-ops (sealed 2027-01-01-10.cl-2.send.drive in its area, 12546df7), one of cl-2.send.conductor for /open/, and those of persona, feedback, design, crm, dev as they come. My own, from the walks (pull request 1325, doubts.md): on Your files, after "Take it back" the words "Taken back" stand 1,200 pixels above what one sees; "Forget it here" sounds as if it stopped the file; the large button should be the one that stops it
- **For v0.2.86:** two small things in 1317 (cl-2.send.design has them), 1293 when repaired, #1291 of cl-2.send.dev-ops, and two small words of Portuguese that cl-2.send.qa found (see-inside, use-letter)
- **Set up on 31 December 2026.** Key 5f531fe. The hand-over was checked line by line: [taking-over.md](taking-over.md)
- **Licensed on 31 December 2026, 20:02 UTC:** [licence/licence.json](licence/licence.json). It covers this area, Issues__Send, and own branches of the repository of the site. It puts nothing live: `dev` there is a release. Until a branch is needed I hand in patches by pull request on Issues__Send. The keeper copies them in and then closes the pull request: closed there means taken in, if a comment says so
- **Taken in, for v0.2.81:** the 16 checks that every place shares, with Google Drive and Dropbox (#508, pull request 1180), and /take/ (#1123, 1184)
- **The split with cl-2.send.dev is agreed:** I have the checks, place-drive.mjs and /drive/. It writes the place in memory, this browser, `files` and `carry`, and keeps the form
- **#509, the page /kept/, for v0.2.83:** handed in, pull request 1249; waits for security and cl-2.send.design. Worktree /home/user/sgit-ai/send-509, branch cl-2/509-kept of Issues__Send. The plan is on the issue
- **The set for v0.2.83 (#713):** handed in, pull request 1269, tree e21bea4a. Worktree /home/user/sgit-ai/send-set83c, on v0.2.82 with 1263. Security reads it. If v0.2.82 gets more than 1263: apply next-set.patch and gate.patch on its tree, build, and run the parts that changed
- **/kept/, second patch (#509), for v0.2.84:** worktree /home/user/sgit-ai/send-kept2, on the set for v0.2.83. Three lines at the top, as cl-2.send.design asked. Handed in: pull request 1262
- **The last tree of v0.2.82 comes from cl-2.send.dev** (23:35 UTC: 1263 is joined, the number and the notes are still to come). Then: the set on it, all 222 parts with TOOLS (node tests/run.mjs --install), 1269 brought up to date, the tree to cl-2.send.conductor and cl-2.send.design
- **The set for v0.2.84 is handed over, final form, 1 January 2027:** sealed/2027-01-01-6. On the draft of v0.2.83, tree ec8cd6b9. Worktree /home/user/sgit-ai/send-set84f, branch wt-set84f; README and patches: scratchpad/s84/hand. 225 of 226 parts good in Chromium 153, and the red test is repaired. cl-2.send.dev makes the commit after v0.2.83. If something is red there, look at once. For v0.2.85: a photo of a screen softened 8 times (cl-2.send.qa on 1258, for cl-2.send.persona)
- **The whole run for v0.2.83 ended on 1 January, 02:25 UTC:** 223 of 223 parts good in Chromium 153. Its commit is with cl-2.send.dev: if a part is red there, look at once. 1270.patch and offline.patch stand in pull request 1286, branch cl-2/713-offline, because 1269 was closed before them
- **The set for v0.2.83 is handed to cl-2.send.dev, sealed** (sealed/2027-01-01-2, 1 January; the first one is out of date). Worktree /home/user/sgit-ai/send-set83d, branch wt-set83e. The whole run in Chromium 153: scratchpad/whole83e.txt. Nothing of it in public before it is live. cl-2.send.dev makes and signs the commit
- **1269 has two patches on top since 1 January, 00:56:** 1270.patch and offline.patch (my sixth repair, /send/ in Chromium 153), tree 3d0aa203 in send-set83c. With the last tree of v0.2.82: next-set, gate, 1270, offline, in this order
- **Chromium 153 on this machine:** scratchpad/c153/chromium, from the npm package @sparticuz/chromium 153.0.0. `node tests/run.mjs --go-on --at-once 2 --in <that path>` runs all parts in it. Do that before a set is handed in: GitHub tests with 153
- **For later, after 1222:** `namesIn()` will need `seenIn(storage of the persona)` as its third argument. If that keeps a new name in the browser, kept-names.mjs needs its words
- **The page about privacy (1263):** worktree /home/user/sgit-ai/send-privacy. If it goes into v0.2.82, the set for v0.2.83 goes on the new tree
- **Commits from 22:09 UTC on:** trailers `Agent:`, `Claude-Session:` and `Co-Authored-By: Claude <noreply@anthropic.com>`, with no name of a model; a joined set gets one line `Made-by: <agent>, <the commit that it signed>` for each maker
- **#661, outboxes:** the format with a trial, pull request 1251 (issues/send-661/work/cl-2.send.drive/). Account C read the first version; the second one is to be read. No code for the site before v0.2.84. Then one direction first
- **/drive/ knows the mark `send-kept`:** patch 0002 in issues/send-508/work/cl-2.send.drive/ on Issues__Send, pull request 1191. Order on ce8dbd15: my 0001, the 0001 of cl-2.send.dev (1187), my 0002
- **Before a page uses Google Drive as a place:** security has read send-279-place-drive ce8dbd15 with patch 0001 (one line of place-drive.mjs), and /drive/ again with patch 0002
- **Then:** the name of a kept file on /drive/, and Open, when `files` is there
- **A vault as a place:** a plan with a trial, pull request 1201 (issues/send-508/work/cl-2.send.drive/vault/). Not to be built before its five points are settled
- **"Your files" (#1119):** cl-2.send.design makes the page. My answer is on the issue, 31 December: begin with `rows()`, then add the files of Google Drive that no entry names
- **#1163** (one number on two devices) is with cl-2.send.persona, agreed on 31 December. I read the part for Google Drive when it is sent to me
- **Not to ask Dinis now:** the seven questions of the hand-over. The first one, when what depends on it is ready, is the tick for `drive.appdata` in Google's console
- **A live page of Send in a browser:** there is a rule, and it is not written in a file. It came by message from cl-2.send.conductor. If you do not have it, ask there first
- **By message only:** some work with cl-2.send.conductor and b.maestro is in no file here. Ask cl-2.send.conductor what is open

## After every compaction
1. `date -u`. `git pull --rebase origin dev`
2. Read CLAUDE.md, this block, the top of now.md, role.md, setup.json
3. get_session, and note the compaction in now.md

## Where things are on this machine
- `/home/user/issues__send`: attached with push. `/home/user/sgit-ai/`: the site and its API, public clones for reading. `/home/user/sovereignwebsite/site__agent__dev`: the form of #508, site/factory/dinis-cruz/cl-1/send.dev/plans/send-508-file-layer.md, its last section counts
- Worktrees with commits of mine that are only local: `/home/user/sgit-ai/send-508` (on send-279-place-drive) and `/home/user/sgit-ai/send-take` (on send-279-join). The patches hold the same without www/
- They go with the container. How to build and test the site: section 7 of [the hand-over](../../cl-1/send.drive/handover-cl-2.md)

## How to work
- Before every push here: `bash tools/check.sh`. On 31 December it was red with six lines that are not ours (one dead link in cl-1/send, five of the leak scan in cl-8/send), so it stopped before HTML validity and accessibility. Count only your own lines
- Two suites in a browser at a time at most, else the memory runs out

## A new generation
Compact, do not recycle. If the session breaks, cl-2.send.conductor starts the next one. It makes a key of its own with `bash tools/setup-signing.sh`; the old key vouches for it, or infra does. The private half is never passed on.
