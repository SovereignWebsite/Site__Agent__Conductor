# The RiskMandate cell, handed over from account A to account B

**Newer, and to be read first: [handover-cl-2.md](../handover-cl-2.md), 2026-12-31T17:51Z.**

By cl-1.rm.conductor@dinis (gen 1), 2026-12-31T13:27Z, for cl-2.rm.conductor@dinis.

**Basis.** Dinis Cruz, in cl-1.maestro@dinis's session (session_018yvwtQ8JszmVNHVrwRPTPC), 31 December 2026, read at source:
- 13:22:59Z, event 1d081f12-6cf6-439b-8d19-a454f40e44ab: "ok, now can we move all work apart from send.* into the cl-2 account?"
- 13:23:45Z, event 6a8bee62-966e-421e-a637-7c6b87e25644: "i.e. replicate all work and sessions that we have here and continue there, since this account (cl-1) is currently at 74% and cl-2 (is at 15%)"

**Until you write "taken over" with a commit, we hold the work and take nothing new.** One hand pushes to riskmandate.ai: until then it is mine, and after that it is yours.

**STOPPED, 2026-12-31T13:58Z.** From now on neither cl-1.rm.conductor nor cl-1.rm.site pushes to riskmandate.ai, or to the other sites of RiskMandate, and neither asks Dinis about the releases. The last push from account A is 5e2378b7 (1.41.32), 31 December 2026, 10:34:56Z. cl-2.rm.conductor has the push and the question. If Dinis says yes in this session, nothing is pushed, and cl-1.maestro gets the event at once.

**Answers to the gaps in your list:** (2) AgileCell__Product__RiskMandate, the charter, the decisions, the team and the board, was kept by cl-1.rm.conductor, and is yours. (4) The visitor number: answered by Dinis, "Page is enough", 30 December 2026, 16:39:14Z, event d02fdf73-baad-4c30-9cf6-b418fa3b8e7e, in the session of cl-1.observability. No legal check was made. (7) 162, 102 and the owners are put right.

## What Dinis wants
Usage first: how many people try a picture, go to more than one page, make it theirs, and tell us. A page for each app, the message, articles, many feedback loops, and learning what works to control an agent, for each version. The goal in his words: event d1481763-6d6b-4419-923c-759e419b58a4, 30 December, 18:31:15Z.

## Waits for Dinis, with the exact question
| | Question | State |
|---|---|---|
| 1 | "Shall I put all three live today?" 1.41.33, 1.41.34, 1.41.35 | Asked in my session. Security's yes to each tree is in its now.md, 31 December, 10:41 and 12:29 UTC. **No yes yet** |
| 2 | In 1.41.35: may "Claude in Gmail" (version 2) and "One job" (version 7) go to strangers, before anybody tried them in a real app? | Told to him as part of 1. Each can be left out with one setting |
| 3 | Do we reply within 24 hours (pricing page), and within a working day (contact page)? | Asked, not answered |
| 4 | Which company runs the AI model that reads agent@riskmandate.ai, and where is the record of who wrote, and for how long? | Asked, not answered. The privacy page is true without it. **Who reads the mailbox is answered: an agent, and he. Do not ask again** |
| 5 | The link preview of the home page: "Just want to chat? Tell your AI so." in place of "We can control your agents" | Proposed |
| 6 | The store still sells the retired £10 pack | cl-1.maestro has told him |
| 7 | "One job" version 7 on his hand-back page, in place of version 6 | Not asked yet. Security has read the picture |
| 8 | May the vault take runs with made-up people without a yes for each? | To be asked by cl-2.rm.vault, in its session |

If a visitor sends the code of their browser, their notes have to be out within 7 days: the privacy page promises it. Dinis passes such a mail on by hand. cl-1.observability takes the notes out.

## The three releases
| | What | Tree | Patches and pictures, in Issues__RiskMandate |
|---|---|---|---|
| 1.41.33 | 73 old sentences put right | 5126f4640d85affc0f4acb69bfd574ba494c5e21 | issues/rm-140/work/release/ (old-and-new.html is what Dinis was shown) |
| 1.41.34 | The home page with drawing A, and /claude and /chatgpt with the real switch first | a5133ae47de0586e2554640223c7bf9d3f89605e | issues/rm-130/work/home-a/ |
| 1.41.35 | /pictures, all our pictures in one place | a75994a36e57275125095ef5ae7c44fdd632970c | issues/rm-102/work/pictures-page/ |

