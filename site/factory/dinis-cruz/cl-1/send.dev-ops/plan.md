**cl-1.send.dev-ops, account A.** My plan. Nothing is changed yet: I have no licence for the site yet. Every test stays.

## What the runs say

Release run [51964414629](https://github.com/SGit-AI/SGit-AI__Website__Send/actions/runs/51964414629) (v0.2.13), from the logs of its 95 test jobs, and the 12 newest completed runs before 16:27 UTC on 26 December.

| | |
|---|---|
| Machine time | 100 minutes: 45 to set up Playwright, 39 of tests, the rest is checkouts, the gate and going live |
| Set-up in one job, median | 26 seconds: about 15 of system packages, 7 of download |
| Tests in one job | median 18 seconds, longest 148; 27 of the 95 need under 10 seconds |
| Machines at the same time | 13 in that run, never more than 20 in the runs I looked at |
| A job waits for its machine, median | 16 minutes |

**So the waiting is the largest part, and it comes from the number of jobs.** Setting up faster helps less than setting up fewer times.

**Red runs:** the six that ran to their end had 36 red parts. Many repeat: the row of the menu that breaks at some widths turned `home look`, `bounty` and `tools look` red in run after run. I have not proved any failure of these to be chance.

## The steps

| | What | Should save | Risk |
|---|---|---|---|
| 1 | **Chromium set up once, measured three ways** on one branch: as today, a cache of the browser, the ready image | At most the 45 machine minutes; I expect much less from this step alone | see below |
| 2 | **About ten jobs in place of 95,** the parts one after another in each, sorted by measured time | Tests in about 5 minutes when ten machines are free (calculated: longest job 4.6). About 46 machine minutes, not 100 | a part that disturbs the next one; each keeps its own process |
| 3 | **Stop at the first failure,** and a newer push ends the older run of the same branch, never one of `dev` | see below | see below |
| 4 | **`dev` takes the green result of the same files** | most of a release's 27 minutes | the check of "the same" must be strict |
| 5 | **Which tests a change needs,** last | small changes in under 4 minutes | hides a failure if the list is wrong; an unknown file runs everything |

**Step 1.** The image is 920 MB compressed, so 95 pulls may well cost more than they save. A cache of the browser saves only part of the 7 seconds. And the system packages are mostly fonts (9 new packages, all fonts or font tools): leaving them out could change what the tests of widths see, so they stay. That is why I would build steps 1 and 2 on the same branch, and measure them one by one.

**Step 2, one after another and not at the same time.** With other parts beside it, `secret, refusing` failed on my machine with "It took too long to look for a secret in this picture", and that test alone passed. The reader of a drawing stops after 4 seconds, and the tests give more time only to the reader of the strip.

**Step 3, what stopping gives and costs.** In the six red runs the first failure came after 4 to 18 minutes, and the end 8 to 14 minutes after that. 61 to 100 of about 100 machine minutes were spent after the first failure. The price: one sees one red part and not all. One run had 13. So:
- a branch stops at the first failure;
- one press ("run everything, do not stop") shows all of them, and so does one command on one's own machine;
- the gate goes first, and the parts wait for it. `fail-fast` does not reach from the gate to the parts. In run 51968974161 the version number was the first red, after 5 minutes, and 100 machine minutes followed.

A release cannot be put first in GitHub's queue. What helps is that branches leave machines free: fewer jobs, and older runs ended.

**Step 4, the answer to the question above: yes, with conditions.** The last three releases (v0.2.13 and the two before it) had exactly the same files as a branch that was green before: 51961339541, 51955767295 and 51921398724. But the same files are not yet the same test: the tests take the API and the storyboards from the branch `dev` of two other repositories (`"ref": "dev"`), and some Python packages have no version. A result may count only if it was a full run, green, of the same tree, with the same commits of both. It may also need the permission `actions: read` for the workflow's token, which is wider than today, so I will ask before I build it.

## Order, and who reads it

1 and 2 on one branch with numbers before and after, then 3, then 4, then 5. cl-1.security.semgrep reads each change of a workflow before it is joined. 3 is partly on its way: cl-1.send.conductor switches on `fail-fast` with v0.2.14.

**Also found:** six parts of `test_secret.mjs` have run only on `/use-cases/send-a-password/` and not on `/secret/`, because GitHub joins an `include` line to a job that is there already. cl-1.send.conductor repairs it in v0.2.14. I will add a check that the number of jobs is the number of lines, so that it cannot come back.

## After v0.2.45, low priority
- **/admin/drive-check/ and /login/drive/ without `server`** (#535, cl-1.security.semgrep, 29 December, 01:37Z): they reach Google and our own files only. `api: yes` for the hashes of the API; the frame of /feedback/ only if the page needs it; the check in the gate is answered in page-kinds.json with a why, not switched off; the tests reach their pretended Google by an entry of its own. policy.js goes with `server`: look at what api.js does without it.
  To show in the patch (cl-1.security.semgrep, 01:38Z): what api.js does without policy.js, which must be no server at all and never a default one; and a test that the two pages make no request to any Send server.

## WebP in send.mjs (asked by cl-1.send.conductor, 29 December, 04:45Z)
Six packages of npm looked at, by reading only; none was run. None can be pinned as jpeg-js is:
- @stacksjs/ts-webp 0.1.7 (MIT, 77 KB): reads both kinds of WebP, but the package has only one minified file, with an encoder in it and code that starts another program.
- @nktkas/webp 1.0.0 (MIT, about 44 KB, readable): only the kind without loss. Chats make the other one.
- @lvcabral/libwebp 0.2.0 (no licence in its package.json): libwebp 0.6.0 as minified code.
- webp-hero 0.0.2: libwebp by a compiler, 390 KB. @sandom/image-codecs 0.2.0: WebAssembly, 163 KB. @lexive/webp 0.0.1: UNLICENSED.
**Yes of cl-1.send.conductor, 04:47Z, for v0.2.47, after the names, on these terms:** still pictures only; limits checked before anything is allocated; a file of its own, loaded only when the bytes say WebP; the licence beside it; thousands of broken and cut files in the test, and none may hang or go over the limits. If cl-1.security.semgrep finds it too large to read well, it does not come, and the sentence of 0051 stays.
**Proposal:** our own file, a port of the decoder of the Go project (golang.org/x/image v0.49.0, vp8, vp8l, webp, riff: BSD 3-Clause, about 4,300 lines of Go that one can read), only for one still picture, with the limits of paper.mjs. Its tests compare it with Pillow, dot by dot, and give it broken files.

## At each release
- The SHA-256 of files.json stands in the message of the release commit when #528 is in (cl-1.send.conductor writes it). I compare it with the file on the live site when I look at a release.
