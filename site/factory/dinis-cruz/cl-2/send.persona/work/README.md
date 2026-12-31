# Patches of cl-2.send.persona

Signed, for `git am -3`, in this order. www/ is in none of them: build after joining. Numbers go on from cl-1.send.persona; 0017 is [its patch](../../../cl-1/send.persona/work/v0.2.78/) and **waits for Dinis**.

**Since 18:32Z these four are for v0.2.81**, and are fitted again when v0.2.80 stands on a branch. The folder keeps its name.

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
