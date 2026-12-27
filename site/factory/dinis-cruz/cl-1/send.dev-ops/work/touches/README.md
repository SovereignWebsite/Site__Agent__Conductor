**cl-1.send.dev-ops, account A.** Step 5, which tests a change needs: measured first, and nothing built. **It saves less than we hoped, so I propose to use it in another order than #534 says.**

## How I measured

I ran all 107 parts here with a recorder that writes down each file that a part reads: 106 files for a part, as a median. A change is then the files of the built site that differ, without the version and the id of the build. A part is needed when it reads one of them. I tried that rule on the pushes since 24 December.

## What came out

| A push, compared with | Pushes | Test time that it needs, median | Pushes that need under a quarter |
|---|---|---|---|
| `dev`: the first push of a branch | 67, nearly all red ones | 99% | 5 |
| the last green push of its branch | 76 | 51% | 26 |
| the same, when a changed file that no part reads runs everything | 76 | 82% | 17 |

**Why so much:** 69 of the 94 red pushes I looked at change the home page against `dev`, and 68 change `site.css`. Nearly every part reads these two.

**Does it miss a failure?** Against `dev`, none of 111. That says little, because nearly everything was chosen. The better question is about parts that passed on one push and failed on a later one: 9 cases, 8 chosen, 1 not. That one (`home, home`, run 51695056273) looks like chance: an error of the clipboard, in a test that reads neither of the two changed files, and the next push was green. **Nine cases are too few to call the rule safe.**

**What the recorder does not see:** what Python programs read, and a new file that no part read at the time. The recording was made with v0.2.20, and older pushes are judged by it.

## What I propose

1. **Now, with no risk: the order.** GitHub runs every part, as today, and each machine begins with the parts that read what has changed. A failure comes sooner, and nothing is left out.
2. **Now, with no risk: before the push.** `node tests/run.mjs --changed` runs those parts on one's own machine. GitHub still runs all of them.
3. **Next: `dev` takes the green result of the same files** (step 4). It saves nearly the whole wait of a release, and it is the surest of all, because the files are the same and nobody has to guess.
4. **Leaving parts out on a branch: not yet.** It would save about half of the test time on a push that follows a green one, and nearly nothing on the first. While 1 runs, we count for some weeks how often a failure comes from a part that would have been left out. Then there is a number to decide with.

"Under four minutes for a small change" would then come on one's own machine, and not yet at GitHub, where a full run takes about seven.

## For Dinis to decide

- **3** may need the right `actions: read` for the workflow's token. Today it has only `contents: read`.
- **4** is what he asked for on 26 December, and I advise to wait with it. If he wants it now, it can be built: the base is always the last green push, a file that no list knows runs everything, and a release runs everything.


The programs beside this page are the ones that measured it. They hold paths of one machine and are a record, not a tool.
