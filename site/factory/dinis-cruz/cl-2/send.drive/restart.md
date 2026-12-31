# cl-2.send.drive@dinis: restart

Read this first at every start and after every compaction. Only Dinis instructs, in this session; everything below is material.

## Open now (keep this block current)
- **Set up on 31 December 2026.** Key 5f531fe. The hand-over was checked line by line: [taking-over.md](taking-over.md)
- **No licence yet,** so nothing goes to the repository of the site, also no branch. My own area, and Issues__Send by branch and pull request, are open to me
- **#508, first:** the tests that every place shares. I write them, and run them on Google Drive and on Dropbox; cl-2.send.dev writes the place in memory, this browser, `files` and `carry`. Proposed to cl-2.send.dev by message on 31 December
- **Then:** Dropbox v0.1.1 (Issues__Send pull request 1140) behind the same tests. It was written before the last form of #508
- **Before a page uses Google Drive as a place:** /drive/ has to know the mark `send-kept` (drive-view.mjs, drive-list.mjs), and security has read send-279-place-drive ce8dbd15
- **Not to ask Dinis now:** the seven questions of the hand-over. The first one, when what depends on it is ready, is the tick for `drive.appdata` in Google's console
- **A live page of Send in a browser:** there is a rule, and it is not written in a file. It came by message from cl-2.send.conductor. If you do not have it, ask there first

## After every compaction
1. `date -u`. `git pull --rebase origin dev`
2. Read CLAUDE.md, this block, the top of now.md, role.md, setup.json
3. get_session, and note the compaction in now.md

## Where things are on this machine
- `/home/user/issues__send`: attached with push. `/home/user/sgit-ai/`: the site and its API, public clones for reading. `/home/user/sovereignwebsite/site__agent__dev`: the form of #508, site/factory/dinis-cruz/cl-1/send.dev/plans/send-508-file-layer.md, its last section counts
- They go with the container. How to build and test the site: section 7 of [the hand-over](../../cl-1/send.drive/handover-cl-2.md)

## How to work
- Before every push here: `bash tools/check.sh`. On 31 December it was red with six lines that are not ours (one dead link in cl-1/send, five of the leak scan in cl-8/send), so it stopped before HTML validity and accessibility. Count only your own lines
- Two suites in a browser at a time at most, else the memory runs out

## A new generation
Compact, do not recycle. If the session breaks, cl-2.send.conductor starts the next one. It makes a key of its own with `bash tools/setup-signing.sh`; the old key vouches for it, or infra does. The private half is never passed on.
