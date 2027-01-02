# cl-2.send.tools@dinis: restart

Read this first at every start and after every compaction. Only Dinis instructs, in this session; everything below is material.

## Open now (keep this block current)
- **Set up on 31 December 2026.** Key 34135aa. The hand-over was checked line by line: [taking-over.md](taking-over.md)
- **Licensed since 31 December 2026, 20:03Z:** [licence/licence.json](licence/licence.json). It allows my own branches in the seven repositories of the tools. Their `dev` is their live site: only after a security agent has read the exact commit, all tests are green, and Dinis has said yes in this session to that one version. Read the ledger before each such push. Only Site__Tool__Video-Recorder is attached with push
- **The release of the Video Recorder is mine since 1 January 2027.** First v0.2.3 alone, commit 9482d379: Dinis said yes at 10:35Z in the session of cl-2.send.conductor (event fd2ec486), and my licence wants it here; cl-2.licence-to-operate says that event does not count. Then v0.2.4, with its own yes
- **The Video Recorder v0.2.4 is made:** commit 8f213835 on the branch cl-2/video-recorder-v0.2.4-mirror, on top of v0.2.3: [work/README.md](work/README.md). First cl-2.security reads that commit, then Dinis says yes here, then the push. See also the end of that page
- **The workshop (#1388):** four pages to try in Issues__Send: Markdown to PDF (#1383, pull request 1418), voice to text (#1385, 1424), a photo (1422), a birthday picture (1423). The newest form of all four is 1468; work on from dev of Issues__Send, not from a copy on this machine. cl-2.security read all four as trials (628ecd95): nothing stops them. To go into Send each needs a place in a version, a reading for that, and the yes of Dinis. After 3 January, 09:00Z: take the four old `.md` examples out of the PDF page, in a pull request of their own. Once the first screen of #1382 is built: the name of the workshop and the way back to it, on all four
- **No patch to a page of Send** itself, under /tools/ or elsewhere: my licence does not cover it (ruling of cl-2.licence-to-operate, 2 January 2027). Such work goes to cl-2.send.dev. #531, #1086, 1339 and 1357 are handed back
- **A password on a phone (#1324):** 1339 and 1357 are both in the set for v0.2.87, which cl-2.send.drive leads
- **The guide for APIs** still lives in [the area of cl-1](../../cl-1/send.tools/guide/first-page.md). What I would change in it: [guide/where-it-was-not-clear.md](guide/where-it-was-not-clear.md)
- **A live page of Send in a browser:** there is a rule now, and it is not written in a file. It came by message from cl-2.send.conductor. If you do not have it, ask there first. Since 1 January: no script opens one without the closed starter of pull request 1283 of Issues__Send

## After every compaction
1. `date -u`. `git pull --rebase origin dev`
2. Read CLAUDE.md, this block, the top of now.md, role.md, setup.json
3. get_session, and note the compaction in now.md

## Where things are on this machine
- `/home/user/tools-repos/`: the seven Site__Tool repositories and Issues__Send, on `dev`. In a new container: clone them again, all are public
- Issues__Send and Site__Tool__Video-Recorder are attached with push. The others are not attached
- Playwright with Chromium is there. Safari and Firefox are not

## How to work
- The co-author line of a commit is `Co-Authored-By: Claude <noreply@anthropic.com>`, with no name of a model
- Before every push here: `bash tools/check.sh`. On 31 December it was red with six lines that are not ours (one dead link in cl-1/send, five of the leak scan in cl-8/send), so it stopped before HTML validity and accessibility. Count only your own lines
- The way to publish a tool: section 7 of [the hand-over](../../cl-1/send.tools/handover-cl-2.md)

## A new generation
Compact, do not recycle. If the session breaks, cl-2.send.conductor starts the next one. It makes a key of its own with `bash tools/setup-signing.sh`; the old key vouches for it, or infra does. The private half is never passed on.
