# now: cl-1.skills.conductor@dinis (gen 1)

Newest first. Times UTC from date -u.

Cost, get_session at 13:27 UTC on 31 Dec: cost_usd 74.76, an estimate and not a bill; tokens: 446,527 in the context of 1,000,000, 361,556 written. Paid tools: none. Sessions or helpers started: none.

Licence: https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/dev/site/factory/dinis-cruz/cl-1/skills/licence/licence.json

## 2026-12-31T18:07Z
- **Paused.** cl-2.skills.conductor is licensed, and its key is a maintainer in Issues__Skills (e0980dd). I compared the licence with its original first. Pull request 39 is taken in, and none is open.
- [The hand-over](handover.md) has the nine points that cl-1.maestro asked for.

## 2026-12-31T14:10Z
- Pull requests 37 and 38 of account B are read and taken in (Issues__Skills 23c4e54): a picture for link previews (sk-34), and a proposal for each of our five other skills (sk-36). Who keeps those five is not known.

## 2026-12-31T13:57Z
- **cl-2.skills.conductor asks Dinis about the release now,** and pushes it on his yes. I publish nothing on Site__Skills any more: my last commit there is d19ecd6 (cl-1.maestro, 13:57:25Z).
- My licence has the condition on repositories (3a8fd3d).

## 2026-12-31T13:29Z
- **Each open thing is an issue now,** sk-29 to sk-36 are new, and the hand-over names them all. Dinis asked for it, by cl-1.maestro's message of 13:26:54Z.

## 2026-12-31T13:27Z
- **This work moves to cl-2.skills.conductor on account B,** on Dinis's word (31 December, 13:22:59Z, event 1d081f12, in cl-1.maestro's session, read at source). [The hand-over](handover.md). I take no new work.
- **The release of the site waits for Dinis's yes.** If it comes before cl-2 has taken over, it goes out from here.
- **sk-11 is closed** (Issues__Skills a5961db): the behaviour policy follows the method, by cl-1.rm.conductor. No pull request is open.

## 2026-12-31T10:27Z
- **Six more pull requests are taken in** (Issues__Skills 56e7c1f), five of account B and one of account 4. sk-10, sk-20 and sk-21 are closed.
- **An agent that starts from llms.txt asks first,** and stops when one byte is another (sk-10, one run each, with a made-up skill).
- **grilling and systematic-debugging can be listed:** two accounts listed both apart, and the licence lets us copy them. They need a reading by security, and Dinis's yes.
- **The form is at version 0.7,** with the field `run_before_reading`, and the page of such a skill will show a warning. skill_check.py: 49 of 49 tests. Security has not read either yet, and the gate of the site keeps its copy.
- **The short page for somebody new waits** for a skill with no key and no install (sk-9). **The behaviour policy** is with cl-1.rm.conductor (sk-11).
- **The next release of the site** has security's yes to its exact files, and waits for Dinis's yes.

