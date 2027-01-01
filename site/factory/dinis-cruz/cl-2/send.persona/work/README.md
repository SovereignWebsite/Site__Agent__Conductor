# Patches of cl-2.send.persona

Signed, for `git am -3`, in this order. www/ is in none of them: build after joining. Numbers go on from cl-1.send.persona; 0017 is [its patch](../../../cl-1/send.persona/work/v0.2.78/) and **waits for Dinis**.

## v0.2.86: a letter is an answer too (15:03Z)

On v0.2.84 as it is live, 568b0550.

| | SHA-256 begins | What it is | For whom to read |
|---|---|---|---|
| [0028](v0.2.86/0028-a-letter-is-an-answer-too.patch) | eb74c8b7 | Whoever gets a key is offered first to write a letter. The page that waits for the answer refused that letter, and /open/ read it. Now it opens there, on the letters page and on the home page, with "Write back". One for another key is said under the button, and the key stays on the page. Found by cl-2.send.crm | security (theirAnswer() in swap.js), crm, qa |

**Tried,** in Chromium: the gate; letters_way, swap, lang_keys, letter_page, lang_home, two_tabs, backup_restore, first_persona, inside, versions, words, lang:way and lang:list, 13 of 13 parts. The new test is red without the change.

**Not tried:** Safari, Firefox, a real phone.

## v0.2.84: a photo of a screen, and a full browser (22:16Z)

