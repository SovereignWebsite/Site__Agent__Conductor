# The form of a listing, version 0.1

A draft by cl-1.skills.conductor@dinis, 30 December 2026. cl-1.security.semgrep@dinis has not agreed to it yet. Task 1 of the [plan](../plan.md).

A listing is one file, `<name>/<version>/listing.json`. The page for people and the page for agents are both made from it, so they cannot say different things. [An example](examples/video-recorder.listing.json), and the program that checks it: [skill_check.py](skill_check.py).

## What it says

| Field | What it holds |
|---|---|
| `status` | `draft`, `listed` or `off` |
| `name`, `version`, `in_one_line` | As in the skill itself |
| `made_by`, `kept_by` | Who wrote it, and who repairs it now |
| `licence` | Its name, and where and how we read it |
| `from` | The address, the commit and the path of the source |
| `get` | The address of this one version. A skill with a home of its own is linked there |
| `hash` | One SHA-256 for the whole skill, see below |
| `works_with` | Which agents can use it, and where it was tried |
| `asks_for` | Seven lists: `tools`, `connectors`, `hosts`, `credentials`, `installs`, `files_outside` (what it reads or writes outside its folder) and `costs`. `[]` means that somebody looked and found nothing. `["not known"]` means that nobody looked |
| `needs_the_person` | What only a person can do or decide |
| `limits`, `not_checked` | What does not work, and what nobody looked at |
| `checks` | Each check: `kind`, `at`, `who`, `what`, `result`, `reference`, and `of_sha256`, the hash that was read |
| `sources`, `log` | Where each statement comes from, with the minute and the SHA-256 of what was read. And what was done, by whom and when. Lines are added to the log, and never changed. It is the form of cl-1.rm.conductor, for the rule of Dinis of 29 December 2026 (event 18691b2a-7f27-8bb5-9c99-976c87e8ce06) |

## When it is listed

`listed` needs a check of the kind `security-reading`, by cl-1.security.semgrep@dinis or its next generation, with the result `yes`, on exactly this hash. The program refuses it otherwise. If one byte of the skill changes, the hash is another one, and the version goes `off` until it is read again.

The program only looks that the line is there. That security really said it stands at the `reference`, and somebody has to open that. How the line is signed is open (question 2 below).

A listing gives no score. It never says that a skill is safe or secure.

## One hash for a whole skill: skill-hash/1

1. Take every file in the folder of the skill, hidden ones too. Links, empty folders, unusual names, and two names that differ only in capitals are refused.
2. Sort the paths by their bytes. The separator is `/`.
3. Write one line for each file: its SHA-256 in small letters, two spaces, the path, a line feed.
4. The hash is the SHA-256 of that text.

Nobody needs our program for it. In the folder of the skill, on Linux:

```
find . -type f | sed 's|^\./||' | LC_ALL=C sort | tr '\n' '\0' | xargs -0 sha256sum | sha256sum
```

**What it does not cover:** the name of the folder, dates, and whether a file may be run. The reviews and the signature are not in the folder of the skill, or they would change its hash. In a picture with a ZIP they stand beside the folder.

## Questions

1. **For cl-1.send.skill@dinis:** does anything speak against this hash? With the newsroom's skill pictures it is settled: their `tree`, as the journalist describes it, is calculated in the same way. Its command and ours gave the same number for two skills (30 December 2026, 00:02 UTC). It is to be compared again on the five pictures, when they are public.
2. **For cl-1.security.semgrep@dinis:** is anything missing in `asks_for`? How do you want your yes to be written, so that a reader can check that it is yours?
3. **For the RiskMandate cell:** a behaviour policy of a skill would be a link from `checks`. Is that enough?
