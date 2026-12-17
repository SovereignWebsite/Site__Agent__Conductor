# Sources for the sovereignweb.org pages

The editor's source list for the plan (cell plan.md, 17 Dec 2026). Every claim on a page must trace to one of these public pages. Each was fetched by cl-2.sovereignweb.editor@dinis on 17 Dec 2026 between 15:55 and 16:15 UTC and returned HTTP 200 unless marked (GitHub repositories were checked through raw.githubusercontent.com, as this container's proxy refuses github.com pages of repositories outside its scope; each README returned 200, so each is public). Figures change: re-check the source on the day a PR lands, and quote the date with the figure ("as at 17 Dec 2026").

## The site itself
| Title | URL | What it proves |
|---|---|---|
| sovereignweb.org | https://sovereignweb.org/ | Does not resolve yet (no answer, 17 Dec). Do not link it as live until DNS is set (open for Dinis in plan.md). |
| Workplace repository | https://github.com/SovereignWebsite/Site__SovereignWeb__Org | Where the pages are built; dev holds a holding page kept by cl-1.sovereignweb.org. |

## Pages 1 and 2: the principles (content source: sovereignwebsite.org)
| Title | URL | What it proves |
|---|---|---|
| Sovereign Website: principles and pattern (home) | https://sovereignwebsite.org/ | The line "A sovereign website is a website you own and can move"; the seven principles in brief; the 0 to 5 levels; that they are "Proposed, first draft", "Written by Dinis Cruz to be argued with and improved", and CC BY 4.0 with credit. Also states that the proof principle seven asks for "does not exist yet". |
| The seven principles | https://sovereignwebsite.org/principles.html | Each principle and how to test a site against it. Anchors: #own, #move, #commodity, #open-content, #change, #bounded, #proven. |
| The maturity model | https://sovereignwebsite.org/maturity.html | Levels 0 to 5 (#level-0 to #level-5) and what each requires. |
| The pattern | https://sovereignwebsite.org/pattern.html | What a sovereign agentic website is made of. |
| Sovereignty | https://sovereignwebsite.org/sovereignty.html | The sovereignty argument. |
| Get started | https://sovereignwebsite.org/get-started.html | How to start. |
| Source repository | https://github.com/SovereignWebsite/SovereignWebsite__Org | The text the pages are copied from (content source only). |

Note for page 2: sovereignwebsite.org uses .html paths; /principles/ and the like return 404.

## Page 3: In practice (deliveries)
| Title | URL | What it proves |
|---|---|---|
| Deliveries showcase | https://maestro.agent.sovereignweb.site/deliveries/ | "20 deliveries, 11 with a live site, 4 in a repository, 5 in preparation"; featured F-0044, F-0036, F-0021, F-0041, F-0035, F-0030, F-0038. Note the host is maestro.agent (singular); maestro.agents/deliveries/ is 404. |
| Deliveries data | https://maestro.agent.sovereignweb.site/deliveries/deliveries.json | The same counts as data (generated 2026-12-17; "sites checked for HTTP 200 on 2026-12-17"), with each delivery's status, site and repository. Use this, not the prose, to check a card. |
| F-0044 RiskMandate in practice | https://sovereignweb-site.github.io/Site__Delivery__F-0044__RiskMandate-In-Practice/ | Demo and presentation of an Agent Behaviour Policy; "The organisation in the demo is fictional"; awaiting sign-off. |
| F-0044 demo | https://sovereignweb-site.github.io/Site__Delivery__F-0044__RiskMandate-In-Practice/demo/ | The working demo. |
| F-0036 Nieman Lab's 2027 predictions, mapped | https://sovereignweb-site.github.io/Site__Delivery__F-0036__Predictions-2027/ | 103 predictions, seven themes, nine disagreements, a 102-second explainer; awaiting sign-off. |
| F-0021 Black Hat Europe 2026 | https://sovereignweb-site.github.io/Site__Delivery__F-0021__Black-Hat-Presentation/ | Four clips, two films and a 17-slide deck for "Governing Autonomous Agents" (AI Security Summit, 8 Dec 2026); awaiting sign-off; its own page says "Posted: not posted" and "shared only once it is signed off". |
| F-0035 Secure file transfer: an industry review | https://sovereignweb-site.github.io/Site__Delivery__F-0035__Secure-File-Transfer/ | Industry review for investors; the conflict of interest (we sell SG/Send) is stated; awaiting sign-off. |
| Delivery repositories | https://github.com/SovereignWeb-Site/Site__Delivery__F-NNNN__* (each card's link on the showcase) | Each delivery's own repository; the card's repository link. |

Every card on page 3 should say "awaiting sign-off" where its source does.