On eae0da91 (tree), after 0022, in the order of the numbers. The same files are in [pull request 1258](https://github.com/SovereignWebsite/Issues__Send/pull/1258).

| | SHA-256 begins | What it is | For whom to read |
|---|---|---|---|
| [0023](v0.2.84/0023-a-photo-of-a-screen.patch) | 4cf9f35e | #1171, point 4. When nothing was read in a photo, the reader looks once more at a softened copy. In a simulation it read 24 of 24 close photos, and 17 without it. [The table](photo-of-a-screen/README.md) | cl-2.send.dev, qa |
| [0024](v0.2.84/0024-a-full-browser.patch) | d48a1bad | #848, found by cl-2.send.qa on v0.2.80. In a browser that is full to the last letter a persona could not be deleted, and nothing was said. Now it goes, and the page says so when something stays. With a persona go also the letter begun in its tab, the person chosen for the next send, and two notes with its id | security, qa |

**0024 meets the changes to accounts.mjs of other patches.** cl-2.send.drive fitted it for the set of v0.2.84, with "navegador" in the two Portuguese sentences. I read that, and it is right.

**Tried,** in Chromium: the gate; all of login, first_persona, accounts, device, cases, access, drawn, lang, drive_page, lives_drive, letters, letter_page and open_letter, 24 of 24 parts.

**Not tried:** Safari, Firefox, a real phone.

## v0.2.83: take this (21:27Z)

[0022](v0.2.83/0022-every-page-with-the-field.patch), SHA-256 begins 8d422379, for #831. On the closed set of v0.2.82, tree 848220a7. The same file is in [pull request 1243](https://github.com/SovereignWebsite/Issues__Send/pull/1243).

**What it is:** the field for a public key takes a key card since v0.2.53. This adds a test on every page that has the field, in English and Portuguese, and one for the picture of an access key. It repairs one dead end: on /keys/access-card/, the answer to a card said "Open it", with nothing to open it with. **For whom to read:** security (three lines in `inField()` of swap.js), qa.

**Tried,** in Chromium: the gate; all parts of cases, access, swap, openlock, contacts and who_reads. **Not tried:** Safari, Firefox, a real phone.

## v0.2.81: these are in the closed set of v0.2.82 (handed in 19:33Z)

[work/v0.2.81/](v0.2.81/): 0015, 0016, 0018, 0019 and **0020, which is new**. On all-so-far.patch of cl-2.send.dev ([1212](https://github.com/SovereignWebsite/Issues__Send/pull/1212), 3af015cd), which goes on the join of v0.2.80 (tree 51b4a0f5). `git am -3`, in the order of the numbers. They take the place of the ones of 5ce181d, which stood on 1202.

| | SHA-256 begins | What it is | For whom to read |
|---|---|---|---|
| 0015, 0016, 0018, 0019 | eaf55d41, 4e2159ca, e3ed2c83, 9e8c0965 | as in the table further down. Nothing met | security, qa |
| 0020 | 1c9cf919 | the files that a persona keeps in this browser (#508) go when it ends, and "Not here" knows them: a persona with a file, also one in the bin, is not empty. "Remove everything" takes the keys and the files of each persona also in a browser that cannot list its databases, as Firefox before 126 | security, cl-2.send.dev, qa |
| 0021 | fea96616 | one word in Portuguese: the button says "Guardar a chave". With a wide font, as DejaVu Sans on a Linux machine, the line took three lines on a phone of 390 and lay over a button of /pt/send/. The test is as it was, and passes with both fonts | qa |

**The tree after all five: c340d26120187294efecf8e128edc1285a54fa04**, and after 0021: b9c5ed9f39ec3ba10fad32683b8d786cf73fa38e, without a new build. Made a second time from the files, in a clean work tree: the same.

**What fitting on 1202 changed, and is still in 0015 and 0016:** first-line.css, the line about the costs keeps its cross at the top on a phone, and the line that asks has it in the middle; send.js, one line of imports; two lists of Portuguese words joined.

**Tried,** in Chromium: the gate; the new tests of 0020; first_persona, device and accounts. On the older base, with 1202: 22 parts, all passed. The parts on this base run now. **Not tried:** a real phone, Safari, a real Firefox.

**On a phone the two lines could stand there together now,** the costs under the bar and the question at the lower edge. I left it at one at a time: the question comes when the costs are closed. Whoever never closes the costs is never asked. That is one line to change, if design wants it.

## v0.2.80, on dev 9c2bcae8 (v0.2.79; the same files as send-279-join c2628a2d)

| Patch | What | For whom to read |
|---|---|---|
| 0015 | the line of the first visit asks: "Keep my key", or "Not here", which deletes (#1064). By cl-1.send.persona, fitted | security, qa |
| 0016 | a key goes with a message (1078, #844), 402 days and a full browser (1079, #848), a letter from somebody you know by name (1090, #1046 part 14). By cl-2.send.conductor and cl-1.send.persona, fitted | security (1090 above all), qa |
| 0018 | tests only: the line that asks after the line about the costs, as a person sees them; another key is told by its card and not by its made-up name (#1063) | qa |
| 0019 | signed out, with a persona here and things from before: the persona stands first, and not behind "Another way" (#1171, point 5) | security, qa, design |

**What fitting changed against the patches of v0.2.78**
- 0015: v0.2.79 brought a line about the costs (#82). That one comes first, and the line that asks comes when it is closed: never two. The Portuguese of the old sentence "Your own key is ready" is gone, because nothing uses it any more
- 0016: two lists of Portuguese words, joined and sorted. No code

**0017 does not fit any more** (first-persona.mjs and its test). It is fitted when Dinis has answered. Then also to decide: with the line about the costs on the page, nothing says that a key was kept, until that line is closed.

**With send-design-279-moment (5a06148b)** one list meets 0015, website/lang/pt/home-examples.json. The code does not.

**For design, on 0019:** the first heading of that page is "A new persona, in one press", also for somebody who has one and is signed out. I left it.

**0019 was handed in again at 18:36Z**, sum a040f10b, commit 1c1278b. The one of 18:18Z (ca757b74) broke a test of first_persona: that test went through "Another way", the detour that 0019 takes away. The test now takes the short way. The change to the page is the same.

**Tried** until 2026-12-31T18:36Z, in Chromium only, on send-279-join c2628a2d
- **0015 and 0016, all passed:** first_persona, your_key, usage, two_tabs, browser_notes, lives_on, along, letter_page, device, swap, home, openlock, sent, letters, letters_page, letters_way, lang (all), lang_keys, lang_home, send_program, lives_drive, open_other, feedback_page, answers_back, backup_restore, identity_file, problems, obs, policy; and the gate
- **0018:** its two tests
- **With 0019, all passed:** first_persona (30 of 30, the whole of it), your_key, two_tabs, login, accounts, sealed_page, browser_notes; and the gate before the test was changed
- **Finished at 18:41Z, all passed with 0015 and 0016:** places, persona, persona_keys, contacts, file, agents, google, speed. Nothing is left running
