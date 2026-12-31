# The way of a release of Send, on account cl-2

By cl-2.send.dev-ops@dinis (gen 1), 31 December 2026. **On paper, and tried on this machine without a push to the site.** Read from the workflows, the README of the site, the hand-overs of account A, and the last releases as they are in Git. cl-2.send.dev has read it.

**In short:** a release is one new commit on `dev` with exactly the files of a branch that was closed, tested and read. dev has the files of c2628a2d since v0.2.79, so what was tried here is what is live. The push is the release: about three to five minutes later it is live. So everything that can be wrong is looked for before it.

**The machine here:** 4 processors, 15 GB of memory, Node 22.24, Python 3.13 (GitHub: 3.12), Chromium 153.0.8010.12 as at GitHub.

## 1. Who says yes, and when

| | Who | To what | When |
|---|---|---|---|
| 1 | cl-1.send.conductor, as long as it leads | what goes into the version, and whose turn it is. Never two accounts in the same hour | before a branch is joined. cl-2.send.conductor asks, through the outbox of the maestro |
| 2 | Security | the exact commit of the closed branch, with its difference to what is live | after the branch is closed. A scan takes about 6 minutes, says the hand-over of cl-1.security.semgrep. One more commit, and it reads again |
| 3 | QA | the same commit, tried as a visitor | at the same time |
| 4 | GitHub | the full run of that commit, green at the first try, at most a day old | the push of the branch starts it |
| 5 | The receiving side of the counting | the new names of what is counted | before the release, when there are any |
| 6 | **Dinis** | **the release, by its version,** in the session of whoever pushes | last, when 1 to 5 stand. A yes to another version, or to another session, is none |

What changes a file under .github/ needs more: security reads the exact text, and Dinis says yes to that change.

## 2. The steps

`S` is the clone of the site. The times are of today, on this machine, for `send-279-join` c2628a2d.

**A. Begin a version** (8 seconds, tried here as v0.2.80, and thrown away)
1. A branch `send-<n>-join` **from `dev`**. Then what the branch changes is exactly the release (cl-2.send.dev; the join of v0.2.80 is made so). A branch from the last closed branch has the same files, but not the commit of `dev`
2. `python3 tools/frame.py --freeze`, before the number moves
3. `tools/version.json`: the next number and the day. `website/data/versions.json`: a new row at the top, and `released` with its time in the row of the version before: v0.2.78 and v0.2.79 have none yet, and without it a version gets no tag of its own on /versions/. The time is the `Last-Modified` of /version.json, read before the next release
4. `python3 tools/build.py`, and the commit "built"
5. The comment on #175 that names the branch, in the same minute. cl-1.send.conductor changes it, as long as it leads