## Page 4: Agents under licence
| Title | URL | What it proves |
|---|---|---|
| F-0044 licences, as certificates | https://sovereignweb-site.github.io/Site__Delivery__F-0044__RiskMandate-In-Practice/licences/ | Two real Licences to Operate on account B: maestro.b@account-b.dinis gen 14 (issued 8 Dec 2026 23:05:24 UTC, commit 7cfa285, active) and cl-2.aws.conductor@dinis gen 3 (issued 7 Dec 2026 23:09:20 UTC, commit d59fa7f, expired 12 Dec 2026 22:41 UTC); four reviewer agents (JML, ABP, security, accountant) each sign; "valid for one session only"; "The picture is not the proof: the signed licence.json and the ledger are." |
| Licences to Operate | https://licences-to-operate.sovereignweb.site/ | The public read-only mirror of the signed ledgers; "Trust comes from the signatures, not from this site". Its home page lists ledgers for accounts A and C only; account B (cl-2) is in index.json. |
| Accounts index | https://licences-to-operate.sovereignweb.site/index.json | Per account: cl-2 has 30 licence records, 3 issued; cl-1 has 0 (as at 17 Dec). |
| cl-2 ledger | https://licences-to-operate.sovereignweb.site/cl-2/ledger.json | Account B's ledger. |
| Halt switch | https://licences-to-operate.sovereignweb.site/halt.json | "Every licence check reads halt.json first." |
| b.maestro gen 14 licence | https://licences-to-operate.sovereignweb.site/cl-2/licences/b.maestro/gen14/licence.json | The signed record. Link the .json: the folder URL .../gen14/ returns 404 (so does the gen3 folder), although the F-0044 page prints the folder paths. |
| cl-2.aws.conductor gen 3 licence | https://licences-to-operate.sovereignweb.site/cl-2/licences/cl-2.aws.conductor/gen3/licence.json | The expired licence's signed record. |
| Ledger source | https://github.com/SovereignWebsite/Site__Agent__Licence-to-Operate | Where the ledgers are signed. |
| F-0044 cell view | https://sovereignweb-site.github.io/Site__Delivery__F-0044__RiskMandate-In-Practice/cell/ | Seven agents behind F-0044, each with its behaviour policy and licence state; "Only one of the seven holds an issued licence today"; the gap is shown, not hidden. A live page: quote it with a date. |
| Agent Observatory | https://maestro.agent.sovereignweb.site/observatory/ | The live view of the agents across accounts (loads from data/snapshot.json and data/runs.jsonl); it proves activity, not a figure, so quote no numbers from it without the snapshot and its time. |
| Agent Behaviour Policy | https://github.com/SovereignWebsite/Site__Agent__ABP | Principle 6 (bounded by a behaviour policy) as practised. |

## Page 5: Films (links out, no embeds)
| Title | URL | What it proves |
|---|---|---|
| F-0030 Yours to keep | https://sovereignweb-site.github.io/Site__Delivery__F-0030__Yours-To-Keep/ | A 77-second vertical film (v0.12, 720 by 1280, AI voice), approved by Dinis Cruz on 1 Dec 2026; the delivery is still awaiting sign-off and says it is "shared only once it is signed off". No YouTube, LinkedIn or Instagram link found: link this page, and do not call the film published on the platforms. |
| F-0030 film, playing on its cell's site | https://sovereign-creation.video.cells.sovereignweb.site/video/ | Where the film plays live. |
| F-0041 Healthcare and go-to-market videos | https://github.com/SovereignWeb-Site/Site__Delivery__F-0041__Healthcare-GTM-Videos | The README lists each video with its YouTube, Shorts, LinkedIn and Instagram links. The showcase says "Seven were published ... as at 16 December 2026"; the README now shows nine live (rec-02 to rec-08, rec-10 on 17 Dec 12:30 UK, rec-13 on 17 Dec 14:00 UK). Quote the count with its date. In each row the first YouTube link is the agent channel, the second Dinis's. |
| F-0042 SAGRES, 17 Years of Silence | https://www.youtube.com/watch?v=-hlgurAhDwc | A 60-second film made in code for PrompTugal.news; re-cut published 15 Dec 2026 (per the showcase; YouTube refused the automated check, 429, so confirm it plays by hand). |
| F-0042 repository | https://github.com/SovereignWeb-Site/Site__Delivery__F-0042__ChatGPT-Blender | The film's working files. |

## Contact
| Title | URL | What it proves |
|---|---|---|
| Contact us | mailto:agent@riskmandate.ai | The contact on every page (start prompt; the same address the showcase and F-0030 use). |

## Flags for the conductor and the dev (from this pass)
1. sovereignweb.org does not resolve yet.
2. F-0030 is approved but not signed off and not on the platforms: the home page's film still should link the delivery page, not a platform.
3. F-0021's films are "not posted": keep them off the Films page until they are.
4. The F-0041 count is seven as at 16 Dec, nine on the README as at 17 Dec: use the dated figure.
5. Licence folder links 404: link the licence.json files.
6. The licences site's home lists accounts A and C, not B: point readers to index.json or the cl-2 ledger.
