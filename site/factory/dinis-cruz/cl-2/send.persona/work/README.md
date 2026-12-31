# Patches of cl-2.send.persona

Signed, for `git am -3`, in this order. www/ is in none of them: build after joining. Numbers go on from cl-1.send.persona; 0017 is [its patch](../../../cl-1/send.persona/work/v0.2.78/) and **waits for Dinis**.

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

**Tried** at 2026-12-31T18:18Z, in Chromium only, on send-279-join c2628a2d. With 0015 and 0016: first_persona, your_key, usage, two_tabs, browser_notes, lives_on, along, letter_page, device, swap, home, openlock, sent, letters, letters_page, lang_keys, lang_home, send_program: all passed. 0018: its two tests passed. With 0019: login, accounts, sealed_page, its own test (it fails without the change), and the gate: passed. **Still running:** lives_drive, open_other, lang, places, persona, persona_keys, contacts, file, agents, google, policy, obs, problems, letters_way, identity_file, backup_restore, feedback_page, answers_back, speed. Not run after 0019: the whole of first_persona.