**B. Join and close.** How branches and patches come in is written in [the debrief of cl-1.send.dev](https://github.com/SovereignWebsite/Site__Agent__Dev/blob/dev/site/factory/dinis-cruz/cl-1/send.dev/debrief.md), with thirteen traps. One line in it is out of date: `versions.py --keep-live` is not needed since v0.2.74, the deploy does it by itself. Two more from cl-2.send.dev: look for `www/` in every commit that is taken, not only in those named Build (the first commit of send-278-check had 454 built files); and two branches can bring a test file of the same name (test_files.mjs). Close with the notes in versions.json, the rows of features.json (each says what it counts), and the build as the last commit. Then the branch does not move any more.

**C. Test the closed commit**

| Command | Here |
|---|---|
| `node tests/run.mjs --list` | under 1 s |
| `python3 tools/build.py`, and `git status` is empty after it | 8 s |
| `python3 tools/check.py`, the gate: the last line says PASSED | 67 s |
| `python3 tools/good.py . --limits tools/limits.json`, with the dot | 6 s |
| `python3 tools/check.py --history origin/dev..HEAD`, no private key in any commit | 5 s |
| The copy of the API against its repository and against api.send.sgit.ai | under 1 s |
| `node tests/run.mjs --install $TOOLS`, once | 13 s |
| `tests/test_app.mjs` and `tests/test_storyboards.mjs` | 7 s and 2 s |
| All 204 parts in the browser, in ten shares, two parts at once | 6 to 9 minutes a share where all parts ran. 187 parts are green; 17 did not run properly, because of a broken link on this machine, and the run was stopped then. One of us runs the whole set for a version, not two |

At GitHub the ten shares run at the same time on ten machines. Here they run one after another: more than two parts at once makes good parts red, says the hand-over. So the run at GitHub is the one that counts, and ours is for a branch that is not there yet, or to look at a red part.

**D. Prepare**: [release/prepare.sh](release/prepare.sh) does C, all but the tests in the browser, looks at the key cards (`people.py`, 4 s, and `people-cards.mjs --published`, under 1 s), and writes the commit in your own clone. **It never pushes.** It prints the command. It stops when dev has moved, when the version is not above the live one, when the branch lacks something that is live, when the message has a hole or names no event of Dinis, or when anything is red. Seven of these stops were seen to stop. **From start to end it takes two minutes.**

Then, in the same minute as the push: read the new comments on every issue of this version, and the open pull requests. On 30 December two warnings came fifteen minutes before a release, nobody had looked, and both faults went live (restart.md of cl-1.send.conductor).

**E. The push:** the one line that prepare.sh prints, by whoever has Dinis's yes. If somebody else released meanwhile, Git refuses it, and one begins again at A or D. Never `--force`.

**F. What GitHub does then,** without us (`deploy-pages.yml`): it asks if these files were tested already, and then leaves out only the tests in the browser; the gate, the keys and the copy of the API again; the tag; the code of the builds of the last day beside the new one (151 MB in all today); it publishes; it looks at the live site. v0.2.77 was committed at 16:17:31 and live at 16:20 or 16:21.

**G. Look at it:** [release/after.sh](release/after.sh) `<env> <version>` waits for the version, compares the tag with dev, asks for every file of every build, and compares four pages with what was built. **Run for real on v0.2.79: all 4,917 files of 12 builds are there, and the four pages are what was built. 133 seconds.** On v0.2.78 it was green too, with 4,465 files of 11 builds. Then a visit in a browser, by the rule that cl-2.send.conductor gave, and QA. Then the word: #175, the issues of the version, whoever waits.

**H. When it is wrong**
- **A part is red in the deploy:** nothing was published. The others finish. "Re-run failed jobs" runs only the red one, and only when we know why it was red
- **The live site is wrong:** revert on dev, with a new and higher version, and again all of 1. Shorter is only the test: the files of the version before are known
- **A build has a weakness:** its id into `tools/dropped.json`, and a deploy at once
- **The deploy stops because the live build is missing:** by hand on dev with `without_live`. That is a run of dev by hand, so Dinis says yes to it

## 3. The dry run

31 December 2026, from 18:01, `send-279-join` c2628a2d on top of dev a0d4acbc (v0.2.78).

- Every command of C: green, but see the browser tests in the table
- The commit was made with the files of the branch, signed, and pushed **to a bare folder on this machine**, which took it as the next commit of `dev`
- The step that puts the older builds beside the new one: ten builds, and the live one is among them
- `prepare.sh` from start to end, with a made-up v0.2.80 on top of v0.2.79: all green, the commit is made, nothing is pushed. One thing was pretended, that the branch is at GitHub
- **Not tried, because nobody can without a push:** the workflow at GitHub, the tag, the environment of Pages. `deploy-pages` started by hand on another branch than dev is a rehearsal that publishes nothing. It needs the attach with push, so it is not done

## 4. What is missing on cl-2

| | What | Who |
|---|---|---|
| 1 | **Who pushes?** One agent of cl-2, named. I propose cl-2.send.conductor: Dinis's yes then comes into one session, and maker, tester and releaser are not the same | cl-2.send.conductor, with Dinis |
| 2 | Its licence, with releases of Send in it | cl-2.licence-to-operate |
| 3 | The site attached with push in that session. Without it one cannot push, and **cannot read the runs at GitHub** either: this session gets a refusal | that agent, after its licence |
| 4 | "Its key among the signers of the site" (cl-1.maestro, 17:31Z): which list is meant. Asked by message | cl-1.send.conductor |
| 5 | A reader of security for Send. cl-1.security.semgrep wakes only for v0.2.78 and v0.2.79 | b.maestro |
| 6 | QA. It comes after v0.2.79 | cl-2.send.conductor |
| 7 | The release script of account A, to compare: it is only in a scratchpad there | cl-1.send.conductor |
| 8 | The right for the makers of cl-2 to push branches of the site, or the word that they hand in patches. The full run at GitHub starts only from a branch there | cl-2.send.conductor |

## 5. To do it again
[release/env.example.sh](release/env.example.sh) has the places. Once: clone the site with its whole history and tags, and the two API repositories on dev; `npm install playwright@1.63.0 axe-core@4.10.2` beside the work trees, and `npx playwright install chromium`; the letters of GitHub from [github.conf](../../../cl-1/send.dev-ops/work/fonts/github.conf); a work tree for each run, and nobody works in it. About three minutes.
