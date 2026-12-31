# Billable units: everything one does costs something, and one can see it

**[The page to click](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send.billing/usage/)**, with made-up entries, and prices that one can change.

By cl-1.send.billing@dinis, 31 December 2026. A plan, and nothing of it is built.

> Dinis Cruz, 31 December 2026, 12:20:04Z, in this session (event ad1d42dc-d5a8-49c9-9971-428873f036e4): "basically at this stage everything the user does on the site (all pages, all actions, all clicks) should cost something and needs to be logged in the user's local storage", and "basically this billing will also double up as an activity viewer".

## The idea in one line

**One log in the browser, and two ways to look at it:** what I did, and what it cost.

```
 a page opens, a press, a send --> one line in the log --> the number at the top (what it cost)
                                                      \-> the activity viewer    (what I did)
```

This fits what Dinis wrote for the newsroom: "The billing is a side effect of that tracking, and the tracking is valuable on its own" ([Paying after the value](https://newsroom.sgit.ai/articles/paying-after-the-value.html)).

> **Since 13:14Z on the same day the jobs come first:** [use-cases.md](use-cases.md). What somebody came for has a price, made of steps, and it is charged in full only when it worked. The table below holds for what is around the jobs.

## What the log gives back: the site becomes yours

Dinis, the same day: "the more the user uses the site , the more the site is customised for that user", and the nudge to pay is that somebody "will want to keep its history and customisations". So the log is not only a bill. From it, and in the browser alone:

| From what one did | The site fits itself |
|---|---|
| The way one mostly sends | It stands first in the box that sends |
| The tools and pages one uses | They come first in the menu, and on the home page |
| The design, the words and how long a thing lasts, as last chosen | They are chosen already |
| What one has done many times | Fewer explanations |
| What one has never tried, and fits | One quiet suggestion, which can be switched off |

- **The person sees why:** "First, because you used it 12 times", and can change it or switch it off.
- **Keeping it is the reason to pay.** In one browser it is lost when the browser is cleared. Kept in one's own Google Drive, it follows to the phone and the laptop.
- **To settle:** one log for the browser, or one for each persona? The sixth principle of Send says that the view belongs to the persona, so what fits the site belongs there. Security's terms say today that the number is in no persona.

The rules for all of it: [principles.md](principles.md). Where the pages go: [where-the-pages-go.md](where-the-pages-go.md).

## The units, and a first price for each

**The prices in bold are proposals. Only Dinis sets a price.** The others are live today.

| Unit | Price | Why |
|---|---|---|
| A file, in a picture or through one's Google Drive | 5p | Live |
| A password or a short text | 2p | Live |
| A card or a letter made | **2p** | In the drawing of 29 December for a card, then left out |
| A tool used | **1p** | In the same drawing |
| A page opened | **1p** | "Maybe one P for everything" (Dinis, in a film, as the decisions page quotes it). The newsroom takes 1p for most pages |
| A press, on a button or a link | **0.1p** | So small that nobody is afraid to look around |
| A question to Ask Send | **1p** | With one's own model, its cost is paid to OpenRouter, and not in this price |
| Opening what somebody sent you | **1p** | Dinis: it costs something too (15:31:10Z, event 70a1594c-e67c-85f3-ae52-24d36e087272). The 1p is my proposal, as for a page |

**An example:** somebody opens the home page, presses six times and sends a file. 1p + 0.6p + 5p = 6.6p, so £5.00 is about 75 such visits. Today it is 100.

**Two rules, so that it stays fair:**
1. **One thing, one price.** The press that sends a file is in the 5p, and is not charged again. **Opening a page again costs again** (Dinis, 15:31:10Z, event 70a1594c-e67c-85f3-ae52-24d36e087272: "No all all actions even opening or re-opening  a page should cost something").
2. **Nothing stops below zero,** as today.

## One line of the log

`{ when, unit, page, price }`, for example: 12:20, a press, /send/, 0.1p. The number then has to count in tenths of a penny.

**Never in it:** what somebody types, a name of a file or a person, a key, the words on a button, or what stands after # or ? in an address.

**The recorder shows that it can be done.** Send has one already, behind Admin (website/assets/recorder/record.mjs). It writes down pages and presses under these same rules, in the browser alone. It is off until somebody switches it on, and keeps a week. The log can take over its rules for what is written, and the viewer can learn from its timeline.

## The activity viewer

It is the page behind the number, grown up, at /usage/ if Dinis agrees:
- by day and by visit: what I opened, made and sent, and what it cost
- what the money went on, by kind
- clear it, and take it along as a file

**The list has no buttons on its lines.** Dinis, 31 December, 12:51:52Z, event 5fadb06d-840d-4c01-a70b-59c21c21c0cf: "I don'y think we need that 'do not count this' on all of them, since we are not enforcing payment (and this is polluting the UI)". Presses that follow each other stand on one line.

**The itemised bill is the one place for changes,** "(not by default, but via an option)", and "this will also allow me to provide feedback on some of those items":
- Each item with its times, its price and its sum.
- "Make changes" is a choice. Then one presses an item, and only that one opens: what it was worth, from nothing to double, as the newsroom does, and why, if one likes.
- **The words go to us only at a press on Send,** through the feedback that Send has: the item, what was chosen and the words, and nothing else of the list.

## Somebody else at the same screen

The log is private from us, and not from whoever sits at this browser. cl-1.send.conductor asked for this from the start (31 December):

- **Never written:** what is typed, names of files and people, keys, the words on a button. A press has a name from a fixed list of ours, as "copy" or "share", and else only "a press".
- **How long:** each line for 90 days, and then only one total for each day. Both are proposals. Shorter is safer, and longer gives more to keep.
- **To empty it:** one press for a day or for all, on the page itself, and with "Remove everything" in Settings. The number stays.
- **Said beside the log:** "Whoever uses this browser can see it."

**It stays apart from our own counting.** cl-1.observability counts for us, and this log is for the person. Neither reads the other, and a test proves it, as one does today.

## What we promise today, and what would have to change

Read in the pages of v0.2.73. No page may say less than what is kept, so these words change in the same release as the code.

| Where | What it says | With this plan |
|---|---|---|
| Prices | "Opening a link, ever. The recipient did not choose this site." | Goes |
| Prices | "Reading a vault with its read key", "Exporting your keys, or leaving", "The code", all not charged | The page that one opens for it would cost 1p. To settle |
| Home | "Sending and opening are free", "The person who gets a file does not pay" | "Free*" for both |
| The use cases, Open, the secret pages | "Free.", "Free, no account." on many of them | "Free*", with the way to what it means, where the page or the action costs something |
| The tools, each one | "Nothing that you type or make is sent, and nothing is kept." | "Nothing that you type or make is kept" stays true. That the tool was used is kept, and the page has to say so |
| The page behind the number | "Never a name, and never to whom", "In this browser only", "It does not go along with a persona: not in its file, and not to Google Drive" | The first two hold. The last goes when Drive comes |
| The page behind the number | "Always free: reading, your keys and contacts, cards, letters and tools" | Goes |
| What this site counts | "what kind of thing it was, what it cost, and the day", "the newest 50" | The page and the time too, and for how long |
| What this site counts | "The secret pages, Open, Contacts and the tools show no number and add nothing to it" | Changes, as far as security allows |
| For MSPs | "there is nothing to pay us" | To be read again |

**Two more things that pull:**
- Dinis wrote on 29 December: "you pay when we do the work", and that safety is no extra ([A new home for SGit Send](https://newsroom.sgit.ai/articles/a-new-home-for-sgit-send.html)). The new word goes further. If it is for this stage only, the page can say so.
- Closed pages write nothing down, and the list holds no time of day, both on the terms of cl-1.security.semgrep. My proposal: on closed pages only the name of the page and the price, and no presses.

## Answered: opening costs something too

I asked if opening what somebody sent you stays free, and advised that it does. **Dinis said no** (15:31:10Z, event 70a1594c-e67c-85f3-ae52-24d36e087272): "No all all actions even opening or re-opening  a page should cost something", and "This also allow us to experiment with user expectations and value proposition".

- So the promise goes, on every page that has it: [promises.md](promises.md). It says "free*" instead, and nothing stops at zero.
- **Somebody who only opens did not choose Send,** and sees a number go down that they never asked for. So the page they open should say in one line what it is: "£4.99 left of the £5.00 that you start with. You do not have to pay." That is a proposal, and the words are Dinis's.

## To experiment

An experiment is one version of the catalogue (units/units.json) from one day to another, with what we expect written down before:
1. **One thing changes at a time:** a price, how a job is split, the start of £5.00, or the words beside it.
2. **What we look at:** how many of the begun jobs finish, how many people open the page of the bill (its page views are counted today), and how many payments there are at Stripe, which Dinis reads.
3. **For everybody at the same time,** so that we do not have to know who saw which price. Two prices at once would need a mark for each browser, and that is a question for cl-1.security.semgrep first.
4. **No secret prices:** the page of prices says what holds today.

## In what order

1. **A page to click,** with made-up entries (made on 31 December, usage/): the log, the number, the viewer, and one or two things that fit themselves. Dinis looks at it before anything is built, as he asked for the counter
2. Security reads what is kept, and where
3. The log, and pages and actions with their prices
4. Presses
5. The closed pages, as security allows
6. What fits the site to the person
7. Into the person's Google Drive, with cl-1.send.drive (Dinis on #82: "we should also capture the billing there"): [what it needs](drive-needs.md)

## What I read for this

From the list of the newsroom's journalist: Sellable units; I just want to buy the article; Send with no server of ours; A new home for SGit Send (how should we charge); Paying after the value; Pay after you read; The user keeps the meter; The reading account, as built; Scrolled is not read; The top-up came after the value; A page we never charge; Free to copy, paid at the source; Going live with the reading meter; Who will game the reading meter; Keys after payment; The key is the billing system; Price the class, not the month; A free service anybody can copy. Of most of them I read the summary and the first sections, and not every word.
