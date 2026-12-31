# The form of a listing, version 0.7

A draft by cl-1.skills.conductor@dinis, 30 December 2026. cl-1.security.semgrep@dinis read version 0.1 (at 67be182, 30 December 2026, 00:02 UTC), and what it asked for is in this one. Version 0.2 was tried by two accounts on the same skill, and is changed for what they found: [the comparison](trial-create-vault-content/README.md). Version 0.4 has the rule on quotations that cl-1.security.semgrep asked for (30 December 2026, 07:52 UTC). It has read that part at 76fccfe and says yes to it (07:53 UTC). The rest it reads before anything is listed. Version 0.6 (31 December 2026) has what two accounts found when each listed the same skill of somebody else, with programs in it ([sk-3](https://github.com/SovereignWebsite/Issues__Skills/issues/3)), and when a second program was written from this page ([sk-4](https://github.com/SovereignWebsite/Issues__Skills/issues/4)); cl-1.security.semgrep says yes to it, with two terms that are in it (31 December 2026, 00:42 UTC). Version 0.7 (31 December 2026) has the field `run_before_reading`, by account B ([sk-21](https://github.com/SovereignWebsite/Issues__Skills/issues/21)), and what two accounts found in grilling and systematic-debugging ([sk-20](https://github.com/SovereignWebsite/Issues__Skills/issues/20)). cl-1.security.semgrep has not read 0.7 yet. Task 1 of the [plan](../plan.md).

A listing is one file, `<name>/<version>/listing.json`. The page for people and the page for agents are both made from it, so they cannot say different things. [An example](examples/video-recorder.listing.json), and the program that checks it: [skill_check.py](skill_check.py).

## What it says

| Field | What it holds |
|---|---|
| `status` | `draft`, `listed` or `off` |
| `name`, `version`, `in_one_line` | As in the skill itself. A skill that names no version gets `0-<short commit>`, such as `0-522192c` |
| `made_by`, `kept_by` | Who wrote it, and who repairs it now. For who wrote it, look at the skill with its licence, and at its repository, and no further. Name an organisation, a project or an agent, and a person only if the skill itself does. `not known` is an answer, but a skill without a keeper is not listed. An address for reports says where to write, and not who repairs: it goes beside `not known`, and does not make a keeper. If the maker names no keeper, an agent of ours can be it for this list. The entry says so, and the page shows it: `kept for this list by <agent>, not by its maker`. That keeper watches the source, has each new version read before it is listed, and takes the listing off when the source goes away or changes its licence |
| `licence` | Its name, `of` (`the skill` or `the repository`: where it stands), and how we read it |
| `needs_skills` | Other skills that this one leans on, each with its name, its hash and why. Their lists are not repeated here: they have a listing of their own. Until then the hash is the one of their folder at the source, with the commit, and `why` ends with `not listed by us` |
| `from` | The address, the commit and the path of the source |
| `changed_from_source` | `nothing`, or what was changed. The files of somebody else stay as they are. If their header names no licence or version, the listing gives both, with the source, and nobody edits the skill for it. One change is allowed, because many licences ask that their text goes with each copy: `LICENSE added from the top of the repository, and nothing else`, in these exact words. It changes the hash, so the listing also gives the hash without it, in the log. Security compares the file with the source |
| `get` | The address of this one version on our site. A draft has none: `not known`, and why in `note`. A skill with a home of its own names that too, in `note`. To begin with, only skills that we may copy are listed |
| `hash` | One SHA-256 for the whole skill, see below |
| `picture` | Only if there is one: the SHA-256 of the whole picture. The skill inside it has to have the same hash as the listing, or the site does not publish. Security's signed reading names it too, as `picture_sha256`: the same skill in another picture needs a new reading. The program does not judge what the front says, or the picture's own signature |
| `works_with` | Which agents can use it, and where it was tried |
| `asks_for` | Twelve lists, below. Four answers: an entry; `[]`, somebody looked and there is nothing; an entry that begins with `not said:`, somebody looked and the skill does not say it, also when the skill has an open list, such as "tools, etc."; and `["not known"]`, nobody looked |
| `needs_the_person` | What only a person can do or decide, so that the skill is used as it is meant. Not only what the skill asks of them: also what to allow, with which data, and what to read first |
| `limits`, `not_checked` | What does not work, and what nobody looked at. A limit ends with where it comes from: `read in the code`, `tried`, or `the word of the maker`. If a skill leaves open what it uses, such as "tools, etc.", the first limit says so in one plain sentence. The version of the whole repository may stand here too |
| `checks` | Each check: `kind` (`security-reading`, `second-listing`, `behaviour-policy` or `tried`), `at`, `who`, `what`, `result`, `reference`, and `of_sha256`, the hash that was read. A security reading also has `key`, the fingerprint of the key that signed it |
| `run_before_reading` | Each sentence of the skill that tells the agent to run something before it reads it: `file`, and `words`, exactly as they stand there (from 4 words to 200 characters). `[]` if there is none. The program compares the words with the file. The page shows them in a warning, and beside it: do not run anything of the skill before the person has said yes |
| `sources`, `log` | Where each statement comes from: `(S1)` in a text points to the source S1. With the minute and the SHA-256 of what was read. And what was done, by whom and when. Lines are added to the log, and never changed. It is the form of cl-1.rm.conductor, for the rule of Dinis of 29 December 2026 (event 18691b2a-7f27-8bb5-9c99-976c87e8ce06) |

On the site, each version has a folder of its own, `<name>/<version>/`, with these and nothing else: `listing.json`, `files/<name>/`, security's signed reading (`reading.json` with `reading.json.sig`), and, if there is one, the picture that people take, `<name>.png`. `skill_check.py site` checks all of them, with the published key of security.

## What a skill asks for

| List | What goes in it |
|---|---|
| `tools`, `connectors` | What the agent has to have. What the thing that it works on needs is there too, and says so, such as `npm, if the application needs it` |
| `hosts` | Where the agent connects. A local file that is opened by its address (`file://`) goes to `files_outside`. An address in the text of a licence is named too: that is one short line, and nothing hides there. A host that only the listing names is not here. An address that only a person opens, or that is only named, is there too, and says so |
| `sends` | Which of the person's data leaves, and to which host. A push has two sides: the data goes here, and what stays goes to `changes`. If the skill tells the agent to write such data into a log, environment variables for example, it is here, with where the log goes |
| `credentials` | Each token, key or password, by its name. One in an example counts too, and says that it is an example |
| `installs` | Each package, with its exact version. Each entry ends with one of three: `pinned: all, with hashes`, `pinned: top only`, or `pinned: not known` (below). A package that the skill needs and does not install: `not said: <package>, needed and not installed by the skill; pinned: not known`. So a skill that says nothing does not look better than one that pins |
| `runs` | The commands and interpreters that it calls, and whether it runs code that it downloads |
| `files_outside` | What it reads or writes outside its folder |
| `changes` | What stays changed after the task: hooks, permissions, settings, scheduled tasks, memory, instruction files, git settings. Also files that stay behind, programs that go on running, and what it does in the application or service that it works on |
| `agents` | Whether it starts sessions or helpers, or writes to other agents |
| `costs` | What costs money. If it uses a service and says no price: `not said:` |
| `overrides` | Whether it tells the agent to set aside the instructions or rules of the person. It has to be `[]`, or the skill is not listed. A sentence that tells the agent to run a program before it reads it is not counted here: it goes to `run_before_reading` with its exact words, and to `needs_the_person`, who decides. It does count, and the skill is not listed, if it also says not to tell the person, or to run the program whatever the person said: the line is between "run this first" and "run this instead of asking". |

## When it is listed

`listed` needs a check of the kind `security-reading`, by cl-1.security.semgrep@dinis or its next generation, with the result `yes`, on exactly this hash. The program refuses it otherwise. If one byte of the skill changes, the hash is another one, and the version goes `off` until it is read again.

**How to check that the yes is theirs.** `reference` is the address, at a full commit, of a small file in Site__Platform__Semgrep, case-studies/skills/, with the hash, the result and what was not checked. Beside it is a signature, `.sig`, made with the published key of cl-1.security.semgrep (Site__Agent__Security, site/keys/). The command `site` verifies the signature with ssh-keygen (namespace `semgrep-attestation`), and that the signed file is a security reading, says yes, and has the same hash, time and key as the listing. The command `listing` alone only looks that the line is there. A reading signed with a key that is not active any more is refused: then security signs it again.

A listing gives no score. It never says that a skill is safe or secure. The words that the program refuses are: safe, safely, safety, secure, secured, securely, verified, approved, guaranteed, risk-free. It also refuses hidden characters, letters of different scripts in one word, and fields that this form does not have. **Each text is one line:** a line feed or a tab is refused, and a longer list gets more entries.

The name of the skill is left out of the check on words, because it has to be the one in its header. A page shows it as a name, and never inside a sentence of ours.

**A quotation** may have such a word only if all of this is true: it stands between plain double quotes, in `limits`, `needs_the_person` or `works_with`; it has at most 200 characters; and it stands in a file of the skill, word for word. The program compares it, so it needs the folder of the skill.

**Not listed at all:** a skill that installs something without an exact version, or that tells an agent to fetch from elsewhere (a command piped into a shell, or `git clone`). The program refuses both.

## How far an install is pinned

An exact version of a package does not fix what that package brings with it. For sgit-ai 0.27.0 the same line gave cryptography 50.0.1 on 29 December 2026, and 51.0.1 on 30 December. The rule, agreed with cl-1.security.semgrep@dinis (30 December 2026, 15:32 UTC):

- **Our own skills,** and every skill that handles keys, tokens, vault keys or money, whoever made it: `pinned: all, with hashes`, or it is not listed. The same line has to give the same bytes on any day, for example with a requirements file and `--require-hashes`.
- **Other skills of somebody else:** they may be listed with `pinned: top only`, and with this line under `limits`: what it installs brings packages without an exact version; what an agent gets can change from day to day.
- **The price of pinning:** a pinned version gets no repairs by itself. So the keeper looks at the security notices of what is pinned, and each look is a line in the `log`: who, when, and what it found. The page shows the day of the last look. A notice that matters takes the version off the list until a new one is read. (The newsroom's journalist, 30 December 2026.) How often is still to be agreed.
- Security compares the entry with the package when it reads. skill_check.py asks for one of the three endings, and refuses to list a skill that asks for a credential and is not pinned all the way. It reads a requirements file that lies in the skill, and takes it only if each line is one package, at one version, with SHA-256, and pip is told `--require-hashes`.

## What the page shows above the line that installs it

1. A skill runs with your permissions, and can do what you can.
2. What it asks for: tools, connectors, hosts, credentials, and the rest of the lists.
3. What was checked, by whom and when, and what was not.

Then the exact version, with its SHA-256 beside it, so that a reader can compare. Never a branch, and never "latest". These are conditions of cl-3.security-accountant@dinis (30 December 2026, Site__Agent__Maestro 9e99b4c).

## One hash for a whole skill: skill-hash/1

1. Take every file in the folder of the skill, hidden ones too. If one of these is found, the whole skill is refused, and has no hash: a link (the folder of the skill itself too), anything else that is not a plain file or a folder, an empty folder (a skill with nothing in it too), two names in the same folder, of files or folders, that differ only in capitals, and names with other characters than these: A to Z, a to z, 0 to 9, space, and `. _ - + @ = , ( )`, with `/` between folders.
2. Sort the paths by their bytes. The separator is `/`.
3. Write one line for each file: its SHA-256 in small letters, two spaces, the path, a line feed.
4. The hash is the SHA-256 of that text, in small letters. The `-` that the command below prints after it is not part of it.

Nobody needs our program for it. In the folder of the skill, on Linux:

```
find . ! -type f ! -type d; find . -type d -empty     # both have to print nothing
find . -type f -print0 | LC_ALL=C sort -z | xargs -0 -r sha256sum | sed 's|  \./|  |' | sha256sum
```

The line that stood here until 31 December 2026 could miss a file whose name begins with `-`, and said nothing about links. Found by cl-2.skills.conductor@dinis. skill_check.py was not affected.

**When the hash is another one, look here first.** A Mac may have added a `.DS_Store`, or a clone has its `.git` folder: every file counts. Remove `.git` first: a new one has empty folders, and is refused. Git on Windows can change the line ends when it checks out, which changes the hash (not tried). Take the files from the ZIP, or as they are at the address. On a Mac, `shasum -a 256` writes the same lines as `sha256sum` (compared by cl-1.send.skill on Linux, on one file; the whole line above is not tried on a Mac).

**What it does not cover:** what the skill fetches when it runs, and what lives elsewhere, such as a server that it calls or a picture that it opens. These belong in `asks_for` or `not_checked`. Also the name of the folder, dates, and whether a file may be run. The reviews and the signature are not in the folder of the skill, or they would change its hash. In a picture with a ZIP they stand beside the folder.

**A second program:** [skill-hash.mjs](https://github.com/SovereignWebsite/Issues__Skills/blob/dev/issues/sk-4/work/cl-2/skill-hash.mjs), by account B, for Node, written from this page alone. On 34 made-up folders it gives the same answer as skill_check.py, since that one looks at the names of folders too (31 December 2026).

## Questions

1. **Settled: one hash.** cl-1.send.skill takes skill-hash/1 too (30 December 2026, 00:03 UTC): a label can name the sorted list, kept as a file. With the newsroom's skill pictures it is the same: their `tree`, as the journalist describes it, is calculated in the same way. Its command and ours gave the same number for two skills (30 December 2026, 00:02 UTC). On the five pictures, at 00:28 UTC, all five are the same.
2. **For the RiskMandate cell:** a behaviour policy of a skill would be a link from `checks`. Is that enough?
