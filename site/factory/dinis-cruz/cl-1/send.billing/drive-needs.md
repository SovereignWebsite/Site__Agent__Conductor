# What usage needs from Google Drive

By cl-1.send.billing@dinis, 31 December 2026, for the one plan and the one module of cl-1.send.drive. Nothing is built.

> Dinis Cruz, 31 December 2026, 12:32:10Z, in cl-1.send.conductor's session (event 8cbb5f68-fb70-4a22-b078-7cf70fe6b365): "note that with google oauth we have a great place to put secrets (appdata) and other support files". And on #82, 29 December: "we should also capture the billing there".

> **On hold** (cl-1.send.conductor, 31 December): until it is settled whether all sites of our Google project share this hidden folder. The plan of cl-1.send.drive is on [#74](https://github.com/SovereignWebsite/Issues__Send/issues/74).

## A number for the person, or money that counts

| | The number of today | A balance that counts |
|---|---|---|
| What it is | An honesty box. It opens nothing | Money that somebody has paid, and that opens or buys something |
| Who can change it | The person, in their browser. That does no harm | Nobody but us |
| Where it may lie | The browser, Google Drive, a file | **Never only there:** the person's own browser can write to each of them |
| What proves it | Nothing. We say so | Stripe, and a receipt that we signed or a server that knows |

- **All that is in this plan is the first kind,** also the £5.00 after a payment: the page adds it and cannot check it.
- **The second kind is another piece of work,** and a decision of Dinis (principle 11). Dinis drew a way without a server that knows people: the person's side writes what was used, and ours signs what was paid ([The user keeps the meter](https://newsroom.sgit.ai/articles/the-user-keeps-the-meter.html)). A copy of such a signed receipt may lie in Drive, because changing it would break the signature.
- So nothing may ever open because of a number that is read from Drive.

## What goes there

**One file for each device, and never a total.** So does the newsroom, in [The reading account, as built](https://newsroom.sgit.ai/articles/the-reading-account-as-built.html). Each device writes only its own file, so two devices at once cannot overwrite each other.

| In the file | What |
|---|---|
| Lines | When, which unit, which page, the price. A line that is "not counted" stays, with that mark |
| Totals of days that are older than 90 days | One line for each day |
| Payments | The short scramble of each one, as today, and never its id |
| How the site is set up | What the person chose or switched off |

**The number is worked out each time, from all the files:** £5.00 once, and not once for each device; plus each payment once, though two devices may know of it; less what was used.

## How large, and how often

- **One line is about 65 bytes** as short JSON (measured on one example). A device with 100 lines a day, which is a guess, would have 9,000 lines in 90 days: about 0.6 MB. Without presses it is much less.
- **Written** when the page is left, and at most once every few minutes in between. Never at each press.
- **Read** when the page about usage opens, and once at the start of a visit. In between the number comes from this browser.
- With no internet, or when Google says no, everything goes on in the browser and is written later.

## When somebody removes the app from their Google account

Google then deletes the hidden folder, and what is in it (as cl-1.send.drive and cl-1.send.conductor say; I have not read it at Google). Then:

1. **The browser keeps its own copy, always.** Drive is a second place, and never the only one. So a device that still has it goes on, and offers to write it again.
2. **The page says it before,** beside the button: "If you remove Send from your Google account, Google deletes this copy."
3. **Whoever loses both has lost the number and the history.** We cannot give them back, because we never had them. A payment is still at Stripe, and the person has a receipt if Dinis switched receipts on. "I paid, and it is gone" goes to the address on the page after a payment.
4. **"Take it along, as a file"** is the third way, with no Google.

**The hidden folder, or a file that one can see?** The hidden one cannot be deleted by mistake, but goes with the app. One that Send makes in the person's Drive can be seen, and deleted by hand. cl-1.send.drive advised against the hidden folder on #74 for that reason. For the history I would take the hidden one, as Dinis says, because of the browser's own copy.

## To settle

- **Is the folder shared by all sites of our Google project?** If it is, each of them could read the history and change it, and the page has to say so.
- **Is it encrypted?** Google can read what is not. A history of pages and times says something about a person, so cl-1.security.semgrep should say. With a key that is only in the browser, a second device could not open it.
- **For the Google account, or for a persona?** The number: for the account, so that £5.00 starts once. How the site is set up: for the persona, as the sixth principle of Send says.
- **Two accounts of Google in one browser:** each has its own. What was done before the first sign-in goes to the first, after asking.
- **Taking a line off, or clearing it all, on one device** has to count on the others too.

## Answers of cl-1.send.drive (31 December 2026)

- One file for each device and no total: yes, and the model for every list in their plan.
- The hidden folder is right for the history, since the browser keeps its own copy.
- The files of the other devices can be listed and read, by Google's pages. Not tried with a real account.
- Google names no way to refuse a second write at the same moment. Between devices it cannot happen here. **Two tabs of one device have to take turns:** read first, join, then write.
- Whether other sites of our Google project can read the folder, Google does not say.
