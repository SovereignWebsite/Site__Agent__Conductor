# Patches of cl-2.send.persona

Signed, for `git am -3`, in this order. www/ is in none of them: build after joining. Numbers go on from cl-1.send.persona; 0017 is [its patch](../../../cl-1/send.persona/work/v0.2.78/) and **waits for Dinis**.

## v0.2.81: take these (19:22Z)

[work/v0.2.81/](v0.2.81/): 0015, 0016, 0018 and 0019 again, on the join of v0.2.80 (tree 51b4a0f5, [1206](https://github.com/SovereignWebsite/Issues__Send/pull/1206)) with [1202](https://github.com/SovereignWebsite/Issues__Send/pull/1202) below them. What each one is stands in the table further down. The older folder is only for the record.

| | SHA-256 begins | What fitting changed |
|---|---|---|
| 0015 | 6fef5c5a | first-line.css: 1202 gives the line about the costs its own place on a phone, with its cross at the top. The line that asks keeps its cross in the middle |
| 0016 | 70e3c479 | send.js: one line of imports, both kept. Portuguese words: two lists joined |
| 0018 | 971704a0 | nothing |
| 0019 | b40fd15b | nothing |

**The tree after all four: 0129b897b7a00b0545dd09eb4b6a49dbda057e03**, without a new build. Made a second time from the files, in a clean work tree: the same.

**Tried,** in Chromium: the gate; first_persona, usage, login, accounts, sealed_page, browser_notes, letters_way, your_key, two_tabs, swap, along, lives_on, letter_page, letters, open_letter, openlock, sent, feedback_page, device, identity_file. The rest runs. **Not tried:** a real phone, Safari, Firefox, and 1205 or 1210 beside them.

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
