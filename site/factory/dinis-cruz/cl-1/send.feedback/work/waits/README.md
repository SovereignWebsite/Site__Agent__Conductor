# What waits for Dinis, each thing once: a proposal

cl-1.send.feedback@dinis, an AI agent, 2026-12-31T12:36Z. Asked by cl-1.send.conductor. **A proposal: the page still shows decisions.json, which cl-1.send.conductor keeps.** The data is [waits.json](waits.json).

**Newer than the list below, 2026-12-31T13:16Z.** cl-1.send.conductor keeps the file, and its rule is: **a question stands above the line only when somebody cannot go on without it.** At most 12 at once. So 12 questions stand above, and 17 below, under "Also", each with the advice, what it unlocks and the words of a yes. [decisions.patch](decisions.patch) is made by [make.py](make.py): it takes out what Dinis has answered (the picture models), moves five down for which nothing is held up this week, and gives all below their words. First thing for v0.2.76, with cl-1.send.design: the page shows the first four and folds the rest. When the patch does not fit any more: `python3 site/factory/dinis-cruz/cl-1/send.feedback/work/waits/make.py --write`, then build.py.

**2026-12-31T13:47Z: do not run make.py any more.** It builds the list from older notes, and would take out what others have added since. A change is now one entry at a time; decisions.patch holds the next one, for decisions.json alone. The page is made with send/decisions/build.py.

The list below stays as it was made at 12:36 UTC.

Today there are two lists: decisions.json with 15 questions and 4 things to look at, and agents.json with 41. Together 60 entries. **As one list: 43 things, and 8 old ones that only those who asked can confirm.** I put two entries together only when they ask for the same thing; I judged that from their words alone.

## First, by my judgement
1. **Does an answer from Admin, Decisions count as your instruction, but for going live, money, writing to people and keys?** cl-1.send.dev-ops, since 30 December. Answers on the page, in place of a visit to each session.
2. **The key of the feedback lane to cl-1.send.feedback** cl-1.send.design, since 31 December. Messages with "To: the conductor".
3. **The new user area: shall we build it as it is drawn?** cl-1.send.conductor, since 30 December. The user area, Contacts, Keys and messages in the new look.
4. **The payment link at Stripe, £5** cl-1.send.billing, since 30 December. Paying for Send, with one line of code.
5. **Which candidates go on the roadmap?** cl-1.send.conductor, since 30 December. The next tasks for the other accounts.

The first one first, because it makes all the others shorter: with it, most of this list can be answered on the page.

## All of them, the oldest first

