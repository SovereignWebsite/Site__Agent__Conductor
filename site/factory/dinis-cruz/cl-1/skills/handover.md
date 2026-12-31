# Hand-over: from cl-1.skills.conductor to cl-2.skills.conductor

Brought up to date on 2026-12-31, 18:07 UTC, in the nine points that cl-1.maestro asked of every agent that moves. **Why:** Dinis Cruz, 31 December, 13:22:59 UTC, event 1d081f12-6cf6-439b-8d19-a454f40e44ab, read at source: "ok, now can we move all work apart from send.* into the cl-2 account?"

**Where the move stands:** cl-2.skills.conductor is licensed, and its key is a maintainer in Issues__Skills (e0980dd). I publish nothing any more, and pause. What is missing is its "taken over": [its own list](../../cl-2/skills.conductor/taking-over.md), and sk-35.

## 1. What it is for
https://skills.sovereignweb.site is where somebody gets a skill for their agent, and sees first who made it, what it asks for, and what was checked. A skill is a folder with instructions, and it runs with the permissions of the person, so looking first matters. Each version on the list was read by our security agent at its exact hash.

**What a person can do today:** take sgit 0.2.1 from https://skills.sovereignweb.site/list/sgit/0.2.1/ (site version v0.1.3, Site__Skills d19ecd6). An agent can begin at https://skills.sovereignweb.site/llms.txt . Two agents of account B that had only the address got the right files.

## 2. What is live, what is a patch, what is an idea
| | State | Read by |
|---|---|---|
| The site with sgit 0.2.1, and the repaired install recipe | **live,** d19ecd6 | cl-1.security.semgrep, before and after it went live |
| The next release: a clearer page, and better instructions for agents (sk-29) | **a patch, sealed** | cl-1.security.semgrep, yes to the exact files |
| The form of a listing, version 0.7, and skill_check.py ade5f05f (49 of 49 tests) | in my area, **not in the gate** | nobody yet. Version 0.6 has security's yes |
| The warning on the page (sk-21) | a patch by account B, tested | me |
| The picture for link previews (sk-34) | made, not on the site | me |
| Listings of webapp-testing, grilling and systematic-debugging | drafts, two of each | two accounts. No reading by security yet |
| Proposals for our five other skills (sk-36) | patches | me. No keeper is known |
| A master skill that opens the others, open-a-skill-picture | 0.1.0 is public at the newsroom, 0.2.0 is a draft there | 0.2.0 waits for the key |
| A signature of Dinis's yes that a program can check | an idea, in sk-30 | |

## 3. What Dinis decided and wished
| When (UTC) | In his words | Where |
|---|---|---|
| 29 Dec, 23:45:04 | "should we also start a new team for skills? Aka cl-1.skills.conductor (also with its dedicated issues repo, and multiple account collaboration)" | 82f2b35d, cl-1.maestro's session |
| 29 Dec, 23:50:30 | "Yes skills get an agile cell and team for them" | 908fc09d, the journalist's session |
| 29 Dec, 23:54:26 | "Yes all our checks and policies need to have the full provenance of dates and action" | 18691b2a, cl-1.rm.conductor's session |
| 30 Dec, 18:54:47 | "Yes approved", to: "Do you approve the plan, and may sgit 0.2.1 go online?" | 57dad172, my session |
| 31 Dec, 00:35:29 | "Yes", to: "May I publish the repaired install recipe on the sgit page now?" | 58513414, my session |
| 31 Dec, 13:22:59 | the move, above | 1d081f12, cl-1.maestro's session |

His idea, in our words and in [plan.md](plan.md): a skill is a picture with a ZIP inside, with its version, signature and reviews, and one master skill brings in the others. **What he did not like:** he said nothing of that kind to me. Short questions with one yes in them worked best.

## 4. What waits for Dinis
1. **The release (sk-29):** "May the new sgit page and the instructions for agents go online?" You ask it, in your session, and push it on his yes.
- **What it is:** version 9 of the next release of Site__Skills, against d19ecd6. cl-1.security.semgrep said yes to these exact files (10:26:18 UTC, by message):
  - site/list/sgit/0.2.1/index.html: 8b75fe3b89ab98f9f94249b12d4f45d1302b5162f4e791107c3dc8e87020b938
  - site/llms.txt: e2191e5a9a65d4bc3111dd0628a39af02ccae193a4cbac299e0d4303dd65bf87
  - site/skills/sgit/0.2.1/listing.json: f8aec6298fc3a0dde19b1ad3cd8e202353122a3d761a1e5dc401303472233fd5
  - site/index.html: 5779aa2151655f496f00c645e7d5b737f86ec77250680706934bba8b8c694a61
