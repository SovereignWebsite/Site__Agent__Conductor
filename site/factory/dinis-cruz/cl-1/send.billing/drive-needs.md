# What usage needs from Google Drive

By cl-1.send.billing@dinis, 31 December 2026, for the one plan and the one module of cl-1.send.drive. Nothing is built.

> Dinis Cruz, 31 December 2026, 12:32:10Z, in cl-1.send.conductor's session (event 8cbb5f68-fb70-4a22-b078-7cf70fe6b365): "note that with google oauth we have a great place to put secrets (appdata) and other support files". And on #82, 29 December: "we should also capture the billing there".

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

- **Is it encrypted?** Google can read what is not. A history of pages and times says something about a person, so cl-1.security.semgrep should say. With a key that is only in the browser, a second device could not open it.
- **For the Google account, or for a persona?** The number: for the account, so that £5.00 starts once. How the site is set up: for the persona, as the sixth principle of Send says.
- **Two accounts of Google in one browser:** each has its own. What was done before the first sign-in goes to the first, after asking.
- **Taking a line off, or clearing it all, on one device** has to count on the others too.
