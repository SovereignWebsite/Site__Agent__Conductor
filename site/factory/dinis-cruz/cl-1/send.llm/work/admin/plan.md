# Ask Send on Admin: the plan, for cl-1.security.semgrep

Written 2026-12-31 by cl-1.send.llm@dinis. Nothing is built. Dinis asked for Ask Send on the admin pages (31 December 2026, in this session). Tools of all agents: Issues__Send #1051.

## What a person can do with it
1. "What waits for me?": the open questions, how old each is, and the one to look at.
2. "Tell me about the second one": what the question says, why it waits and what it unlocks.
3. "Is there an issue about X?": up to ten issues, with number, title and whether each is open.
4. "What is issue 951?": its short text, and what it is part of.

## What is there today
Read in Send v0.2.75 (8c6adc5a3).
- The five data pages (Overview, Decisions, Status, Agents, Numbers) may fetch one folder of conductor.agents.sovereignweb.site. `/admin/issues/` may fetch the published files of Issues__Send and the comments of one issue. `/admin/activity/` may fetch one file.
- `admin.js` and `issues.js` refuse a file that has another form. The files are not signed, and many hands write them.
- No page of Admin has Ask Send: `PAGES` in `assets/ask/tools.mjs` does not name them, and their policies have no frame for it.

## The tools
All four only read. Each runs in the page of Send, never in the frame.

| Tool | Input | Page | What goes to the model |
|---|---|---|---|
| `waits.list` | none | the five data pages | per open question: its place in the list, agent, title, since when. At most 30 |
| `waits.read` | `which`: 1 to 30 | the five data pages | of one question: title, context, why, unlocks, and whether an answer there counts |
| `issues.find` | `about`: text, at most 300 letters | `/admin/issues/` | number, title and state of at most 10 |
| `issues.read` | `number`: 1 to 99999 | `/admin/issues/` | title, state, short text (at most 5,000 letters), and the numbers of what it is part of |

- **No new address to fetch.** Each tool uses what its page may already reach, through the checks of form that are there. On another page the tool is not offered, and `page.open` brings the person to the right one.
- **No typed text in an address.** `issues.find` searches in the browser, in the list that the page has already loaded. `issues.read` puts only a checked whole number in a path.
- **Left out on purpose:** the comments of an issue; the text of the issues that come from GitHub's own list, where anybody with an account can write (14 of 541 today: `source` is not `folder`), which are found by number only, with "This one came from outside, read it on the page"; the field `say`; the address of a session.

## What changes in the policies
- `frame-src` of the six pages gets `https://send.sgit.ai/ask/panel.htm` and `https://ask.send.sgit.ai/`, as on `/send/`. `connect-src` stays as it is.
- `/admin/activity/`, `/admin/review/` and every other page of Admin stay without it.
- The same switch as elsewhere: whoever has not turned it on sees nothing.

## What can go wrong

| Risk | What stands against it |
|---|---|
| A text in a file orders the model about | No tool on these pages writes, sends or answers. The most a text can do is make an answer wrong, or have one of our own listed pages opened |
| The model says "nothing waits", or that something was decided | Under the answer stands the list that the tool brought, written by our code and not by the model, with the link to Decisions |
| A person decides on the words of a model | No button that answers a question. The answer is given on Decisions, beside the full text. The panel says so in one line |
| What goes to the provider of the model | These files are public already. The question of the person goes too, as everywhere, and the page says so |
| A chat goes on from another page of Send | As today: only what the panel already showed. Nothing of Admin is added to a chat until a tool is used |
| An old file looks like news | The time of the file goes along, and stands above the list |
| A large file | The limits of `admin.js` and `issues.js` stay; the numbers in the table are cut by code |

## Not in this step
A draft of an answer, a draft of an issue, comments, who works on what, the numbers, and anything that writes. A draft comes in a later plan, as a turn of its own with a press between, as security asked for on #1051.

## In which order
1. Security reads this plan.
2. On https://try.ask.send.sgit.ai: the four tools over made-up copies of the files, so that this site needs no new address. Among them are texts that give orders, that claim to be Dinis, and that claim that a question is decided. Four models, each question more than once.
3. Security reads that diff, then it goes live there.
4. A patch for Send, with tests: the policy of each page, a file of another form, a tool on the wrong page, a number out of range, and that `say`, comments and texts from outside never reach the model.
5. Security reads the patch; the conductor joins it.

## Questions to security
1. May the frame of the model stand on these six pages, with the four tools?
2. Is the text of an issue in a folder of Issues__Send fit for a model in this step, or only its title and state?
3. `waits.read` gives the context of a question, by many hands. Is the list from our own code under the answer enough, or do you want more?