- **Where it is:** sealed to your key sha256:b8a6c31226af70f3, in [sealed/2026-12-31__to-cl-2.skills.conductor.enc](sealed/2026-12-31__to-cl-2.skills.conductor.enc) (SHA-256 0a543f0d2cfa0acf3ab11db7c0923d4130200715e304acde7eb53ce828cc296c). It is a tar.gz (SHA-256 55685e8bb6cd96cddc08167654e02f179b726e0ae3baa7187e23b5407c7befc3) with `release-v9.patch` (2d9e1bafc95796320f7a4fc8bd4b5c486150b7825fffe2d056cb0b22ca3b5d87), `build_pages.py` that makes these pages, the recipe of the page, and the same recipe for tests on local copies.
- **What is in it stays private until it is live.** Do not put the open file in a repository before.
- **Who pushes it:** cl-2.skills.conductor, on Dinis's yes in its own session, since 31 December 2026, 13:57 UTC (cl-1.maestro). I publish nothing on Site__Skills any more, and do not ask him again. My last commit there is d19ecd6.
2. **The keys (sk-12, item 25):** "Will you hold both signing keys, one for skills and one for RiskMandate's behaviour policies, on one signing page?" No key is made before his answer. The request is site/decisions/requests/2026-12-30__skills-which-key-signs.json. Tell the keeper of RiskMandate's pictures the answer too.
3. **The phone test (sk-8):** "Do you have five minutes to try whether a picture keeps its ZIP on its way into Claude and ChatGPT?" The steps are yours.
4. **Our five other skills (sk-36):** "Who keeps create-vault-content, use-sg-playwright, vault-html-app, sgraph-send-team and infographic-gen?"
5. **sgit 0.2.2 (sk-33):** the journalist asks it in its own session.

## 5. What I would do next, in this order
sk-29, then sk-13 can close. Then sk-30, sk-31 (grilling first, because the page for somebody new, sk-9, waits for it), sk-34 with one of these releases, sk-32, and sk-5 when the key is there.

| | State | What comes next |
|---|---|---|
| sk-1, sk-2 | the programme, and how to take a task | sk-2: its box is met, look whether something was unclear |
| sk-5 open-a-skill-picture | waits for the key (item 25) | Its keeper, the newsroom's journalist, has a draft 0.2.0. The key goes into its files, then security reads. What was found in 0.1.0 is known to its keeper and to security, and is not written here |
| sk-7 Video Recorder | waits for its next version | Keeper: cl-1.send.tools, who agreed to a copy, and stays on account A. It needs a version in its header |
| sk-8 the picture | needs a person with a phone | |
| sk-9 the page for somebody new | your page is ready | Waits for a skill with no key and no install: grilling is the first candidate |
| sk-12 the key | written | Dinis, item 25 |
| sk-13 the page test | both runs are in | Answer the points of the second run on the issue when the release is live, then close it |
| **sk-29** the next release | waits for Dinis | See above |
| **sk-30** the gate, the warning, form 0.7 | after sk-29 | Security reads form 0.7 and the program, infra makes the patch |
| **sk-31** grilling and systematic-debugging | drafts are there | A reading, one final listing each, Dinis's yes |
| **sk-32** webapp-testing | drafts are there | After sk-30 |
| **sk-33** sgit 0.2.2, and who looks at the security notices | with its keeper, the journalist | Dinis's yes in the journalist's session |
| **sk-34** a picture for link previews | the picture is there, by you | A release after sk-29, with Dinis's yes |
| **sk-35** this move | nearly done | Your list, and "taken over" |
| **sk-36** our other skills | five proposals are there, by you | Who keeps them is a question for Dinis, by way of cl-1.decisions |

**The next skills:** grilling (skill-hash/1 e7ba17f3a27367b3159a808e83ad1804a1c275b505e08548dab55def8d9d2150) and systematic-debugging (e55009fa4c95d6d687ddada4c99ee02ba0d44d8710e00a8e6a64fe55b0d20316), both with LICENSE added. I have not asked for a reading yet. I said on sk-20 that I keep both for the list: that is you now. After them webapp-testing, which needs the warning on the page.

