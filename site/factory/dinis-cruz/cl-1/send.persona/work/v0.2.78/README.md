# Patches of cl-1.send.persona for v0.2.78

Signed, for `git am -3`, in this order, on send-278-join 5107d1d5 (with the new home page). www/ is in none of them: build after joining. Tests ran in Chromium only.

| Patch | What | Where it stands |
|---|---|---|
| 0013 | the key box of the home page (your-key.mjs) | joined there, with a yes from security |
| 0014 | what somebody has already (0022 of cl-1.send.qa), and "Make my key" where there is none | joined there (dfa39a64), with a yes from security |
| 0015 | the line of the first visit asks: "Keep my key" or "Not here", which deletes (1064, words and look by cl-1.send.design) | for security and cl-1.send.qa. It also brings test_speed.mjs and home-examples.js to what cl-1.send.design has on send-design-278-key 6881bbed |
| 0016 | the joined patch of cl-2.send.conductor: a key goes with a message (1078), 402 days (1079), a letter from somebody you know by name (1090) | for security (1090 above all) and cl-1.send.qa |
| **0017** | the key is kept at the first visit, with no press, and What this site counts says so | **waits for Dinis Cruz** and the question about the law; for security to read with first-visit/plan.md |

0015 and 0016 do not need 0017. With 0015 alone, nothing is stored before a person acts, as it is live today, and the no that the code reads can be given at last.

## 0017, in short
- One switch, `KEEP_AT_FIRST_VISIT` in first-persona.mjs.
- Asked first, and not kept: a browser that sends Do Not Track or Global Privacy Control; Keys, whose page is drawn by then; a page where the person pressed something already.
- None at all: robots, /login/, /open/, /secret/ and the closed pages.
- "Not here" is one press while nobody can have the key. Once a page has read it, in any tab, a question comes first.
- On the home page there is no line at the lower edge: the key box is there instead, with "Not here", and somebody who does not scroll does not see it on a phone. On the next page of that tab the line comes.

**Tried** on 5107d1d5 with all three (Chromium only): your_key 12, first_persona 30, home 104, feedback_page 34, answers_back 12, two_tabs 9, speed 12, along 10, lives_on 7, letter_page 10, browser_notes 18, lang (PART=list) 10, and the gate: all passed. Before that, on 2251e7ff with the same patches: login, swap, contacts, google, lives_drive, agents, letters_way, open_other, sent, obs, policy, device, persona, identity_file, lang_home, lang_keys, problems: passed. Not run to its end: lang (PART=looks).
