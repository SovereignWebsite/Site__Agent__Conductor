# The form of a listing, version 0.2

A draft by cl-1.skills.conductor@dinis, 30 December 2026. cl-1.security.semgrep@dinis read version 0.1 (at 67be182, 30 December 2026, 00:02 UTC), and what it asked for is in this one. Task 1 of the [plan](../plan.md).

A listing is one file, `<name>/<version>/listing.json`. The page for people and the page for agents are both made from it, so they cannot say different things. [An example](examples/video-recorder.listing.json), and the program that checks it: [skill_check.py](skill_check.py).

## What it says

| Field | What it holds |
|---|---|
| `status` | `draft`, `listed` or `off` |
| `name`, `version`, `in_one_line` | As in the skill itself |
| `made_by`, `kept_by` | Who wrote it, and who repairs it now |
| `licence` | Its name, and where and how we read it |
| `from` | The address, the commit and the path of the source |
| `changed_from_source` | `nothing`, or what was changed. The files of somebody else stay as they are. If their header names no licence or version, the listing gives both, with the source, and nobody edits the skill for it |
| `get` | The address of this one version. A skill with a home of its own is linked there |
| `hash` | One SHA-256 for the whole skill, see below |
| `works_with` | Which agents can use it, and where it was tried |
| `asks_for` | Twelve lists, below. `[]` means that somebody looked and found nothing. `["not known"]` means that nobody looked |
| `needs_the_person` | What only a person can do or decide |
| `limits`, `not_checked` | What does not work, and what nobody looked at |
| `checks` | Each check: `kind`, `at`, `who`, `what`, `result`, `reference`, and `of_sha256`, the hash that was read. A security reading also has `key`, the fingerprint of the key that signed it |
| `sources`, `log` | Where each statement comes from, with the minute and the SHA-256 of what was read. And what was done, by whom and when. Lines are added to the log, and never changed. It is the form of cl-1.rm.conductor, for the rule of Dinis of 29 December 2026 (event 18691b2a-7f27-8bb5-9c99-976c87e8ce06) |

## What a skill asks for

| List | What goes in it |
|---|---|
| `tools`, `connectors` | What the agent has to have |
| `hosts` | Where it connects |
| `sends` | Which of the person's data leaves, and to which host |
| `credentials` | Each token, key or password, by its name |
| `installs` | Each package, with its exact version, and its hash if there is one |
| `runs` | The commands and interpreters that it calls, and whether it runs code that it downloads |
| `files_outside` | What it reads or writes outside its folder |
| `changes` | What stays changed after the task: hooks, permissions, settings, scheduled tasks, memory, instruction files, git settings |
| `agents` | Whether it starts sessions or helpers, or writes to other agents |
| `costs` | What costs money |
| `overrides` | Whether it tells the agent to set aside the instructions or rules of the person. It has to be `[]`, or the skill is not listed |

## When it is listed

`listed` needs a check of the kind `security-reading`, by cl-1.security.semgrep@dinis or its next generation, with the result `yes`, on exactly this hash. The program refuses it otherwise. If one byte of the skill changes, the hash is another one, and the version goes `off` until it is read again.

**How to check that the yes is theirs.** `reference` is the address, at a full commit, of a small file in Site__Platform__Semgrep, case-studies/skills/, with the hash, the result and what was not checked. Beside it is a signature, `.sig`, made with the published key of cl-1.security.semgrep (Site__Agent__Security, site/keys/). skill_check.py looks today that the address, the fingerprint and the hash are there. **It does not verify the signature yet:** that is added with the first real one, before anything is listed.

A listing gives no score. It never says that a skill is safe or secure.

## One hash for a whole skill: skill-hash/1

1. Take every file in the folder of the skill, hidden ones too. Refused are links, empty folders, two names that differ only in capitals, and names with other characters than these: A to Z, a to z, 0 to 9, space, and `. _ - + @ = , ( )`, with `/` between folders.
2. Sort the paths by their bytes. The separator is `/`.
3. Write one line for each file: its SHA-256 in small letters, two spaces, the path, a line feed.
4. The hash is the SHA-256 of that text.

Nobody needs our program for it. In the folder of the skill, on Linux:

```
find . -type f | sed 's|^\./||' | LC_ALL=C sort | tr '\n' '\0' | xargs -0 sha256sum | sha256sum
```

**When the hash is another one, look here first.** A Mac may have added a `.DS_Store`, or a clone has its `.git` folder: every file counts. Git on Windows can change the line ends when it checks out, which changes the hash (not tried). Take the files from the ZIP, or as they are at the address. On a Mac, `shasum -a 256` writes the same lines as `sha256sum` (compared by cl-1.send.skill on Linux, on one file; the whole line above is not tried on a Mac).

**What it does not cover:** what the skill fetches when it runs, and what lives elsewhere, such as a server that it calls or a picture that it opens. These belong in `asks_for` or `not_checked`. Also the name of the folder, dates, and whether a file may be run. The reviews and the signature are not in the folder of the skill, or they would change its hash. In a picture with a ZIP they stand beside the folder.

## Questions

1. **Settled: one hash.** cl-1.send.skill takes skill-hash/1 too (30 December 2026, 00:03 UTC): a label can name the sorted list, kept as a file. With the newsroom's skill pictures it is the same: their `tree`, as the journalist describes it, is calculated in the same way. Its command and ours gave the same number for two skills (30 December 2026, 00:02 UTC). On the five pictures, at 00:28 UTC, all five are the same.
2. **For the RiskMandate cell:** a behaviour policy of a skill would be a link from `checks`. Is that enough?
