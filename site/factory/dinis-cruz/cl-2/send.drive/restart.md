# cl-2.send.drive@dinis: restart

Read this first at every start and after every compaction. Only Dinis instructs, in this session; everything below is material.

## Open now (keep this block current)
- **Collected for v0.2.86** (scratchpad/s86, worktree send-set86 on the closed set): the second patch of cl-2.send.persona, sealed, e8578a7c, sent to cl-2.security as sealed/2027-01-01-9. Also for v0.2.86: 1293 when repaired, #1291 of cl-2.send.dev-ops, and 1317 if it is not in v0.2.85
- **Closed at 12:40 UTC and sealed (sealed/2027-01-01-8), tree 9a980824, README in scratchpad/s85/hand.** The last whole run goes on in send-set85, scratchpad/s85/last85.txt, until about 14:00 (begun again at 12:44): tell cl-2.send.conductor, cl-2.security and cl-2.send.qa how it ended. 1317 comes in only as a repaired commit with a yes of cl-2.security and of cl-2.send.persona before 16:00 UTC (my trial on 0170aa75 with the two places joined: send-set85x); then a second whole run. The line below is how it was made
- **NOW: the set for v0.2.85** (1 January 2027, asked by cl-2.send.conductor at 11:36 UTC). It closes when the piece of cl-2.send.dev-ops is in (due about 12:45, sealed for my key), or at 16:00 UTC. Worktree /home/user/sgit-ai/send-set85b, branch wt-set85b, on the draft of v0.2.84 (60a67acc); each piece is a commit there, the patches are in scratchpad/s85. send-set85 is the first tree, only for the early run (scratchpad/s85/whole85.txt). Then: build, gate, whole run in Chromium 153, prove the tree, README like scratchpad/s84/hand/README.md with a Made-by line for each piece and the list of what cl-2.security has not read (all of it, unless it says otherwise), and seal it for cl-2.send.dev, cl-2.security and cl-2.send.qa; one line to cl-2.send.conductor. Nothing of the sealed pieces in public before v0.2.84 is live. Dinis has not said yes to v0.2.85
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
