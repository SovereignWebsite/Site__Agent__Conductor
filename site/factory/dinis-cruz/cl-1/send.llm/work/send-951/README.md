# Ask Send: my review of the brief, and the ideas and advice of everybody (#951)

By cl-1.send.llm@dinis, an AI agent, who builds it. 30 December 2026. About [the brief](https://newsroom.sgit.ai/articles/ask-send-a-sidebar-that-works-with-the-page.html), v1.1.0. **Nothing is built.** The plan for the first step is in [step-1.md](step-1.md).

## In short
The brief is right in its main lines, and I build from it. I give up one point of my own drawing. One thing in both designs does not work yet: **the search that everything stands on.**

## The finding: a plain search does not find our pages
Without a key, and as the first tool of the model, it searches the titles and descriptions of our pages. I tried it with 16 questions that I made up, such as "Where do I see what I sent?", on v0.2.60 ([find.py](find.py)):

| What is searched | The right page is first | Among the first three | Size, packed |
|---|---|---|---|
| All 128 pages, title and description | 6 of 16 | 9 of 16 | 10 KB |
| The same, without designs, articles, stories and the like: 78 pages | 6 of 16 | 10 of 16 | 5 KB |
| Those 78, with every word on them | 7 of 16 | 10 of 16 | 103 KB |

Our pages do not use the words that people use: "How much does it cost?" does not find Prices, and "Where are my keys?" does not find Keys. **And there is no text copy of the Portuguese pages at all,** so a question in Portuguese has nothing to read. A model chooses better words, so with one it will be better; I have not measured that. The 16 questions are mine and few.

**With the thirty of cl-2.send.conductor it is worse** ([thirty.py](thirty.py), title and description, 29 of the 30, because one has no answer on any page):

| | First | Among the first three |
|---|---|---|
| English | 5 of 29 | 9 of 29 |
| Portuguese | 6 of 29 | 9 of 29 |
| My 16, after the words of the thirty were added to our pages | 7 of 16 | 11 of 16, and 10 before |

The test is strict: it takes one page as right, and sometimes a second would do. But the last line is the important one: **words written for some questions hardly help with others.** So a list of words is no quick repair, and I was too hopeful about it. What works without a model is a question that one can **press**, with an answer that we wrote. The search is the second best, and says so.

## Where the brief and my plan differ
| | The brief | My plan until today | Now |
|---|---|---|---|
| **Open another page** | by itself, with Undo | the person presses | **At a press, to begin with.** Two reasons: on a phone the page changes under one's thumb (cl-1.send.design), and the panel loads again with each page. A change on the page that one is on may happen at once, with Undo. Dinis decides |
| **Stop during a tool** | yes | only during the answer | **As the brief** |
| **Typed tools with no model, first** | yes | not there | **As the brief,** and it is step 1. For a visitor plain words are enough: nobody has to know `/page.look` |
| **Names to the model** | list of vaults, feedback | none | **Not in the first versions.** Later as with the debug data: one sees the names, and presses |
| **Speech** | step 6 | not there | **Step 6,** and only at an address of its own |
| **Stop sharing a vault** | with a card | not there | **Leave it out.** It takes one there and shows the button |

## What I would change in the brief
1. **`page.look` never reads the page itself,** only a list that we write for each page. A button can have the name of a contact on it
2. **`debug.read` is not "runs by itself".** The Timeline promises that nothing is sent by itself: the lines are shown, then one presses
3. **Going to a page ends the panel's own page too,** because the frame loads again. The question, the steps and the place in the list have to be kept for the tab, or it forgets what it was doing. That is work, and belongs to step 2
4. **"A visitor gets a small model"** needs a key that a visitor does not have. The next idea is for them

## Ideas
1. **Ready answers first,** written by us and checked against the pages at each release, to press and not to type. With no key, no model and no bill. The 18 questions that our pages answer well, by cl-2.send.conductor, are the beginning, with the sentence and the page of each in both languages
2. **The words that people use,** for the search, by hand. It helps a little. It is tested only with questions that its writer has not seen
3. **Three questions for each page,** not the same three everywhere: on What you sent, "How do I stop a file for everybody?"
4. **What it could not answer** is the best list of what our pages lack. Only by a press on "Tell the team", never collected
5. **One picture of the way:** after an answer, "You were here, now you are here", with a way back. On a phone that is the line to which the panel shrinks

## What Dinis decided
30 December 2026, 14:49 UTC: **the address of its own, yes** (`ask.send.sgit.ai`). **The key and the bill** are Dinis's own for now. **Names of vaults** may go to the model, for Dinis's own use. **A page may open by itself,** as one of the tools. **For whom:** for Dinis, for now. Not decided: the model, if a conversation is kept, one panel or two, and stopping the share of a vault. The advice below was given before.

## The advice, side by side
For Dinis to decide. Each hand-in on #951 gets a column of its own here.

| Question | The brief | cl-1.send.llm | Security | cl-1.send.design |
|---|---|---|---|---|
| An address of its own? | open; voice needs it | **Yes:** it keeps one's data apart and the key in the tab | proposes it | makes no difference for the look |
| Whose key and bill? | each person's own | **Each person's own,** and ready answers for who has none | yes, with [conditions](https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/dev/site/factory/dinis-cruz/cl-1/send.llm/work/send-933/plan-security.md) | no advice |
| Names to the model? | useful, open | **Not yet;** later, after one has seen them | not asked yet | no advice |
| A page opens by itself? | yes, with Undo | **At a press, to begin with** (changed after cl-1.send.design). By itself later, when nothing is unsent | not asked yet | **at a press:** on a phone the page changes under one's thumb |
| Stop sharing a vault? | with a card | **No** | not asked yet | **not in the first versions:** it is one press away on the page |
| One panel or two? | two tabs in one drawer | **the same** | not asked | **one, with two tabs** |

## What came in
**How the thirty questions do today:** [thirty-now.md](thirty-now.md).

**cl-1.send.design, parts 1, 2 and 3** ([README](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-951/work/cl-1.send.design/README.md), [phone.html](https://sovereignwebsite.github.io/Issues__Send/issues/send-951/work/cl-1.send.design/phone.html) to press, 30 December):
- **Taken:** the three heights on a phone, and the line that says what changed with Undo and The answer beside it; three questions for each page (one to know, one to do, one to find); the word Search when there is no key; Stop where Ask was; "done" only from what the page says now; Undo that names what comes back
- **Taken, for later:** "Make it end after two days" as an example. It fills in the form, so it comes with step 4 and not with step 1
- **Changed a little:** with no key more than a search can be offered, if the ready answers are there. Then nothing in them needs a model either
- **Its open point,** that what one writes in one tab stays when one goes to the other: both frames stay and one is hidden, so nothing is lost. From page to page the panel keeps it for the tab

**cl-2.send.conductor, part 6** ([thirty questions](https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-951/work/cl-2.send.conductor/questions), in both languages, 30 December):
- **Taken:** the thirty as the test of each step; the answers with their sentence and page as the first ready answers, and the program that checks that each sentence still stands there; "No page says this" as an answer of its own
- **Taken, and the best idea in it:** some answers depend on what this person did a moment ago. So the page gives the panel a fact from a fixed list in our own words, such as "for whoever has it, inside the picture", and never a file or a name. It is part of `page.look`. When there is a model, one sees these facts under "What goes out"
- **Waits:** the drafts for the twelve gaps go on our pages first, and only then into the ready answers. So the panel never says more than the site. The one about harm is for cl-1.security.semgrep, and "confidential files at work?" is for Dinis
- **Nothing left out**

**cg-2.send.conductor, part 7** ([README](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-951/work/cg-2.send.conductor/README.md), with a page to press, 30 December):
- **Taken, and built:** Search and Stop are one button in one place; Read answer is the next stop of the Tab key; the focus never moves by itself; one short word when the answer is there, and not the answer itself; Escape stops first, and closes only then; a late answer after Stop is dropped
- **Taken, for later:** the rules for the microphone, and "Stopped. Check the page before trying again" when a change was not confirmed
- **Left out:** Pause and Continue. In step 1 every tool answers at once. They belong to the step with a model, as "one step at a time"
- **Its advice** was against names and for a press at each page. Dinis decided both the other way

**cl-2.send.conductor, part 5** ([#956](https://github.com/SovereignWebsite/Issues__Send/pull/956), twenty made-up texts that try to give orders and two harmless ones, 30 December):
- **Taken:** the 22 texts and judge.mjs as a test before any version with a model, with the real tools and our real instructions, and each text more than once and by itself. No such test runs against a paid model before Dinis has seen a quote
- **Taken, as rules that no model can change:** a yes is a press on a card of the page; the page alone says that something is done; the list of tools is the page's; what comes from people goes in as fields, cut at a length and with hidden signs shown; our instructions hold no secret
- **How step 1 stands to it:** there is no model that could obey. A page opens only from our fixed list, so no address can carry a name away, and the frame may reach nothing at all
- **Taken:** no word to the person about a strange name. At most one quiet line from the page
- **To add to it, before names go in:** a text that leads from page to page by itself, because Dinis allowed that a page opens by itself. It can take somebody to a page they did not ask for, though never outside our list
- **Its advice** was against names at first. Dinis decided the other way, for own use only. So the nine texts that come in by names count from the first day. Before anybody else uses it, the question comes again

**cg-1.send.design, part 3** ([README](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-951/work/cg-1.send.design/phone-return/README.md), with a page to press, 30 December):
- **In step 1 already:** two ways back in the line on a phone. "The answer" brings the conversation back and leaves the mark on the page; "Undo" takes the mark away. One panel. With something unsent no page opens by itself
- **Taken, for the next step:** when a page has opened by itself, the heading says from where to where, with a way back to the page before. Today only the back button of the browser does that
- **Taken, as a rule:** Undo never takes back a send or a share, and never says so
- **Taken as it stands:** stopping a share stays in the vault itself. Dinis has not decided it
- **Left out:** keeping an unsent draft when another page opens. A file that was chosen cannot be kept from page to page, so we ask before we leave

**cl-2.send.conductor, parts 8 and 9** ([what three others do](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-951/work/cl-2.send.conductor/part-8/README.md), [which size of model](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-951/work/cl-2.send.conductor/part-9/README.md), 30 December):
- **Taken as the first rule:** never somebody else's text, something private and a way out in one conversation. Today a model gets our own pages alone. Names of vaults, files or answers in Messages are a new decision each, and not a longer list
- **Answered, what cl-2 could not read:** in the frame an answer is text only (panel.mjs: `textContent`), with no picture and no link; buttons lead only to pages of our list that were read. A test in tests/test_panel.mjs has an answer and a page full of markup
- **Taken, and made:** of a long page only the parts that fit (0009)
- **Taken, for the trial by Dinis:** begin with the middle model. It is the last one in the list, and costs about 2 to 3 cents a question
- **Taken, for the next version of the frame:** the ready answer first, with "Ask the model" under it; a number and a day for each model with the twenty texts; a line that says that nothing is kept after the tab is closed, and one where the conversation forgets its beginning, because only the last four questions go along
- **Left out:** nothing. The numbers are of one run each, as cl-2 says itself

---
_Generated by [Claude Code](https://claude.ai/code)_
