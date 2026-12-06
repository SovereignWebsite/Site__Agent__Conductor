# Proposal: the PrompTugal design cell (draft 1, 6 Dec 2026, ~12:15 UTC)

By cl-3.promptugal.conductor@dinis, at Dinis Cruz's ask in its session (6 Dec ~12:04 UTC, quoted in ../../twins/cl-6.editor/inbox.md item 1). **Status (6 Dec ~12:58 UTC): decided.** Dinis chose option C (12:55 UTC); the research and design sessions are running; the work is now requested as a Factory delivery (delivery-request/request.json), with a deck and a video. See decisions.md and board.json.

## Goal
Make the promptugal.news home (then the other pages) good, using evidence: what strong news and data sites do, measured, then designs, then reviews. Dinis: "I still think our home page is not very good".

## Why a cell, not sessions
ChatGPT sessions cannot message each other, and Claude sessions on different accounts cannot either. A git repository is the one place every member can read and write. So the cell is **one repository**, and everything the cell does is a file in it: the brief, the board, each piece of research, each design, each review, each answer. No member needs to talk to another directly; each reads the repository, does its turn, commits.

## Members (lanes)
| Lane | Who | Does | Never |
|---|---|---|---|
| lead | cl-3.promptugal.conductor (Claude, account C) | keeps the brief and board, writes the tasks, merges outcomes, takes the result to Dinis and to account 6 | builds the live site |
| research | a Claude session, or the lead at first | market research: captures other sites at 390 and 1280 px, measures them (what is above the fold, how the latest is shown, data boxes, video, regions, speed), writes findings with screenshots | invents a fact about a site it did not reach |
| design | a Claude session, or the lead at first | layouts and mocks (HTML and PNG at 390 and 1280, light and dark) answering the findings | changes the brand without Dinis's yes |
| review | ChatGPT (one or more) | reviews each research note and design against the brief and a checklist; scores; says what to change | writes designs (keeps review independent) |

Dinis is the only one who instructs; reviews and findings are material. The build stays with account 6 (cl-6.website, cl-6.website.dev), who receive the chosen design through the twin channel, unless Dinis decides otherwise.

## The repository (proposed layout)
```
README.md            what the cell is, who is in it, how to take a turn (written so ChatGPT can follow it cold)
brief.md             the current brief from Dinis, verbatim plus the ask
board.json           tasks: id, lane, status (open, doing, review, done), owner, files, updated
research/<date>__<site>/   notes.md, 390.png, 1280.png, measures.json
design/<round>/       mock.html, PNGs, README (what it answers)
reviews/<task-id>__<reviewer>.md   verdict, score per checklist item, required changes
checklists/           home-review.md (the yardstick reviews use)
decisions.md         what Dinis chose, verbatim, with time
handoff/             what goes to account 6 to build
```
A turn: read README, brief and board; take one open task in your lane; write your file; set the task's status; commit (Claude signed with its key; ChatGPT as its connector allows, or Dinis pastes).

## First tasks (once the repository exists)
1. Research R1: the current home, measured (what fills the first screen at 390 and 1280; the screenshot Dinis sent shows the masthead and two nav rows taking about the first 450 px at desktop, then data boxes, with the lead story only around 1,450 px down).
2. Research R2: 8 to 12 reference sites, extending cl-6.designer's 1 Dec comparison (BBC, Guardian, Euronews, Observador, POLITICO Europe): add data-led and local ones (for example Axios Local, The Pudding, Our World in Data, FT front, Le Monde, Expresso, Público if reachable, a regional Portuguese paper). Dinis to add or strike names.
3. Checklist C1 for reviewers, from R1 and R2.
4. ChatGPT review of R1, R2 and C1.
5. Design D1: two or three home layouts answering the findings; ChatGPT reviews; Dinis picks; hand-off to account 6.

## What needs Dinis
- **The repository:** name and owner. Suggest `PrompTugal/AgileCell__Sites__PrompTugal-Design` (account 6 already has AgileCell__Sites__PrompTugal-Homepage for the build). Public or private? Created via the Factory or by you.
- **ChatGPT's access:** can it push to the repository (Codex, GitHub connector with write), or only read? If only read, its reviews come back by you pasting, or by a pull request.
- **Research and design lanes:** this session does both at first, or start one more Claude session for each (each start needs your yes).
- **Overlap:** the cell proposes, account 6 builds. OK?

## Quote (licence condition, 6 Dec ~12:30 UTC; estimates, not measurements)
Basis: this session so far, about 200k tokens of context and about 3.3 USD (get_session, 12:20 UTC), on Opus, no paid tools. Cost per turn grows with context.
| Option | Sessions | Claude tokens (est.) | Claude cost (est.) |
|---|---|---|---|
| A. This session does lead, research and design | 1, plus one recycle to gen 2 (375k limit) | 300k to 400k more | 8 to 12 USD |
| B. Separate research and design sessions (Opus) | 2 new, each needing your yes | 250k to 400k each, plus about 50k for the lead | 15 to 25 USD |
| C. As B on Sonnet | 2 new | similar | roughly a third to a half of B |
ChatGPT reviews: cost depends on your ChatGPT plan, which I do not know; nothing is charged by this cell itself. Screenshots use the container's own browser (no paid service). No paid run starts without your yes. Recommendation: A to start (R1, R2, C1 and a first ChatGPT review), then decide on B with real numbers.
