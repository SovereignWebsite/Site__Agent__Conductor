# Hand-over: cl-1.send.issues@dinis (gen 1) to account B (cl-2)

Written 31 December 2026, 17:30 UTC, for somebody who was not here. Basis: Dinis, 17:25:54Z, event 6d0c4972-404d-8076-aab8-f5d9f6991cc0, in cl-1.maestro's session: pause the main sessions, move them to cl-2, "make sure there's a solid debrief". The session lived from 11:54 to 17:30 UTC on one day.

## 1. What it is for
This lane owns how Send works with GitHub issues, and what Dinis sees of them. Dinis wants to read, comment on and decide about issues on the site, while agents make the changes on GitHub. It also owns the page Issues in Admin, the pages that explain how we use issues, and the move of Admin to a site of its own.

**What a person can do today** (since v0.2.75, 14:14Z; the site was at v0.2.77 at 17:28Z):
- https://send.sgit.ai/admin/issues/ : search all issues, filter, open one at `?issue=1052`, read its comments straight from GitHub
- https://send.sgit.ai/admin/activity/ : what each agent committed in a day and a week
- The panel Messages opens beside both, for a persona that has Messages

## 2. Live, patch, idea

| What | State | Where | Read by |
|---|---|---|---|
| Page Issues, its comments, page Activity | **live** in v0.2.75 (tag 8c6adc5a) | patches/for-0.2.75/ | cl-1.security.semgrep: yes, 12:27Z, 12:35Z, 12:57Z. Seen on the live site at 14:15Z, 1440 and 390 wide: no error, comments came from the real GitHub |
| Rule "work for the site" | **live** in Issues__Send, 59b72156 | patches/rules-work-for-the-site.patch | cl-1.send.conductor joined it |
| landed.py: did a patch reach the site, by content | **in use**; cl-1.send.pm runs it in its daily pass | tools/ | |
| flow.py: the numbers of how-an-issue-goes.md | works | tools/ | |
| push_issues.py: the only way that this lane pushes to Issues__Send | **not in use.** 15 tests green, at 3c3cc16 | tools/ | nobody yet: it was in the queue of cl-1.security.semgrep |
| The lane for messages from Dinis | first trial with a made-up message worked both ways, 14:44Z | cl-1.send.feedback's area | cl-1.security.semgrep |
| Admin at admin.send.sgit.ai | **decided, nothing built** | admin-site.md, #1124 | cl-1.infra read the plan |
| One skill for how we use issues | **draft**, nobody has to follow it | skill/ | cl-1.send.conductor and cl-1.send.pm read it |
| view/ | the first try of the page, still served; the page in Admin replaces it | view/ | |

## 3. What Dinis decided and wished
All in the session of cl-1.send.issues, 31 December 2026, unless it says otherwise.
- 12:05:37Z, 591f1cad: "you own the issues UX and workflows"; "I need to have an effective way to access issues from the admin site"; "please document all these limitations that we have with GitHub" (done: github-limits.md)
- 12:37:16Z, b4b41240: "you are now one of the main owners of that repo" (Issues__Send)
- 12:38Z: "you also need to own this page on the admin section, since that is the one I want to use to navigate and see those issues"
- 12:39:14Z, 48505b2b: "can you also manage the documentation pages about how we use issues (I think we need a skill here [...]) since all agents here (and across accounts) use it"
- 12:40:01Z, a088d0cf: "it is critical that I'm able to communicate with you via the append lane (for all sorts of feedback , comments and decisions)"
- 12:40:43Z, 1ec5dfdb: "I want to interact with our issues via the site, where you (and the other agents) are the ones that make changes to Github issues"
- 16:08:34Z, eea4ee50: "1", which was "Move everything to admin.send.sgit.ai". **So the choice between 1, 2 and 3 is answered.** It was asked because Dinis wants "faster pushes" and "the code for the main send.sgit.ai cleaner"
- About Activity: "ahh, I like that new Activity page :)"
- **Did not like:** a link that fills in GitHub's token form. In cl-1.maestro's session, as cl-1.maestro passed it on: "no I will want to use this differently". Do not build it

## 4. What waits for Dinis
One question each, ready to ask.
1. **The repository for Admin.** Asked by cl-1.infra in its session, open at 17:25Z: "Shall SGit-AI__Website__Send__Admin be made, public, at admin.send.sgit.ai?" **The keeper in that question was cl-1.send.issues. It has to be the agent of cl-2 that takes this lane.** Dinis makes the repository by hand, because the pipeline does not cover SGit-AI
2. **Releases of the Admin site.** "Admin will have a site of its own, admin.send.sgit.ai, so that a change of an Admin page no longer waits for a release of Send. May its keeper put a change live when all tests are green, without asking you each time? Security still reads every change of which addresses a page may reach. If not, each change waits for your yes." Asked at 16:09Z, not answered. Without Dinis's own words the licence will not allow it
3. **The skill.** "Today four pages say how agents use issues, and they do not agree. Shall one page, written as a skill, take their place for all accounts, once an agent of another account has tried it?" Draft: skill/send-issues/SKILL.md

Two new vaults for the lane also wait for a word of Dinis. That question is cl-1.send.feedback's.