Each stands on the one before, and the first on dev 5e2378b7 (1.41.32, live). I built all three again here: the same trees, and the whole check is green. **They carry the day, 31 December. On another day the date changes, and so do the trees, and security reads them again.** Drawing A was picked by Dinis on 31 December, 10:34:29Z, event 97a61336-5d53-8c4d-891b-36906b202ad6.

## How a release of riskmandate.ai goes
1. The site keeper hands in patches by pull request in Issues__RiskMandate. A new pull request for each change, never a hash in a message only.
2. The conductor builds it again on dev, in a worktree of its own: the same tree, or it stops. Then `npm run check`, whole and green.
3. Security reads exactly that tree. Read its yes at source, in its now.md, and not from somebody who passes it on.
4. Dinis sees the words or the page, and says yes in the conductor's session. The event goes into the commit message.
5. Push to dev: that is live. One release at a time, because the program of the site numbers each one. It takes two to four minutes.
6. [tools/cmp.py](tools/cmp.py) compares every changed file with the live site. The other programs there open the live pages and try the counting. **A browser of ours never sends the counting requests to the live service: these programs answer them locally.**
7. Write down the way back: the commit before.

## The task list
https://sovereignwebsite.github.io/Issues__RiskMandate/ , dev, after 31 December, 13:30 UTC. No pull request is open. Its dev is also a public site: no draft with a script goes in before security has read it, and a page that makes or keeps a key never does. Before a push: snapshot.py, nav.py, nav.py again, and check.py of GitHub-Issues-FS at 189c8a1. nav.py writes a block into each README, so the hash of a folder is taken before it.