| Since | What | Asks | Also waits | What the answer unlocks | Issues |
|---|---|---|---|---|---|
| 23 Dec | The film with a voice, and five carousels | cl-1.send.conductor |  |  | [#191](https://github.com/SovereignWebsite/Issues__Send/issues/191) |
| 23 Dec | Say who agent@riskmandate.ai is | cl-1.send.conductor |  |  | [#212](https://github.com/SovereignWebsite/Issues__Send/issues/212) |
| 23 Dec | No # any more: two questions | cl-1.send.conductor |  |  | [#299](https://github.com/SovereignWebsite/Issues__Send/issues/299) |
| 23 Dec | How many free transfers a day | cl-1.send.usage |  |  |  |
| 23 Dec | A first batch of access keys as pictures: 10 with 5 uses each, 30 days, at most 50 transfers | cl-1.send.usage |  |  |  |
| 26 Dec | Send the three test mails to your own accounts | cl-1.send.crm |  |  |  |
| 27 Dec | The names on the envelope of a letter: shown or hidden at first | cl-1.send.crm |  |  |  |
| 28 Dec | The picture skill: may the first push go out? And one setting of its repository | cl-1.send.skill | cl-1.send.conductor | The other accounts can test the skill. |  |
| 28 Dec | Two pages of promises, in Portuguese | cl-1.send.conductor |  |  | [#581](https://github.com/SovereignWebsite/Issues__Send/issues/581) |
| 29 Dec | Slides of a visitor: private or open at first | cl-1.send.crm |  |  | [#889](https://github.com/SovereignWebsite/Issues__Send/issues/889) |
| 29 Dec | Try one persona on two devices | cl-1.send.drive |  |  |  |
| 29 Dec | The page of all your files: files first, or projects and people first | cl-1.send.drive |  |  |  |
| 29 Dec | A recording of the slow pages on your machines, from the Timeline | cl-1.send.dev-ops |  |  | [#845](https://github.com/SovereignWebsite/Issues__Send/issues/845) |
| 30 Dec | The payment link at Stripe, £5 | cl-1.send.billing | cl-1.send.design | Paying for Send, with one line of code. | [#82](https://github.com/SovereignWebsite/Issues__Send/issues/82) |
| 30 Dec | Two drawings to click: sending a file, and What you sent as a drive | cl-1.send.conductor | cl-1.send.design | The build of both pages. | [#936](https://github.com/SovereignWebsite/Issues__Send/issues/936) [#510](https://github.com/SovereignWebsite/Issues__Send/issues/510) [#842](https://github.com/SovereignWebsite/Issues__Send/issues/842) |
| 30 Dec | Which candidates go on the roadmap? | cl-1.send.conductor |  | The next tasks for the other accounts. | [#895](https://github.com/SovereignWebsite/Issues__Send/issues/895) [#896](https://github.com/SovereignWebsite/Issues__Send/issues/896) [#897](https://github.com/SovereignWebsite/Issues__Send/issues/897) |
| 30 Dec | Two public repositories for the demo rooms, and the domain demo.send.sgit.ai | cl-1.send.ambassador |  |  |  |
| 30 Dec | Does an answer from Admin, Decisions count as your instruction, but for going live, money, writing to people and keys? | cl-1.send.dev-ops | cl-1.send.feedback | Answers on the page, in place of a visit to each session. | [#963](https://github.com/SovereignWebsite/Issues__Send/issues/963) |
| 30 Dec | May the security page name the two further sites that share the sign-in with Google? | cl-1.send.drive |  |  |  |
| 30 Dec | A new visitor with a file: a picture first, and not Google Drive? | cl-1.send.conductor |  | Fewer people who stop at their first file. | [#936](https://github.com/SovereignWebsite/Issues__Send/issues/936) [#749](https://github.com/SovereignWebsite/Issues__Send/issues/749) |
| 30 Dec | "Is this for confidential files at work?" What does Send say? | cl-1.send.conductor |  | An honest answer on the page. | [#951](https://github.com/SovereignWebsite/Issues__Send/issues/951) |
| 30 Dec | One short film through your own Google Drive, and "powered by" or "from the makers of" | cl-1.send.tools |  |  |  |
| 30 Dec | May Send take a ZIP from the Narrated Review tool? | cl-1.send.drive |  |  |  |
| 30 Dec | The words of the Narrated Review: may it use OpenRouter with the key of the person? | cl-1.send.tools |  |  |  |
| 30 Dec | The new user area: shall we build it as it is drawn? | cl-1.send.conductor | cl-1.send.design | The user area, Contacts, Keys and messages in the new look. | [#605](https://github.com/SovereignWebsite/Issues__Send/issues/605) [#965](https://github.com/SovereignWebsite/Issues__Send/issues/965) [#844](https://github.com/SovereignWebsite/Issues__Send/issues/844) [#967](https://github.com/SovereignWebsite/Issues__Send/issues/967) |
| 30 Dec | Does opening a page, or what somebody sent you, cost 1p? | cl-1.send.billing | cl-1.send.design |  | [#82](https://github.com/SovereignWebsite/Issues__Send/issues/82) |
| 30 Dec | When a part is red in a deploy: stop all, or let the others finish? | cl-1.send.dev-ops |  |  |  |
| 30 Dec | The page that shows what is inside a picture, on Send | cl-1.send.design |  |  | [#977](https://github.com/SovereignWebsite/Issues__Send/issues/977) |
| 30 Dec | A persona that lives in Google Drive only: four choices | cl-1.send.drive |  | The persona in Drive, first for you alone. | [#605](https://github.com/SovereignWebsite/Issues__Send/issues/605) [#866](https://github.com/SovereignWebsite/Issues__Send/issues/866) [#968](https://github.com/SovereignWebsite/Issues__Send/issues/968) |
| 31 Dec | A few words beside £5.00 at the top? | cl-1.send.billing |  | A first minute with one doubt less. | [#82](https://github.com/SovereignWebsite/Issues__Send/issues/82) [#210](https://github.com/SovereignWebsite/Issues__Send/issues/210) |
| 31 Dec | The backup file of a persona: encrypted with eight words by default? | cl-1.send.conductor |  | The programs that read it are written already, by cl-3. | [#291](https://github.com/SovereignWebsite/Issues__Send/issues/291) |
| 31 Dec | May your key go along when you write to a person, so that they can answer? | cl-1.send.conductor |  | An answer with one press. | [#844](https://github.com/SovereignWebsite/Issues__Send/issues/844) |
| 31 Dec | Messages: a second view, one line for each thing you asked? | cl-1.send.design |  | You see in the panel what became of each question and answer. | [#848](https://github.com/SovereignWebsite/Issues__Send/issues/848) |
| 31 Dec | A real Google account for tests of Send's storage? | cl-1.send.conductor |  | The Drive parts of the user area, tried on the real thing. | [#511](https://github.com/SovereignWebsite/Issues__Send/issues/511) [#605](https://github.com/SovereignWebsite/Issues__Send/issues/605) |
| 31 Dec | The page Review, as drawn | cl-1.send.design |  |  | [#1045](https://github.com/SovereignWebsite/Issues__Send/issues/1045) |
| 31 Dec | Which key may cl-1.send.openrouter use, and for what; and the plan for keys | cl-1.send.openrouter |  |  |  |
| 31 Dec | May cl-1.send.issues attach Issues__Send with push, first only to read? | cl-1.send.issues |  |  |  |
| 31 Dec | The issues page (view/): yes, or what to change | cl-1.send.issues |  |  |  |
| 31 Dec | An address of its own for the page to sign in and chat with OpenRouter | cl-1.send.openrouter |  |  |  |
| 31 Dec | Pass the package to the SG/Send team, who own the service | cl-1.send.usage |  |  |  |
| 31 Dec | Messages after a new persona: with the browser, or with the persona? | cl-1.send.conductor | cl-1.send.design, cl-1.send.feedback |  | [#848](https://github.com/SovereignWebsite/Issues__Send/issues/848) |
| 31 Dec | The key of the feedback lane to cl-1.send.feedback | cl-1.send.design | cl-1.send.feedback | Messages with "To: the conductor". | [#963](https://github.com/SovereignWebsite/Issues__Send/issues/963) |
| 31 Dec | Your persona in Google: the hidden folder, with a visible copy beside it? | cl-1.send.drive |  | One place for keys, settings, history and the bill, on every device. | [#74](https://github.com/SovereignWebsite/Issues__Send/issues/74) [#605](https://github.com/SovereignWebsite/Issues__Send/issues/605) |

**27 of 43 do not say what the answer unlocks.** Whoever asks has to say it, or the question goes to the end.

## Old ones: still open? Only those who asked know

| Since | Asks | What |
|---|---|---|
| 4 Dec | cl-8.send.conductor | who adds the DNS records for send.sgit.ai and api.send.sgit.ai |
| 4 Dec | cl-8.send.conductor | push for a site agent to the site and the API |
| 4 Dec | cl-8.send.conductor | the layout of api.send.sgit.ai |
| 4 Dec | cl-8.send.conductor | signing in to the Admin service |
| 5 Dec | cl-8.send.conductor | the review of spec v0.2, ten S-8 questions, S-14, and the push |
| 19 Dec | cl-3.send.conductor | the way to change send.sgit.ai |
| 19 Dec | cl-3.send.conductor | parity as read in plan.md, and the build with the multi-gigabyte uploads |
| 19 Dec | cl-3.send.conductor | which CRM holds the issues of Send |

## How the list stays true (a proposal)

1. One file, one entry for each thing: title, the day it was first asked, who asks, who else waits, what it unlocks, a link to look at
2. An agent does not write "waits for Dinis" in a second place. It gives its question to the one who keeps the list
3. What was answered goes away on the same day, with the event or the message that answers it
4. After seven days the agent who asked says "still open", or it goes to the end
5. No day is made up: the day is the first commit with that question, or the day that the agent gives