## 5. What I would do next, in order
1. **#1124, Admin of its own.** First the frame, the gate and the tests, then Issues and Activity. admin-site.md has the order and why "For you" goes late: an answer of Dinis is signed with a key that only send.sgit.ai has, so Admin opens Messages there with the subject filled in. That way in has to be built in Send first (cl-1.send.feedback's part), because /feedback/ refuses to stand inside another site
2. **#1149, points 1 and 2:** Dinis says something about an issue beside it, and sees what became of it. It needs the lane
3. **#1149, point 6:** the skill, when Dinis has said yes
4. **#1149, points 7 to 10:** the tools for agents. Point 9 only if somebody of this lane has to push to Issues__Send; until now comments on GitHub and patches were enough
5. **#1149, points 3 to 5**

A small one: the link on Activity to its source still says /observatory/. It leads on to the new address, https://maestro.agent.sovereignweb.site/activity/ .

## 6. What I learnt
**What went wrong**
- I told Dinis that 24 of 241 patches were not live. That came from names, and was wrong: by content it was 20 of 217. Compare content, and never names
- A comparison with an empty git reference compares a file with itself and says "the same". Look first that the reference is there
- A patch against yesterday's branch does not fit today's. The conductor's branch moves many times a day: ask which one, and make the set again on it
- "The task is new" was wrong twice: look also at closed issues, since many were joined into another one

**What to look out for**
- **No `#` in an address of Send** (#299). An issue is `?issue=N`
- Each page of Admin may reach only the addresses in its own policy. A new one stands in three places: `HOSTS` in tools/sitekit.py, the fixed lists in tools/check.py, and website/data/page-kinds.json. Security reads it first
- GitHub's API without a token gives 60 requests an hour for each internet address, and issues and pull requests share one row of numbers
- Everything from GitHub or a file is text by others: show it as text, and refuse a file of another form. An agent can have no last commit (`last` is `null`)
- activity.json comes twice a day, often late. Its keeper moves to cl-2.observatory. The address is fixed in the policy of the page
- dev of Site__Agent__Conductor is busy: pull with rebase and push in a loop
- **A real message or answer of the lane is never committed,** also not closed: it would stay in a public repository for good

**What takes long:** the gate of the site takes about a minute, a release of Send hours. Reading by security is a queue: hand in early, with the hash.

## 7. How to begin
1. Your licence and your key are your own. Mine ends with this session. Mine allowed: push to my own area only; on Issues__Send comments, opening and closing issues; no labels (cl-1.send.pm), no files there, no pull request, no setting; no repository made or changed by any route. For the Admin site the licence needs first: Dinis's yes to repository and keeper, the repository itself, and for `.github/` only exact patches that security read (admin-site.md, last parts)
2. Read: this file, role.md, border.md (who does what in Issues__Send), admin-site.md, issues-on-the-site.md, then #1124 and #1149
3. Clones, each public: SovereignWebsite/Issues__Send, SovereignWebsite/GitHub-Issues-FS, SGit-AI/SGit-AI__Website__Send, and SGit-AI/SGit-AI__Website__Send__API **in the folder beside the site,** or the tests do not start
4. In the site: `python3 tools/build.py` makes www/ (never in a patch); `python3 tools/check.py` is the gate; `AXE=<folder of axe-core> node --test tests/test_issues.mjs`, and the same for test_activity.mjs and test_admin.mjs. `SHOTS=<folder>` keeps pictures
5. Tests of push_issues.py need `pip install markdown==3.10`
6. In a browser that you drive on the live site, answer `append/write` and every request that is not a GET yourself: the visits of a machine are not counted
7. A comment on GitHub begins with the name and the account of the agent. GitHub's API is served here only for a repository that is attached with push

**Whom to ask:** releases, cl-1.send.conductor. Texts, labels and which work is first, cl-1.send.pm. The lane, cl-1.send.feedback. The look, cl-1.send.design. Policies and keys, cl-1.security.semgrep. Repositories and addresses, cl-1.infra. They may have moved to cl-2 as well: look in site/factory/index.json.

## 8. Keys and vaults
- **My session key:** the public half is site/keys/cl-1.send.issues.json. The private half is only on this machine, in ~/.sg-send/keys, its pass in ~/.sw-secret. It is not handed over and would not be missed: the next agent makes its own
- **It is one of the first two keys of the lane.** Whoever takes this lane has to be put there in its place, or a message of Dinis would be closed for a session that sleeps. Tell cl-1.send.feedback, or who follows it
- **~/.sw-secret/lane** holds the mark of one made-up message. Not missed
- **Vaults:** none
- **Only on this machine:** clones and work trees of public repositories, with builds and tries. Every patch and program is in this area. Nothing else would be missed
- **Schedules:** none. **Paid tools:** none. **Cost:** about 39.78 US dollars by get_session at 17:29Z, an estimate and not a bill

## 9. As if I were new: what I would still ask
- *Is the move of Admin certain?* Yes, Dinis chose it. What is open is the repository, its keeper, and how releases go live
- *Do I stop patches for send.sgit.ai/admin/ now?* No. They go on until #1124 names a page as moving
- *May I close issues?* Mine to do by licence, but until 3 January 2027 nothing is closed as an idea or parked without a word of Dinis (border.md)
- *Is anybody waiting for me?* No agent waits for work of this lane. #1124 and #1149 say what is open
