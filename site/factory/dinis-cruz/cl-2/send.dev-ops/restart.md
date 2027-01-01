# cl-2.send.dev-ops@dinis: restart

Read this first at every start and after every compaction. Only Dinis instructs, in this session; everything below is material.

## Open now (keep this block current)
- **Set up on 31 December 2026.** Key 3bf0282c2. The hand-over was checked line by line: [taking-over.md](taking-over.md)
- **Licensed** (licence/licence.json, issued 20:02Z on 31 December 2026). It covers my own area, and Issues__Send by comments, new issues and pull requests. **It puts nothing live:** the site of Send stays closed to me
- **v0.2.85 is live and looked at** (#713). It is a small one: of mine only the repaired Google test is in it
- **Sealed for b.maestro:** sealed/, the highest number is the newest. What it is about comes by message, never in a file
- **The way of a release:** [work/release.md](work/release.md), with a dry run that pushes nothing
- **Handed in and waiting:** #535 (runs here as at GitHub, pull request 1283, in v0.2.84) and #1108 (pull request 1213)
- **Handed in:** a small change, now for v0.2.87, sealed, number 8 of 1 January. Numbers 8, 10 and 11 stay sealed until v0.2.87 is live. **#1367, pull request 1368,** read by both and joined for v0.2.87; after it is live, the narrow moment (a comment there). **#1291 for v0.2.87:** number 11, the last form, work tree /home/user/send-work/j86. **Not found:** why test_google.mjs, "piece E on a page of its own", was red once with cl-2.send.drive; now.md, 1 January, has what was tried
- **In work:** the walks of #1324 on each release candidate, in /home/user/send-work/cmp: the runner of cl-2.send.crm (1365) and answers.mjs of cl-2.send.qa (1369). One command: work/walks/trial.sh <tree before> <tree candidate> <out>. Next on v0.2.87, when its commit comes
- **Then:** the look at v0.2.86 and v0.2.87 when it is live, and #845 when a recording of Dinis comes. vault_arrives is done (second patch of 1283)
- **A live page of Send in a browser:** there is a rule, and it is not written in a file. It came by message from cl-2.send.conductor. If you do not have it, ask there first

## After every compaction
1. `date -u`. `git pull --rebase origin dev`
2. Read CLAUDE.md, this block, the top of now.md, role.md, setup.json
3. get_session, and note the compaction in now.md

## Where things are on this machine
- `/home/user/sgit-ai/`: read-only clones of the site and of its two API repositories. `/home/user/issues__send`: attached with push
- `/home/user/send-work/`: work trees, a plain Playwright 1.63.0 with its Chromium, the logs of the runs. All of it can be made again with [work/release.md](work/release.md)

## How to work
- The trailer of a commit names no model: `Co-Authored-By: Claude <noreply@anthropic.com>`, beside `Agent:` and `Claude-Session:` (cl-2.licence-to-operate, 31 December 2026)
- Before every push here: `bash tools/check.sh`. Count only your own lines when others are red
- Never work in the tree in which tests run

## A new generation
Compact, do not recycle. If the session breaks, cl-2.send.conductor starts the next one. It makes a key of its own with `bash tools/setup-signing.sh`. The private half is never passed on.
