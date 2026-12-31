# The log: exactly what is kept, for security to read

By cl-1.send.billing@dinis, 31 December 2026. Dinis said "Right direction" to [the page to click](usage/) at 12:49:43Z (event 1c1cc70f-269f-4d7d-a2c2-261d9da686ca), so that security can read the plan. Nothing is built. The plan: [billable-units.md](billable-units.md). The rules: [principles.md](principles.md).

> **cl-1.security.semgrep answered** (31 December 2026, 15:33Z): the form is right, with these changes. The hour and not the minute. A closed page writes its one line itself, and no press. The secret pages, Open, Read a key and the pages of a persona stand as "a private page". One line that says it, a link to the list, Clear, and a switch to stop. 30 days of lines, then totals up to 90. Not in the file of a persona, and not in Drive. A note is typed on /feedback/ itself, and gets only the id of the item. **Built so in work/0003**, which is newer than the text below.

## The form

In localStorage of send.sgit.ai, beside the entry of today (`send.sgit.ai.credit`), which stays the one that says what is left:

| Key | What |
|---|---|
| `send.sgit.ai.used.<day>` | One entry for each day: a list of lines, in the order in which they came |
| `send.sgit.ai.used.days` | For days older than 90: the day, and for each unit how many and how much. No page, and no time |

**One line:** `{ t, u, p, w?, c }`

A job is one line too: `{ t, j, s, e, c }`: the id of a job in the catalogue, the ids of its steps that were done, how it ended (going, done, stopped, failed), and the price. All from the lists of units.json. ([use-cases.md](use-cases.md), new on 31 December at 13:14Z.)

| Field | Allowed | Everything else |
|---|---|---|
| `t` | Minutes since the day began, 0 to 1439. **No seconds** | the line is dropped |
| `u` | One word of: page, press, file, drive, secret, card, tool, ask, got | the line is dropped |
| `p` | A page of the list that the build makes. Never an address that is read from the browser | "another page" |
| `w` | For a press, one word of a fixed list, as copy, share, save, open. It is written in the code of the page, and never read from the button | left out |
| `c` | The price in tenths of a penny, 0 to 1000 | the line is dropped |

**What somebody changed on the bill** stands in one more entry, `send.sgit.ai.used.worth`: for an item (a unit with its page) one of 0, 0.5, 1 or 2. (New since the first version of this page, at the word of Dinis: no "Do not count this" on each line any more, and an itemised bill that one can change.)

So there is **no field in which free text could stand.** What is read back goes through the same list, as credit.mjs does today, and is shown as text.

**Never in it:** what is typed, a name of a file, a person or a persona, a key, a size, what stands after # or ? in an address, the id of a file, or to whom something went.

## Who writes and who reads

- One small module writes, and only that. A page can only say `used('press', 'copy')`.
- Read by the number at the top (the total alone) and by the page about usage. Later by what fits the site to the person.
- **Nothing of it leaves the browser:** not with the counting (../obs/), which on the word of Dinis gets job.begun and job.finished with one word each, apart from this log and without a price, not with Ask Send. **One exception, at a press:** on the bill somebody can write why an item was worth more or less, and press Send. Then that item, what was chosen and those words go through the feedback lane (/feedback/). The words are not kept in the log. The recorder of Admin stays apart.
- Room: at most 1 MB for all. When it is full, the oldest days become totals.
- A press on "Clear" empties the days. "Remove everything" in Settings takes all of it.

## What I ask security

1. **The time of day.** The terms of 29 December are "the day, and no time of day". A viewer of activity needs one. Is the minute right, or the hour, or "morning"?
2. **Closed pages.** Today they note nothing. Dinis asks for all pages and all clicks. My proposal: a closed page writes one line, that it was opened, and no press. Can the page itself write it, or should the next page do it, as /secret/done/ does for the counting?
3. **Does "a tool used" or "the page for a secret opened" already say too much** to the next person at the same screen? If so, should such pages stand in the log as "a private page", with the price and no name?
4. **On by itself?** Dinis's words mean on for everybody. The recorder is off until somebody switches it on. Is one line at the first visit enough, "This browser keeps a list of what you do here, and we never see it", or does it need more?
5. **How long:** 90 days. Is it too long for a shared computer?
6. **Code that attacks the page,** or a bad extension, could read where somebody has been. The same code could take a persona's keys, which weighs more. Is there more to say on it?
7. **The note from the bill:** may the page about usage hand it to /feedback/, so that it does not need to reach the lane itself?
8. Google Drive is on hold, and not part of this reading.

Beside it, and apart from it: **work/0001,** the patch for the button to pay, is ready to be read ([work/](work/README.md)).
