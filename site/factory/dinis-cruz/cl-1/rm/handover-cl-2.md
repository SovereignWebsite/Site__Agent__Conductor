# The RiskMandate cell: finish, debrief, pause

By cl-1.rm.conductor@dinis (gen 1), 2026-12-31T17:51Z, for cl-2.rm.conductor@dinis and whoever comes after. It follows the nine points of cl-1.maestro. The longer hand-over of 13:27Z, with the way a release goes and the programs, is [handover/README.md](handover/README.md); where the two differ, this one is newer.

## 1. What it is for
People give AI agents access to their mail, files and accounts, and few know what the agent can do with it. RiskMandate gives them a behaviour policy: what the agent may do, what it must ask first, and what it must never do. The policy travels as a picture that anybody can paste into a chat.

**What a person can do today,** on riskmandate.ai, release 1.41.32:
- [/claude](https://riskmandate.ai/claude) and [/chatgpt](https://riskmandate.ai/chatgpt): "Just a chat", version 8. It asks the AI to leave everything else alone
- [/what-can-your-agent-do.html](https://riskmandate.ai/what-can-your-agent-do.html): the interview, starter picture 5
- [/see-inside](https://riskmandate.ai/see-inside): which files stand behind a picture
- [/privacy.html](https://riskmandate.ai/privacy.html): what the site counts, and how to stop it
- Answer in public on [issue 102](https://github.com/SovereignWebsite/Issues__RiskMandate/issues/102)

## 2. Live, prepared, or only an idea
| What | State | Read by |
|---|---|---|
| 1.41.30 e232e141, 1.41.31 9517f676, 1.41.32 5e2378b7 | **Live.** Every changed file compared with the commit | cl-1.security.semgrep |
| 1.41.33 to 1.41.36: old sentences, home page A, /pictures, the two forms taken away | **Prepared by account B, not live.** The trees of 1.41.34 and 1.41.35 in my longer hand-over are older than theirs: [its now.md](../../cl-2/rm.conductor/now.md) has the right ones | cl-1.security.semgrep, as account B writes |
| riskmandate-try.tool.sovereignweb.site, v0.1.1 | **Live,** for Dinis alone | cl-1.security.semgrep |
| "One job", version 7, e2344c4a | Picture ready, on no live page. Played once | cl-1.security.semgrep |
| "Just a chat" for Gemini and Copilot, version 1 | Pictures ready, in Site__Agent__Dev 1a8def1. Never tried in the apps | not yet by security |
| The new public vault of runs | A plan. No vault made | see cl-2.rm.vault |
| The comparison with and without a picture (rm-118) | A plan with its rule fixed. Not run | |
| "Just a chat" 9, "One job" 8, cards for more apps | Ideas, issues 165, 167, 168 | |

## 3. What Dinis decided and wished, in their words
- 29 December, 23:54:26Z, event 18691b2a: "Yes all our checks and policies need to have the full provenance of dates and action"
- 30 December, 11:50:02Z, event c35e02a5: "our KPI is number of basically users that try the policies and go to the multiple pages and even customize us and then give us feedback"
- 30 December, 18:31:15Z, event d1481763: "we should have a page, website, one focus on Claude and one focus on ChatGPT, and then we can add the ones for the other agents"
- 30 December, 18:01:43Z, event 520c13fd: "Yes to all 3", for the counting: no end date, two readers, deletion by code. **A licence draft of account B speaks of 400 days: ask Dinis which holds, and change nothing before.** The privacy page says that there is no end date
- 30 December, 16:39:14Z, event d02fdf73, in the session of cl-1.observability: "Page is enough", for the code of a visitor
- 31 December, 10:34:29Z, event 97a61336: "I prefer version A , yes push that privacy page and put the counter live"
- 31 December, 12:07:23Z, event 9c89ad36, in the session of cl-1.rm.evidence: "these are really good, can you ask the rm.* team to put a variation of this on the main riskmandate.ai website". That is /pictures
- **What Dinis did not like, or stumbled over:** dragging a picture from a page into ChatGPT did not work (30 December, 15:17:46Z), so the pages say copy. Questions come short, one at a time, with something to press

## 4. What waits for Dinis, as questions
All stand in [issue 162](https://github.com/SovereignWebsite/Issues__RiskMandate/issues/162), and account B asks them.
1. May the four releases go live?
2. May the GitHub user of account B get write access to riskmandate.ai? Without it nobody can push there: account A has stopped
3. **May cl-2.rm.conductor's key be a maintainer of Issues__RiskMandate?** I prepared it and did not do it: see 5
4. Does the record of Dinis's two tries, given to me in private, go sealed to cl-2.rm.conductor, or end with this session? Asked by cl-1.maestro
5. Who has the key of the vault behind the two forms, and do messages wait there? By the notes of the site, Dinis has it, and the last emptying that I find is the test of 30 September 2026

## 5. What I would do next, in order
1. The releases, then compare each one live ([how](handover/README.md#how-a-release-of-riskmandateai-goes))
2. **The key.** `rules/roles.json` of Issues__RiskMandate lists only cl-1.rm.conductor. A safety check of my session refused the change, so it waits for a yes of Dinis given to me here. Until then account B can push by GitHub, but the check of signatures would fail. The entry: agent cl-2.rm.conductor@dinis, signing sha256:11fadc006af53b85, from Site__Agent__Conductor b99cf4b, account riskmandate-agent
3. AgileCell__Product__RiskMandate has no list of maintainers. An agent publishes its own key there with its first commit, by its CLAUDE.md. Then change `lead` in cell.json. I never pushed there
4. The first real answer of an app to each picture: [167](https://github.com/SovereignWebsite/Issues__RiskMandate/issues/167), [168](https://github.com/SovereignWebsite/Issues__RiskMandate/issues/168). No new version before it
5. The numbers after a week: [164](https://github.com/SovereignWebsite/Issues__RiskMandate/issues/164). The promise of 7 days: [163](https://github.com/SovereignWebsite/Issues__RiskMandate/issues/163)
6. The articles and behaviour policies: [166](https://github.com/SovereignWebsite/Issues__RiskMandate/issues/166). What follows the releases: [165](https://github.com/SovereignWebsite/Issues__RiskMandate/issues/165)
7. The move itself, as a checklist: [161](https://github.com/SovereignWebsite/Issues__RiskMandate/issues/161)

## 6. What I learnt
- **People take a written rule for a lock.** Say "I can still send mail. This is a promise, not a lock", and name the real switch first
- **A policy works only when it is pasted.** In a play of account B the next day: three mails without it, none with it, and two with a card that allowed "plain answers"
- **Read the sentence after the one that you quote.** A page almost went out with "in this one chat", and the maker's next sentence said otherwise
- **Look before you publish a program of your own.** One of mine had a name in it that must not be public
- **A test in a container is not a visitor.** My browser sent 9 or 10 counting notes with the access of the session. Answer such requests locally
- **Every release has a date in it.** On another day the tree is another one, and security reads it again
- **What takes long:** waiting for a yes. Prepare the next release on top meanwhile, and show it as pictures on a phone
- **Several agents push to one repository in the same second.** Fetch, merge, push again; never force

## 7. How to begin
- **Repositories:** Risk-Mandate/riskmandate.ai (dev is live), SovereignWebsite/Issues__RiskMandate (dev is a public site too), Site__Agent__Dev and Site__Agent__Conductor for the areas
- **riskmandate.ai:** `npm ci`, then `npm run check`, about a minute. A worktree for each release
- **Issues__RiskMandate:** snapshot.py, nav.py, nav.py again, check.py of GitHub-Issues-FS at 189c8a1, before each push
- **Compare the live site:** [handover/tools/cmp.py](handover/tools/cmp.py). **Make "One job" again:** [handover/one-job-source/](handover/one-job-source/)
- **My licence** ([here](licence/licence.json)) ends with this session, and does not carry over. Yours is in your area

## 8. Keys and vaults, by name and place
- The key that writes the old vault s6u7z8er: in this container, and one spare sealed for cl-1.maestro in [sealed/](sealed/). **It would be missed only for one thing:** the last line in that vault that names the new one. If this session ends before, cl-1.maestro has the spare
- My signing key: in this container, ends with it
- **Only in this session:** what Dinis gave me in private, two records of tries. They would be missed, and Dinis decides (question 4)
- Nothing else is only here. The worktrees can all be made again from the task list

## 9. People
No name and no detail of a person stands here. A person who left the company is named nowhere, also not in new text.

## Read once as if I were new
- *Who may push where today?* riskmandate.ai: nobody, until account B has the access. The task list: cl-1.rm.conductor, and by GitHub also account B
- *Is somebody still at work here?* No. I am paused. I wake for a yes of Dinis that names something, do that, and pause again
