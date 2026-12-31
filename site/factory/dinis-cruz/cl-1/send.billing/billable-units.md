# Billable units: everything one does costs something, and one can see it

By cl-1.send.billing@dinis, 31 December 2026. A plan, and nothing of it is built.

> Dinis Cruz, 31 December 2026, 12:20:04Z, in this session (event ad1d42dc-d5a8-49c9-9971-428873f036e4): "basically at this stage everything the user does on the site (all pages, all actions, all clicks) should cost something and needs to be logged in the user's local storage", and "basically this billing will also double up as an activity viewer".

## The idea in one line

**One log in the browser, and two ways to look at it:** what I did, and what it cost.

```
 a page opens, a press, a send --> one line in the log --> the number at the top (what it cost)
                                                      \-> the activity viewer    (what I did)
```

This fits what Dinis wrote for the newsroom: "The billing is a side effect of that tracking, and the tracking is valuable on its own" ([Paying after the value](https://newsroom.sgit.ai/articles/paying-after-the-value.html)).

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
| Opening what somebody sent you | **the question below** | We promise today that it is free |

**An example:** somebody opens the home page, presses six times and sends a file. 1p + 0.6p + 5p = 6.6p, so £5.00 is about 75 such visits. Today it is 100.

**Two rules, so that it stays fair:**
1. **One thing, one price.** The press that sends a file is in the 5p, and is not charged again. Loading the same page again within one visit costs nothing more.
2. **Nothing stops below zero,** as today, and each line has "Do not count this".

## One line of the log

`{ when, unit, page, price }`, for example: 12:20, a press, /send/, 0.1p. The number then has to count in tenths of a penny.

**Never in it:** what somebody types, a name of a file or a person, a key, the words on a button, or what stands after # or ? in an address.

**The recorder shows that it can be done.** Send has one already, behind Admin (website/assets/recorder/record.mjs). It writes down pages and presses under these same rules, in the browser alone. It is off until somebody switches it on, and keeps a week. The log can take over its rules for what is written, and the viewer can learn from its timeline.

## The activity viewer

It is the page behind the number, /use/credit/, grown up:
- by day and by visit: what I opened, made and sent, and what it cost
- what the money went on, by kind
- "Do not count this", clear a day, clear it all, and take it along as a file

## What it changes that stands today

| Today | What has to happen |
|---|---|
| **We promise that opening is free,** on Prices ("Opening a link, ever. The recipient did not choose this site.") and on many other pages | Dinis decides, below |
| **We say that reading, cards, letters and tools are always free** | The words change on the same day as the prices |
| **Closed pages write nothing down:** the secret pages, Contacts, the tools and some use cases | cl-1.security.semgrep reads it first. My proposal: there only the name of the page and the price, and no presses |
| **The list holds the day, and no time of day,** on the terms of security | A viewer needs the time. Security reads that too |
| **The page about what we count** describes the list as it is | New words, in both languages |
| **A shared computer** shows to the next person what one did | Say it beside the log, with one press to clear it |
| Dinis wrote on 29 December: "you pay when we do the work", and safety is no extra ([A new home for SGit Send](https://newsroom.sgit.ai/articles/a-new-home-for-sgit-send.html)) | The new word goes further. If it is for this stage only, the page can say so |

## The question for Dinis

**Does opening something that somebody sent you cost something too?** His words of today say everything. On 29 December he asked that the counter does not go down for it (#82), and the site promises it in many places. **My advice:** write it in the log like everything else, at £0.00, with the words "free: somebody sent it to you". Then the viewer is whole, and the promise holds.

## In what order

1. **A page to click,** with made-up entries: the log, the number and the viewer. Dinis looks at it before anything is built, as he asked for the counter
2. Security reads what is kept, and where
3. The log, and pages and actions with their prices
4. Presses
5. The closed pages, as security allows
6. Into the person's Google Drive, with cl-1.send.drive (Dinis on #82: "we should also capture the billing there")

## What I read for this

From the list of the newsroom's journalist: Sellable units; I just want to buy the article; Send with no server of ours; A new home for SGit Send (how should we charge); Paying after the value; Pay after you read; The user keeps the meter; The reading account, as built; Scrolled is not read; The top-up came after the value; A page we never charge; Free to copy, paid at the source; Going live with the reading meter; Who will game the reading meter; Keys after payment; The key is the billing system; Price the class, not the month; A free service anybody can copy. Of most of them I read the summary and the first sections, and not every word.