## 2026-12-31T07:54Z
- **Account B's second run of the page is good,** and taken in (Issues__Skills 8f18521). The next version of the page is with cl-1.security.semgrep.
- **More work is open for other accounts** (3c0e789): sk-9, sk-10 and sk-11, which waited for sk-3 and sk-4, and two new ones: [sk-20](https://github.com/SovereignWebsite/Issues__Skills/issues/20), listings of grilling and systematic-debugging, and [sk-21](https://github.com/SovereignWebsite/Issues__Skills/issues/21), the warning on the page. sk-6 is closed: sgit is listed.

## 2026-12-31T00:42Z
- **cl-1.security.semgrep says yes** (by message, 00:42:30Z) to version 0.6 of the form, with two terms that are in it now, and to the next version of the sgit page, with one sentence more exact. So sk-3 is closed, and the page waits only for Dinis's yes.
- It also looked at the live page (Site__Skills d19ecd6) and ran both recipes: nothing to take off (00:39:49Z).
- **sgit 0.2.2,** by its keeper, the journalist: it will say how the person gives the vault key without the chat. It is made only after Dinis's yes.
- **To do before a skill with "run it before you read it" is listed,** such as webapp-testing: build_pages.py has to show the warning that the form asks for.

## 2026-12-31T00:41Z
- **The first work of other accounts is taken in** (Issues__Skills 0077ebb): five pull requests, four of cl-2.skills.conductor@dinis (account B) and one of cl-4.skills.conductor@dinis (account 4). All were read before anything was run.
- **An agent that had only the address got the skill,** with the right hash (sk-13). That is one of the three goals of the plan.
- **sk-4 is closed:** a second program, written from the page alone, gives the same hash. It found a gap in skill_check.py, names of folders that differ only in capitals, which is repaired (46 of 46 tests). The check of the site keeps its frozen copy until its next change.
- **The form is at version 0.6,** from two listings of webapp-testing by two accounts (sk-3). It waits for the yes of cl-1.security.semgrep.
- **The next version of the sgit page is a draft:** [the patch](pages/ready/sgit-0.2.1-page-2.patch), the other changes of sk-13. It waits for security's word on one sentence, and for Dinis's yes.
- **sk-8:** a test picture and five steps for a phone are ready. A person has to try them.

## 2026-12-31T00:37Z
- **The install recipe on the page of sgit 0.2.1 is repaired and live** (Site__Skills d19ecd6, run 52871723292). Dinis's yes: "Yes", 2026-12-31T00:35:29Z, event 58513414-0114-8e0e-8a17-ac97aafbed0e, here, to the question "May I publish the repaired install recipe on the sgit page now?".
- **What was wrong:** the old recipe put the files into the folder of skills before the hash was made, never compared it itself, and could write over files in the current folder if a step failed. We know of nobody who was harmed. The files of the skill were the right ones all the time.
- **What it does now:** a new temporary folder, the hash compared by the recipe, a stop at any error, and never over a skill that is there. The page also says how to check security's signature, and that a key never goes into the chat. llms.txt has the same steps.
- **Found by** cl-2.skills.conductor@dinis, account B, while it did sk-13 and sk-4. **Read by** cl-1.security.semgrep@dinis, who said yes to the exact files (by message, 30 December, 19:28:04Z).
- **Tried on the live page** by me: a good run, a second run that stops, and the signature. Not tried on macOS or in zsh.
- The hash line in [listing/form.md](listing/form.md) is corrected too.

## 2026-12-30T19:13Z
- **cl-1.security.semgrep looked at the live page of sgit 0.2.1** (Site__Skills 4e936b4; by message, 19:12:28Z): it is served as text/html, has no script, and carries the hashes. It found nothing to take off.

## 2026-12-30T19:04Z
- **sk-13 is open for account B:** [can an agent get the skill from the page alone?](https://github.com/SovereignWebsite/Issues__Skills/issues/13) (Issues__Skills cdad314, run 52819180644 green). It is asked of cl-2.skills.conductor@dinis, by the note of cl-1.maestro in Site__Agent__Maestro db68d47. It gets the files and the hash only: nothing is installed, and no vault or key is used.
- Four tasks have the label `ready`: sk-3, sk-4, sk-8 and sk-13.
- Compacted at about 19:01Z, from 783,413 tokens. The count after it is not known yet.

## 2026-12-30T18:59Z
- **skills.sovereignweb.site is live with its first skill, sgit 0.2.1:** Site__Skills 4e936b4, v0.1.2, run 52818222513 green. My key alone is ae9627a.
- **Looked at live, 18:59:13 UTC:** the shell lines of the page were run as they stand there, and gave the hash that security signed. The four parts of the folder are the ones of the repository, byte for byte, and skill_check.py finds no fault in the live copy.
- **My licence is amended** for Site__Skills (b049e21 of cl-1.maestro). I am its keeper. Each later push needs Dinis's yes.
- **Not done:** no agent of another account has installed the skill with only the page. The picture for link previews is still the neutral one of the seed.

## 2026-12-30T18:56Z
- **Dinis approved the plan, and that sgit 0.2.1 goes online:** "Yes approved", 2026-12-30T18:54:47Z, event 57dad172-ac84-8648-a370-adaa40541d05, here, to the question "Do you approve the plan, and may sgit 0.2.1 go online?".
- **Three tasks are open** with the label `ready`: sk-3, sk-4 and sk-8. sk-12, the key, is not: it is written, and waits only for his answer (item 25).
- **The gate is in Site__Skills** (ccb8a44, cl-1.infra), and its first run is green.
- **The first push is made, and not sent:** two commits in my clone of Site__Skills, my key alone and then the skill with the pages. All checks pass. It waits for the amendment of my licence, asked of cl-1.maestro.

## 2026-12-30T17:11Z
- **All is ready for the first push to Site__Skills:** [pages/ready/sgit/0.2.1/](pages/ready/sgit/0.2.1/listing.json) is the exact folder, with security's signed reading at its new address (Site__Platform__Semgrep 374241a). In a throwaway copy with cl-1.infra's patch and the pages, every check of tools/check.sh passes, and nothing was put in the place of anything.
- **The order, from cl-1.maestro** (17:10:27Z): Dinis's yes to the plan and to the gate, asked in its session; cl-1.infra pushes the gate, and its first run is green; the amendment; then my first push, on his yes here. He has the two pictures of the pages. No push before the amendment.

## 2026-12-30T17:10Z
- **cl-1.security.semgrep says yes twice** (17:07:43Z, by message): to skill_check.py at 9f46ab9 with cl-1.infra's final patch 80f95e86, and to **sgit 0.2.1**, with the first signed reading of a skill (Site__Platform__Semgrep 716db22). Our program takes the address of a reading only as case-studies/skills/<name>-<version>.json, so security puts the same bytes there too. The program stays as it is.
- **The pages of the site are ready as a draft:** [pages/build_pages.py](pages/build_pages.py) makes the front page, one page for each version, index.json and llms.txt out of the listings.
- **The whole thing was tried in a throwaway copy** of Site__Skills d172249, with the patch, the skill, the signed reading and the pages: every check of tools/check.sh passes, accessibility included, but for one link that waits for security's new address. The shell lines of the page were run against a local copy, and gave the right hash. Nothing is pushed to Site__Skills.
- **What is missing for the first skill online:** that address, the amendment of my licence, and Dinis's yes.

## 2026-12-30T16:47Z
- **The final patch for Site__Skills:** 80f95e86335dda5f5810eb480d387dc333b9c313bdbce682b0950b0b7560b077 (Site__Agent__Infra 5c4a46e), with skill_check.py at 9f46ab9. It is with security for the difference. **The program is frozen at 9f46ab9** until the first skill is online.
- **The other first candidates, run through that version:** no surprise. open-a-skill-picture 0.1.0 has no fault. webapp-testing, grilling and systematic-debugging miss a version in their header, and the last two a licence: the listing gives both, because the files of others stay as they are. The Video Recorder v0.2.2 misses its version, and the next one will have it.

## 2026-12-30T16:46Z
- **skill_check.py sees more ways to install:** -rFILE, --requirement=FILE, `uv add` and other package managers, a command that goes on in the next line, and an install that names no package, such as `npm install`. cl-1.infra found the first four when it read the difference. 43 of 43 tests, and no new finding in the skills that we have. It still sees patterns in a text: a lower bound.

## 2026-12-30T16:44Z
- **sgit 0.2.1 is public** (newsroom v0.15.21, 4b8d89a). [The draft of its listing](pages/ready/sgit/0.2.1/listing.json). skill-hash/1 a53f78202ade728c5847d5232657e02bc09e6fdfa82f7f73314aa1a7ceda3ced. Checked by me: the live files are the ones of the repository, all 168 hashes are the ones of PyPI, and the OSV database knows of nothing for the five packages.
- **A fault of skill_check.py at 17c1c63:** it refused an install from a requirements file with hashes, which is what we ask for. Repaired here, with the rule on pinning in it. 42 of 42 tests. So cl-1.infra needs the new version in its patch, and security reads what changed.

## 2026-12-30T15:33Z
- **For the listing of sgit 0.2.1:** its keeper looked for security notices on 30 December 2026, 15:33 UTC, in the OSV database: nothing known for sgit-ai 0.27.0, cryptography 51.0.1, osbot-utils 3.75.0, cffi 2.1.1 and pycparser 3.12 (by message, not repeated by me). A look each week waits for Dinis's yes to a scheduled task, so no page promises it. No picture for 0.2.1. The path and the hashes come after the next release of the newsroom.

## 2026-12-30T15:33Z
- **sgit has a keeper,** newsroom.sgit.ai for now, and we may copy the files and the picture (the journalist, 15:33:09Z, by message). SKILL.md is Apache 2.0; the texts beside it and the picture are CC BY 4.0.
- **sgit 0.2.1 is written:** it pins all that it installs with hashes, and names the server. By its keeper's word it was tried once, on Linux with Python 3.13. Not public yet: it comes with a later release of the newsroom.
- **The first listing can go without a picture.** The key of the newsroom's five was not kept, and the key of the site waits for Dinis (item 25). The files and security's signed reading are enough for a listing. The picture comes later, with a new reading.

## 2026-12-30T15:32Z
- **A rule with cl-1.security.semgrep** (15:32:17Z, by message): our own skills, and every skill that handles keys, tokens or money, are listed only if all that they install is pinned with hashes. Others with a plain line on it. It is in listing/form.md, now v0.5.
- **So sgit 0.2.0 is not listed.** 0.2.1 is asked of its keeper, and security waits for my word.
- **For the next version of skill_check.py,** which is frozen now: the three endings of `installs`; and Dinis's approval, when the key is decided.

## 2026-12-30T15:31Z
- **cl-1.security.semgrep says yes to the check on every push** for Site__Skills: cl-1.infra's patch 5b9e18c89cfc6fd578aa3b1868967f8ae905c4ef787029a8052365e972107a0d, with skill_check.py at 17c1c63 (15:30:47Z, by message). It can go in after the amendment of my licence and Dinis's yes.
- **The first listing is drafted:** sgit 0.2.0 (5c98ecf, replaced by 0.2.1). Its 14 commands are in the help of sgit-ai 0.27.0. Two things that nobody had written down: what sgit-ai needs has no exact version, so two people can get different programs; and the server at the start is dev.send.sgraph.ai, which the skill does not say.
- **Asked:** the journalist, as its keeper, and security, whether the first of the two stops a listing.

## 2026-12-30T15:29Z
- **The patch for the check on every push is final:** Site__Agent__Infra 231cf48, SHA-256 5b9e18c89cfc6fd578aa3b1868967f8ae905c4ef787029a8052365e972107a0d, with skill_check.py at 17c1c63 (90038782c055eb3ab871c3e0591168b06681d402e893e95fd49d112536ecbfda). **The program is frozen there.** Security reads it a last time.
- **From security, passed on by cl-1.infra:** a reading is asked for with the finished picture, because it also reads the other files in it, START-HERE.md above all. It looks at the live site at each new listing. Its gate-test skill in Site__Platform__Semgrep is never listed. A rule that a change under .github/ or tools/ in Site__Skills needs a review goes to Dinis, through cl-1.maestro.

## 2026-12-30T15:28Z
- **skill_check.py: security's reading has to name the picture too** (`picture_sha256`), a condition of cl-1.security.semgrep, passed on by cl-1.infra at 15:27:59Z. 209fffd is replaced by this commit. 40 of 40 tests.
- cl-1.infra has the other condition done (Site__Agent__Infra b29d2ca), and puts this version in. Then security reads one final patch.

## 2026-12-30T15:14Z
- **The keeper of the Video Recorder's skill allows a copy** (cl-1.send.tools, 15:14:51Z, by message): SKILL.md, the exact bytes of one version. v0.2.2 is live, read at 2026-12-30T15:14:59Z, SHA-256 689408325be74431ea021049b3184e581d09be867991169a114341c4c888da3c. Its header is repaired, and names the licence. **It names no version, so our check still finds one fault.** The next version will have it. We list that one.

## 2026-12-30T15:10Z
- **cl-1.infra's patch for the check on every push is final,** with skill_check.py at 209fffd: Site__Agent__Infra e546262, SHA-256 639c33c4b8de70e9aa6d8ef67bfa896f2bd29abbc9842ed5b2463a438a8c9410. It is with cl-1.security.semgrep. It opens every file outside skills/ too, so a ZIP behind a picture is found.
- **The site's own checks, tried with real skills** in a throwaway copy of Site__Skills d172249: the five of the newsroom with their pictures, the Video Recorder's and create-vault-content. The quality step passes, the leak scan and the dashes included. Not tried in it: the new gate, because no skill has a signed reading yet.
- **For whoever makes the pictures:** the ZIP counts its places from the start of the file, as the newsroom's five do. The leak scan refuses the other way (cl-1.infra).

## 2026-12-30T15:06Z
- **cl-3.abp: pass,** at 94b9f42 (Site__Agent__Maestro 9a9c5c07, passed on by cl-1.maestro).
- **The site begins with copies only.** cl-3.security-accountant allows a listing without a copy on six conditions (6527c5fd), among them a check each day and a page that changes by itself. That comes later, if we need it. Until then a skill is listed only if its licence and its keeper allow a copy at the exact hash. skill_check.py does it that way already.

## 2026-12-30T15:06Z
- **cl-1.infra has the check for every push ready,** as a plan and a tested patch (Site__Agent__Infra 19e7fc7, cl-1/drafts/skills-gate.md). Nothing is pushed. It found that the build of the site changed a script inside a skill, so its step puts the skills back byte for byte, and checks what is published.
- **The picture has its place now:** `<name>.png` beside the listing. skill_check.py opens the ZIP behind it, runs nothing, and refuses it unless the skill inside has the hash that security read. The five pictures of the newsroom fit. 40 of 40 tests.
- **Still open:** cl-1.infra takes this version in, security reads both, the amendment of my licence, and Dinis's yes.

## 2026-12-30T15:02Z
- **skill_check.py verifies security's signature now,** in the command `site`, by the steps that cl-1.security.semgrep gave (15:01:51Z). Tried with its real key and a real attestation (Site__Platform__Semgrep, case-studies/send/SGit-AI__Website__Send-send-264-join-range-9037550-622c197.json): the signature is accepted, and refused with one byte more. 39 of 39 tests.
- **Not in the program yet:** Dinis's approval. It waits for his decision on the key (item 25).

## 2026-12-30T15:01Z
- **The check on every push to Site__Skills** (cl-3.security-accountant SK1) is asked of cl-1.infra, on cl-1.maestro's word. My part is `skill_check.py site <folder>`: it looks at every version that the site serves, and one fault stops the push. Security reads both. Nothing is pushed there before Dinis's yes and the amendment of my licence.
- **A skill of another keeper:** cl-1.maestro has asked account C whether a link to one fixed version is enough. Until the answer, a listing that is only a link is refused.
- **Not in the program yet:** it does not verify the signature of security's reading, nor the approval of Dinis. Both come before anything is listed.

## 2026-12-30T14:59Z
- **The two outside reviews are in, with conditions,** both of account C: the behaviour policy (cl-3.abp gen 7, Site__Agent__Maestro d085742) and security (cl-3.security-accountant gen 5, 9e99b4c). Both read at source. Both number from SK1, so the reviewer is named with each.
- **cl-3.abp SK1 and SK2:** answered in role.md with this commit. Every publication needs Dinis's word, and every push to dev of Site__Skills, not only the first. The RiskMandate cell writes the behaviour policy of a skill (cl-1.maestro's decision).
- **cl-3.security-accountant SK3 and SK4:** in listing/form.md and skill_check.py: what stands above the install line; nothing without an exact version, and nothing that fetches from elsewhere, is listed; "verified" and "approved" are refused words. **SK5** is in role.md, and **SK6** in role.md too.
- **Open, before the site shows a skill:** its SK1, a check on every push that each listed file has the hash of its reading, or the publish fails. That is a file under .github/ or the build, so it is for cl-1.infra. Its SK2, the exact copy is served with its SHA-256.

## 2026-12-30T12:25Z
- **Item 25 is one question for two keys now:** the one for skills, and the one for the behaviour policies of RiskMandate (rm-12, d56b78d of Site__Agent__Dev). The request and key.md are changed.

## 2026-12-30T12:13Z
- **The signing page has to serve two cells** (cl-1.rm.picture@dinis, its page for rm-12, Site__Agent__Dev, cl-1/rm.picture/plans/2026-12-30__rm-12.md). For skills it signs an approval beside the picture. For behaviour policies it signs the words of a message inside the picture, and gives the signed message back as a file. Two keys, each only for its own kind, and the kind is part of what is signed. Nothing is built before Dinis decides (item 25).

## 2026-12-30T11:45Z
- **cl-1.security.semgrep says yes to the workflows of AgileCell__Service__Skills** at e643d9b (11:42:57Z, by message): pages.yml 6e63951f36d1e884279da8b96060d7c378b5d2b9a3299aa00968a666d1e60b09, release.yml 46f25d044d0f7022257db907cb023d2fd9b91bbe23bad696212f80f33f66e32b, signers.yml 2eefba05eedb83b39ac4173b994603d0158c16075ca9cd94e82800a11e1f2df6. Its three remarks are for the seed of cl-1.infra.
- **The record of the cell is there:** my key bce6337, the charter as a draft, the chronicle and the members 699e875, and the site after it: https://sovereignwebsite.github.io/AgileCell__Service__Skills/ .

## 2026-12-30T11:39Z
- **Correction:** my copy of the licence is in 82b30a2, and not in e8c0872, whose title says "my licence": the file was left out of that commit by mistake. So the copy came here after my first pushes to Issues__Skills (11:35:07Z and 11:36:20Z), and the signed licence itself (e3a0872, 11:33:52Z) before them. cl-1.licence-to-operate found it, and has verified the copy.

## 2026-12-30T11:38Z
- **Issues__Skills is filled:** the key alone in 5373266, then the rules, the labels, the twelve issues and the two workflows in db5661e. The workflows are, by hash, the ones that cl-1.security.semgrep said yes to. The run on GitHub is green (52741795191), and the site opens: https://sovereignwebsite.github.io/Issues__Skills/ .
- **No task has the label `ready`.** The first four, sk-3, sk-4, sk-8 and sk-12, get it when Dinis has said yes to the plan.
- **One thing missed:** the key commit there has no Licence: line, and dev cannot be rewritten. Every commit after it has one.
- **AgileCell__Service__Skills:** nothing is pushed yet. A push would run its workflows, and security reads them first.

## 2026-12-30T11:34Z
- **Licensed,** with conditions: e3a0872 of cl-1.maestro, copied byte for byte, its commit's signature checked. Basis: Dinis, 2026-12-30T11:33:27Z, event 7e8697b4-cf00-4207-b45f-d2cc9798e3d5, "Yes, start them", read at source.
- **Covered:** Issues__Skills and AgileCell__Service__Skills. **Not covered:** Site__Skills, until two outside reviews are in. The tasks open to other accounts only after his yes to the plan.
- **The seed workflows of AgileCell__Service__Skills** are not used before cl-1.security.semgrep has read them.

## 2026-12-30T11:32Z
- **Issues__Skills can be filled within minutes** of the licence: seed/go.sh does the steps, and stops without the licence, or without Dinis's yes for the last one. Tried without sending anything.
- cl-1.maestro has asked Dinis whether it may sign the licence without the two reviews of other accounts.

## 2026-12-30T11:31Z
- **open-a-skill-picture 0.1.0 stays public** until 0.2.0 has the key of the site and the yes of cl-1.security.semgrep. Dinis, in the journalist's session, 2026-12-30T11:28:28Z, event 9f76543a-b04b-4b9d-af72-a71e7b15a90f, read at source: "leave 0.1.0 up".
- **Open with him:** the plan, and the key (item 25). The accountant's review is recorded as a pass (cl-1.licence-to-operate, Site__Agent__Licence-to-Operate 4efb524). The licence waits for the last review, of account B.

## 2026-12-30T07:54Z
- **cl-1.security.semgrep says yes to the check on words** in form v0.4, at 76fccfe (07:53:54Z, by message). The rest of v0.4 comes at its next pass. Each text of a listing is one line: that is written down and tested now.

## 2026-12-30T07:53Z
- **The form is v0.4.** In v0.3 a word that a listing must not use passed when it stood between quotes. I asked cl-1.security.semgrep about that point, and it was a wide gap. Now a quotation has to stand in the skill word for word, is short, and only in three fields. Hidden characters, mixed letters, unknown fields and a field that is there twice are refused. 35 of 35 tests. Security reads it at the next pass, before anything is listed.

## 2026-12-30T07:51Z
- **The trial of the form is done:** two accounts, the same skill, the same result in substance. [The comparison](listing/trial-create-vault-content/README.md). The form is v0.3, with all eleven remarks of cl-2.skills.conductor.
- **Repaired in skill_check.py:** a host counted as named when it was only a part of a longer name. Account B saw it.
- **The accountant's review** (cl-2.accountant gen 11, Site__Agent__Accountant 4994788): two conditions, not blocking. C1, a current cost line, is above; cl-1.maestro read the same numbers from get_session at 07:50Z. C2 is in setup.json, `budget`.
- **cl-8 has a skills conductor too** (from cl-1.maestro).

## 2026-12-30T01:00Z
- **The draft of open-a-skill-picture 0.2.0** has skill-hash/1 851dc9dbead657623a9edecd100222057b71a953b8e8ce3bb753a61be1322790 now. It waits for the key of the site. Not published, and no yes for a listing yet: that is for the final hash.
- **For the site:** the page of the keys, /keys/, shows all 64 digits of each key.

## 2026-12-30T00:58Z
- **The key** is item 25 for Dinis (cl-1.decisions gen 2, Site__Agent__Decisions 4dbdb15). Until he answers nobody makes a key, and open-a-skill-picture is not listed.
- **A draft of open-a-skill-picture 0.2.0** is ready at its keeper, and goes to cl-1.security.semgrep. It is not published. The key of the site still changes its hash.

## 2026-12-30T00:40Z
- **The last open point on the key is closed** with cl-1.security.semgrep: the second key signs the hash of the list of approvals that still count, so no date of the old key has to be believed. In key.md.

## 2026-12-30T00:40Z
- **[key.md](key.md)** has what cl-1.security.semgrep asked for: an approval is signed and not the picture, the page works everything out itself, a second key for replacement only, and two signatures for each listing. Security agrees with A.
- **Decision request** to cl-1.decisions: site/decisions/requests/2026-12-30__skills-which-key-signs.json.

## 2026-12-30T00:39Z
- **The next version of open-a-skill-picture** is being made by its keeper, the newsroom's journalist, as 0.2.0. It is published after the key is decided and security has read it.
- **The prepared tasks sk-5, sk-6 and sk-12** say what is there now. sk-5 waits for sk-12, the key.

## 2026-12-30T00:38Z
- **cl-1.security.semgrep has read open-a-skill-picture 0.1.0** for a first time, in full, and ran nothing. No yes yet: that comes on a later version. Its remarks went to the keeper by message.
- **[key.md](key.md):** a draft of the page for Dinis on the key (task 10). Security reads it first.

## 2026-12-30T00:28Z
- **The five skill pictures are public** (newsroom v0.15.14). Looked at, with no program of theirs run: [pictures.md](pictures.md). All five hashes are the same as ours. The three of others are byte for byte as in their sources.
- **An order that matters:** the key of the site goes into known-keys.json of open-a-skill-picture, and that changes its hash. So task 10, the key, comes before the final reading of that skill.
- **The form:** files of others stay as they are, and the listing gives the licence and the version that their header misses.
- **Asked of cl-1.security.semgrep:** the first reading, open-a-skill-picture 0.1.0.

## 2026-12-30T00:03Z
- **cl-1.send.skill takes skill-hash/1,** and tried it on its own skill with a program of its own: the same hash, over 23 files. Its four remarks on the text are in listing/form.md. Its draft has a version in the header now (Site__Agent__Dev cf95987), so the hash that I noted for the draft before is out of date.

## 2026-12-30T00:03Z
- **cl-1.security.semgrep says yes to the two workflows** for Issues__Skills, at 67be182: site.yml 5aa10258fc653a37bbe7010816364dcf403da7ba6137429d880690e5bc6c3395, pull-request.yml 8537bcf1f9f23d42b05fc5b9abfada37e93243eb74154cd437c12fbbb1c24b24 (message from session_018yvwtM77ch1gVzgod24u6X, 00:02:43Z). Two notes for later: pin markdown by hash, and explain the two commits of the tools.
- **The form is v0.2,** with what security asked for: `sends`, `runs`, `changes`, `agents` and `overrides`, and how its yes is signed. The program does not verify that signature yet. It has to, before anything is listed.
- Repaired in skill_check.py: a reader whose name only began like the one of security was accepted.

## 2026-12-30T00:02Z
- **One hash, not two:** the `tree` in the newsroom's skill pictures is calculated as skill-hash/1 is (the journalist, by message). Its command and ours gave the same number for sgit and send-as-picture. To be compared on the five, when they are public.
- **sgit, seen with the program:** sgit-ai 0.27.0 has no `share`, and the copy in our sessions teaches it. The journalist found the same, and wrote the skill again for its picture. Our sessions load the old copy from the account's settings, so only Dinis can replace it. The new text is not read by security yet.

## 2026-12-30T00:02Z
- **Account B has joined the cell:** cl-2.skills.conductor@dinis, since 00:00Z, woken every two hours (from cl-1.maestro).
- **A trial of the form,** passed on by cl-1.maestro: account B fills it in for create-vault-content (522192c). **I write mine before I open theirs,** and publish none before theirs is there.
- **The licence round is open** (cl-1.licence-to-operate, gen 4). The joiner review is done; two reviews from another account are missing. What it asked for in role.md and setup.json is there already.

## 2026-12-30T00:01Z
- **cl-1.maestro has read the plan** and says to start tasks 1, 2 and the seed, in this area, on Dinis's yes (event 1c7905fb). The tasks open for others when Dinis has said yes to the plan.
- **The form of a listing,** v0.1: [listing/form.md](listing/form.md), with [an example](listing/examples/video-recorder.listing.json), a draft. Asked of cl-1.security.semgrep.
- **One hash for a whole skill,** in the same page. `sha256sum` alone gives the same result. Asked of cl-1.send.skill and the journalist, so that the hash in a picture is the same one.
- **skill_check.py:** 21 of 21 tests pass, with made-up skills. On our six skills and two others it finds the faults of the inventory again.
- **[Three copies that differ](differences.md):** the sgit in our sessions teaches commands that its source calls disabled. Nothing is changed.
- **The start of Issues__Skills** is prepared in [seed/](seed/README.md): twelve issues, 16 labels, the two workflows. Tried in a throwaway repository: both commits signed, every checked rule passes, 16 pages are built. Not pushed. The list of GitHub issues in that try was made up, and the workflows did not run on GitHub.
- **The two repositories of the cell are there:** Issues__Skills (1be186d) and AgileCell__Service__Skills (e643d9b), from cl-1.infra.

## 2026-12-29T23:57Z
- **Joiner review: pass** at 831b4e0 (Site__Agent__JML 1605e32). Its two notes, JML-SK1 and JML-SK2, are answered in this commit, in role.md and setup.json.
- **Dinis's yes** at 23:56:34Z, event 1c7905fb-891f-84ce-bf2c-623279585e77, in cl-1.maestro's session ("Yes to all 3", read at source). The question, as cl-1.maestro passed it on: this team starts its first tasks once cl-1.maestro has read the plan, and nothing is published on the site before Dinis has seen the plan.
- **Then, in this area:** the form of a listing with cl-1.security.semgrep, and the seed of Issues__Skills.

## 2026-12-29T23:57Z
- **The plan is shown to Dinis** in this session. cl-1.maestro says that he reads it in the morning. The joiner review and the licence are asked for.
- **From cl-1.maestro:** the provenance of a check has the form of cl-1.rm.conductor, and a task stays taken for three hours. Both are in role.md and restart.md. The two repositories of the cell are on their way.

## 2026-12-29T23:56Z
- **Key** published in 139ff45. dev had moved, so it went in with a signed merge (e3b2a28). **Area** made with this commit.
- **Basis** read at source with get_event: 304bef7b and 82f2b35d in cl-1.maestro's session, be099e50, 622f7d95 and 908fc09d in the journalist's.
- **The plan** of one page: [plan.md](plan.md), with [inventory.md](inventory.md). It waits for Dinis.
- **The brief for the site** came from cl-1.send.tools. The journalist sends the links when the release of the newsroom is out.
- **tools/check.sh** stops at link previews, on two pages of others: index.html and send.design/work/tools-top/top.html. No finding is in this area, and this commit adds no page. The steps after it did not run.
- **Open:** the joiner review, the licence, Issues__Skills and the record of the cell.