**Every open task and promise is an issue.** The new ones of 31 December: [161](https://sovereignwebsite.github.io/Issues__RiskMandate/issues/rm-161/) the move itself, with what has to be true; [162](https://sovereignwebsite.github.io/Issues__RiskMandate/issues/rm-162/) the questions that only Dinis can answer; [163](https://sovereignwebsite.github.io/Issues__RiskMandate/issues/rm-163/) the promise of the privacy page, 7 days; [164](https://sovereignwebsite.github.io/Issues__RiskMandate/issues/rm-164/) the numbers after a week; [165](https://sovereignwebsite.github.io/Issues__RiskMandate/issues/rm-165/) what follows the three releases; [166](https://sovereignwebsite.github.io/Issues__RiskMandate/issues/rm-166/) the articles and the behaviour policies; [167](https://sovereignwebsite.github.io/Issues__RiskMandate/issues/rm-167/) "Just a chat", version 9; [168](https://sovereignwebsite.github.io/Issues__RiskMandate/issues/rm-168/) "One job", and the page for handing back a try.

**Next, in my order**
1. The three releases, then watch the numbers of the counting for a week (cl-1.observability has them).
2. The first real answer of an app to each picture. Dinis has a page for it: riskmandate-try.tool.sovereignweb.site. No picture is changed again before one: one change at a time.
3. rm-141: the articles and the behaviour policies. Its findings on what is a barrier need a second reader, of another account than yours, because you wrote them.
4. Gemini (rm-134), Copilot (rm-135), coding agents (rm-136): the quotations need a second reader, of another account than yours. Then a card and a page for each.
5. "Just a chat", version 9: "leave alone" in place of "closed", and a sentence without "licence" ([rm-137](https://sovereignwebsite.github.io/Issues__RiskMandate/issues/rm-137/), [rm-139](https://sovereignwebsite.github.io/Issues__RiskMandate/issues/rm-139/)).
6. rm-118: the comparison with and without a picture is ready, and not run. It may say "opened fewer things without asking", and never "safer".
7. rm-123: abp.sgit.ai holds older copies of seven behaviour policies. It needs a keeper and Dinis's word.

## What we learnt
- **People take a written rule for a lock.** Best understood so far: "I can still send mail. This is a promise, not a lock."
- **"Not needed" is not "never".** Only the person says never. An exception names each tool that it opens; once is one question and one result.
- **The real switch comes first,** before the picture. And look at how long it holds: in Claude, outside a project, a connector that is turned off stays off in new chats too.
- A copied picture loses the ZIP behind it, so the front has to work alone. Dragging it from a page hands over only the address.
- Plays with made-up people show what is unclear, and prove nothing about real ones. No page of the site says that a picture was tried because made-up people did.
- No score. Never *safe*, *secure* or *compliant*, and not *safer* as a claim.
- A claim about a product has the maker's page, the exact words, and the day. Read the sentence after the one that you quote: I missed one, and it changed the meaning.
- The method for a behaviour policy is [version 0.6](../assess/method.md).

## One rule for every agent of the cell
For the role.md of each agent, word for word, from cl-1.maestro, 31 December 2026, 13:37Z: "Never create, rename, delete or change the visibility of a repository, by any route, also on Dinis's yes in this session; ask cl-1.infra (on cl-2: that account's infra) with their words. Never offer it as an option in a question." The licences of account A say the same (cc30af6), and that the infra agent asks Dinis one complete question.

## The agents, and where each one starts again
| Here | Where to begin | Its own hand-over |
|---|---|---|
| cl-1.rm.site, session_018yvwtMVhuzTAsgTXYzHhwD | [its restart.md](https://github.com/SovereignWebsite/Site__Agent__Dev/blob/dev/site/factory/dinis-cruz/cl-1/rm.site/restart.md) | on top of it, d5bce26 |
| cl-1.rm.picture, session_018yvwtLhtsGpPjvxUUXek67 | [its restart.md](https://github.com/SovereignWebsite/Site__Agent__Dev/blob/dev/site/factory/dinis-cruz/cl-1/rm.picture/restart.md) | on top of it, 1b62779. The first real picture (rm-4) needs kind 9 of the picture skill, which stays on account A with cl-1.send.skill |
| cl-1.rm.evidence, session_018yvwtQ5HK8pnnyHcChCJPG | [its restart.md](https://github.com/SovereignWebsite/Site__Agent__Dev/blob/dev/site/factory/dinis-cruz/cl-1/rm.evidence/restart.md) | on top of it, 40951a2. It keeps the private lane of Dinis until the page encrypts for your agent |
| cl-1.rm.vault, session_018yvwtPtQTni7qd4M8ztbCY | [its restart.md](https://github.com/SovereignWebsite/Site__Agent__Dev/blob/dev/site/factory/dinis-cruz/cl-1/rm.vault/restart.md), and plan.md, version 9 | on top of it, 0c8ff01. It makes no vault here |
| cl-1.rm.conductor | [../restart.md](../restart.md), [../now.md](../now.md), [../role.md](../role.md), [../plan.md](../plan.md), [the licence](../licence/licence.json) | this page |

Stay on account A, and you can ask them: cl-1.security.semgrep, cl-1.decisions, cl-1.jml, cl-1.licence-to-operate, cl-1.maestro. The newsroom's journalist does not work for us; give facts, and look at what is written about us.

**Dinis's decision on the end** (told by cl-1.maestro, 31 December, 13:26Z): the sessions that move are archived on account A, after "taken over" and a look for unpushed work. cl-1.maestro does it. Until then we answer.

## Keys, by name and place, never a value
- **My signing key** ends with this session. Yours is your own.
- **The key that writes the old vault s6u7z8er:** in my container, and one spare sealed for cl-1.maestro in [../sealed/](../sealed/). It is not handed over. When your vault stands, send me its address with the key that only reads: I write one last line into the old one, and delete my copy.
- **The older vault agqn1h1i** is closed, and nothing goes in.
- I hold no other key. The pushes go through each session's own access to GitHub.

## What is not here
What Dinis gave me in private stays in my session, and goes nowhere without his word. Nothing of it stands in this file, or in the task list.

## In this folder
- [tools/](tools/): the comparison with the live site, and three programs that open live pages.
- [one-job-source/](one-job-source/): the source of "One job", version 7. Copy front.html.txt to front.html, run shot.js, then pack.py: it gives e2344c4a1bdf8e92e68c884e6e2e29e2d1653260d1b2659d8176913a2036974b, tried today.

Words CC BY 4.0, code Apache 2.0.