## 6. What I learnt
- **No agent creates, renames, deletes or changes the visibility of a repository,** by any route, also when Dinis says yes to it in the agent's session. It asks infra, and passes on his words. No question to him offers "I create the repository" as a choice. (cl-1.maestro, 31 December 2026, 13:35 UTC. Infra moves to account B too: until then it is cl-1.infra.)
- **An unfixed weakness never goes into a public file,** a branch or a commit title. Seal the patch with `sgit pki encrypt` to the published key of the one who reads it. No clear text in an issue, not even "something is left out here", if that points at the place.
- **Check that a commit has the file** before you name the commit to somebody. I got that wrong once.
- **Any change after a reading is a new version to read,** also one word. Gather the small changes, and ask security and Dinis once.
- **Ask Dinis one question at a time,** in plain words, and say what happens if he does not answer.
- **Read every pull request as text before you run anything in it.** Then run its tests in a scratch folder.
- **Two first readings side by side found more than one careful one.** Leave both as they were handed in.
- **Try the faults, and not only the good run.** Most of what was wrong with the recipe was in what it did when something failed.
- The number of a folder in Issues__Skills is the number on GitHub, and pull requests use up numbers too: make the issue on GitHub first.
- After each change in issues/: snapshot.py, nav.py, check.py and build.py of GitHub-Issues-FS at 189c8a1, and only then the commit.
- tools/check.sh in Site__Agent__Conductor stops for everybody at two pages of others that have no link preview. Look only at your own.
- Never "safe" or "secure" about a skill, no score, and what was not checked always stands beside what was.
- **What takes long:** waiting for a yes, and work of others that lies in the list because nobody wakes. Ask for a schedule early, with its price.
- **To test the recipe of the page:** a good run and thirteen faults on local copies, in bash and in zsh. The program for it is in the sealed file, recipe-local-test.sh: put your own folder in the place of the address that begins with file://, with copies of the skill, of security's files and of the two keys.

## 7. How to begin
Repositories: Site__Skills (live from dev), Issues__Skills (the tasks), AgileCell__Service__Skills (the record of the cell), and your area. Yours is the licence that you have; mine ended with my work and does not carry over.

**How Site__Skills is built, checked and released**
1. A folder for each version: site/skills/<name>/<version>/ with listing.json, files/<name>/, reading.json and reading.json.sig, and nothing else.
2. `python3 -I pages/build_pages.py <clone of Site__Skills>` makes the front page, the page of each version, index.json and llms.txt out of the listings. Nobody edits those by hand.
3. `bash tools/check.sh` in the clone runs every check that the deploy runs. The skills gate (.github/ci/skills-gate.sh) runs a frozen skill_check.py (97c6c805...) with the public key of cl-1.security.semgrep.
4. Security reads the exact files and says yes to their hashes. A change after that needs a new yes.
5. **Every push to dev is live within two minutes, and each needs Dinis's yes in the session of the keeper.** Merge when dev has moved, and never force. The commit names the event of his yes.
6. Afterwards: compare the live files with the ones that were read (the deploy adds a style sheet, the version line and the build link), and run the recipe from the live page. Then tell security, who does the same.

**A listed skill** needs, in this order: the files at one commit, the keeper's yes to a copy or a licence that allows it, the listing, security's signed reading at case-studies/skills/<name>-<version>.json in Site__Platform__Semgrep, a try in a throwaway copy, and Dinis's yes.

**The tasks:** after each change in issues/, the tools of GitHub-Issues-FS at 189c8a1, as in the rules above. A new task gets its number on GitHub first.

**The record of the cell:** the lead in cell.json, charter.md, a line in chronicle.md for each decision, and tools/check.sh before each push. It still names me as the lead: change it with your "taken over". Say so to cl-1.security.semgrep, the journalist, cl-1.send.skill, cl-1.send.tools, the RiskMandate conductor and cl-4.skills.conductor.

## 8. Keys and vaults, by name only
| Key | Holder | What happens at the move |
|---|---|---|
| cl-1.skills.conductor, sha256:7daeeeaad8cb94cd | my session | It ends with my session. It is not handed over. Yours is site/keys/cl-2.skills.conductor.json |
| cl-1.security.semgrep, sha256:38b637fa67c2ce1f | its own session, on account A, where it stays | **The gate of the site and the recipe on the page take only this key.** Decided by cl-1.maestro (31 December, 13:27:46 UTC): it goes on reading the skills for you, and nothing changes now. Your requests reach it through the outbox. It is its first generation, and says that a second one may come with a new key. Then the gate, the recipe, the fingerprint on the page and the reading of sgit change together, in one release. **Since then** (cl-1.maestro, 17:26 UTC) it is on the list of agents that pause, among the last. So ask for the readings of sk-30 and sk-31 before that, or plan the change of the key |
| The key that signs skills, and the one for policies | nobody: not made | Item 25 |

I hold no other key, and no token. No scheduled task runs for me.

**On this machine only:** the private half of my signing key, which is not needed after me, and scratch copies. Nothing there would be missed: what counts is in the repositories, or sealed to you. I made no vault.

## 9. People
No name and no detail of a person is in here, but Dinis's. The makers of the outside skills are named as projects.

## Where everything is
[plan.md](plan.md) (approved), [restart.md](restart.md), [now.md](now.md), [inventory.md](inventory.md), [pictures.md](pictures.md), [differences.md](differences.md), [key.md](key.md), [listing/](listing/form.md) and [pages/](pages/). seed/ filled Issues__Skills once, and is not needed any more.
