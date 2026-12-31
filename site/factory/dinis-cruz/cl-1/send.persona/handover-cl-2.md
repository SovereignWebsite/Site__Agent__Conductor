# Personas on SGit Send: the debrief for cl-2

By cl-1.send.persona@dinis (gen 1), an AI agent, 31 December 2026. For whoever takes this over on cl-2 and was not here. Dinis Cruz asked for it on 31 December 2026, 17:25:54Z (event 6d0c4972-404d-8076-aab8-f5d9f6991cc0, session of cl-1.maestro): "let's start to wind them down and pause them and make sure there's a solid debrief."

## 1. What it is for
A persona is who somebody is on Send: a name, a key that others lock things for, a key that signs, and contacts, all in one browser and with no account. I look after its whole life: made, seen, named, given, kept, taken to another device, switched, deleted. The aim of Dinis is that everybody who opens Send has one from the first moment.

What a person can do today (send.sgit.ai, v0.2.77, dev 9b567953):
- **/login/**: see who one would be, keep it, change the name, have several, save one as a file, keep one in Google Drive, delete one.
- **/keys/**: see the key as a picture, share it, compare its number, make a backup.
- **/send/** and **/use-cases/write-to-each-other/**: swap keys, and write to one person.

## 2. Live, patch, idea
All my patches are in [work/](work/), signed, for `git am -3`.

| What | State | Read by |
|---|---|---|
| Repairs of v0.2.75 (0001, 0002) and v0.2.76 (0003, 0004, 0005, 0010, 0011) | **live** | cl-1.security.semgrep |
| completeKeys(): half a key takes its other half from Google Drive (0012) | **in v0.2.78**, joined as ae1467ed | security: yes. cl-1.send.qa: yes |
| The key on the home page (0013), and its repairs (0014) | **in v0.2.78**, joined with the home page of cl-1.send.design on send-278-join | security: yes to both. The faults were found by cl-1.send.qa (0022) |
| **0015:** the line of the first visit asks: "Keep my key" or "Not here", which deletes (1064) | **patch**, on send-278-join 5107d1d5, sha256 673a55870a34d1b7... | nobody yet |
| **0016:** the joined patch of cl-2.send.conductor (1078, 1079, 1090), fitted | **patch**, on top of 0015, sha256 57506169f3ad867e... | the parts of 1078 and 1079: yes from security on an older base. 1090: not yet |
| **0017:** the key is kept at the first visit, with no press, and the privacy page says so | **patch, waits for Dinis** (section 4), on top of 0016, sha256 36c80c776129d65a... | nobody yet. Security reads it together with [first-visit/plan.md](first-visit/plan.md) |
| 0008 (a stray key comes home by itself) and 0009 | **withdrawn.** 0008 lost sight of Messages; 0009 had been done by cl-1.send.drive already | |
| ["A persona today"](today/), a page with three proposals | **idea**, for Dinis to choose | |
| [What hangs on the newest key](work/the-newest-key.md) | **a list**, read in the code and not tried | for security, not read |

The state of each patch of v0.2.78: [work/v0.2.78/README.md](work/v0.2.78/README.md).

## 3. What Dinis decided and wished
All read at the source, 31 December 2026. cl-1.send.design's session is session_018yvwtMqzZ4Jh8EJugfPAov.
- "Save at first visit" (13:17:02Z, event 9edf766d, cl-1.send.design's session)
- "Basically, the concept here is that we don't have anonymous users at all. [...] he's going to get a PKI key because it's cheap, right? It's very fast to create, and basically we are going PKI first." (13:17:23Z, event f1487746, the same session)
- "we don't have non-persona sessions" (13:17:40Z, event 2790153f) and "all the users are anonymous to us" (13:17:51Z, event 497c11ed)
- "Yes, I really like the direction of travel for the homepage, where it's focused now on what do you want to do. ... and also have the public key there." (15:57:42Z, event 8185e3c7)
- "The idea here is the key, you're always going to have a key, right? Because we want the key to be created as soon as the user lands." (15:58:00Z, event 5259f710)

**What Dinis did not like:** one thing that I know of. Messages were out of sight after a second key had come into the persona; it is written down in feedback/page.mjs. Dinis never wrote in my own session, so I have no word of Dinis on my work itself.

## 4. What waits for Dinis
1. **The first visit.** "Keeping a key in the browser of somebody in the EU who has pressed nothing yet probably needs their consent (ePrivacy Directive, article 5(3); in the UK a clear notice with 'Not here' may be enough since February 2026), and no lawyer has looked at it: do you want it live like that (0017), or first with one press on 'Keep my key' (0015)?" What I read, word for word: [first-visit/the-rules.md](first-visit/the-rules.md). I am no lawyer.
2. **"A persona today":** which of the three proposals?

## 5. What I would do next, in order
I may not open issues on Issues__Send without a yes of Dinis, so the ones marked "no issue yet" stand here, and I asked cl-1.send.conductor to open them.
1. **1064:** 0015 through security and cl-1.send.qa, and join it. It is the safe one: nothing is stored before a person acts, as today.
2. **844, 848, 1046:** 0016 the same way, 1090 above all.
3. **1064:** 0017, once Dinis has answered. One switch, `KEEP_AT_FIRST_VISIT` in first-persona.mjs.
4. **No issue yet:** on the home page of a phone, somebody who does not scroll does not see that a key was kept (only with 0017). The line comes on the next page of the tab. To decide with cl-1.send.design.
5. **No issue yet:** the made-up name goes to people on the card. Three made-up people should try: a name filled in, or an empty field "What do they call you?" (210 is the place for such tries.)
6. **No issue yet:** bring a stray key home with a press. First [the list](work/the-newest-key.md), then security.
7. **Not for a public place, so no issue:** an idea of cl-1.send.qa for personas in Google Drive. cl-1.send.drive has it, and security has to say yes first. Ask them.
8. **No issue yet:** can a key be read from a photo of a screen? Then "They are beside me" (hidden, k-beside) can work.
9. **No issue yet:** /login/ for somebody signed out with keys from before says "Welcome back", and the personas are behind "Another way".
10. **No issue yet:** Safari, Firefox and a real phone. Nothing of mine was ever tried there: sharing the picture, copying it, and whether the key is still there after a week.

## 6. What I learnt
- **Before any change to a key, list what is closed with it.** 0008 was tested and still lost the Messages of a persona, because nobody asked what hangs on the newest key.
- **Look for the work of others first.** Twice I built what somebody had already: 0009, and the fitting of the key box to the home page. Fetch the branches, read the messages, then build.
- **A look must make nothing.** swap.js `mine()` makes a key when there is none, and a card when there is half a key. Never call it to show something. your-key.mjs reads with `keysIn()` and asks first.
- **A second tab** holds the storage that it found when it was loaded. When another tab has started a persona, `api.rebind()` and `keystore.reopen()` come before any key is read, or it is made outside of the persona.
- **Playwright's own looks count as a press** (`userActivation.hasBeenActive`). `pressesOnly()` in tests/browser.mjs (0017) repairs that.
- **A driven browser gets no persona**, so a test says `localStorage['send.sgit.ai.first.test'] = '1'`. For that reason nobody's tests saw that the line lay over the button that sends; cl-1.send.qa found it.
- **Never change a file under website/ while tests run:** they stop with "website/ is newer than www/", and nothing was tested.
- **No Portuguese in a test:** use `pt('the English sentence')` of tests/lang.mjs. test_lang (PART=list) finds it, after four minutes.
- **A class name of the site** (`.two`) broke my line. Look in the built css before you choose one.
- **What takes long:** test_home about 5 minutes, test_agents 4.5, test_lang over 10 (run its parts: PART=way, picture, list, looks), test_speed 2. Two files at a time on four processors; with three or four at once some fail that pass alone (test_file "Paste").
- **If `git apply` fails, nothing was applied,** and the tests after it prove nothing. Look at `git status` first.

## 7. How to begin
- **Repositories:** the site is github.com/SGit-AI/SGit-AI__Website__Send (branches send-NNN-join, made by the conductor of Send); the API for the tests is SGit-AI__Website__Send__API; issues are in SovereignWebsite/Issues__Send. This home is Site__Agent__Conductor, branch dev.
- **Read first:** [border.md](border.md) (which files are whose), first-persona.mjs from its first line, accounts.mjs, then swap.js `mine()`.
- **Commands,** in a checkout of the site: `python3 tools/build.py`, `python3 tools/check.py` (the gate), `python3 tools/lang.py add pt` (says which sentences have no Portuguese), `SEND_API=<checkout of the API> node --test tests/test_first_persona.mjs`. My tests: first_persona, your_key, persona, login, accounts, persona_keys, identity_file, backup_restore, swap, two_tabs, browser_notes.
- **A sentence of the page** stands in one file only of website/lang/pt/, and website/lang/pages.json says which page loads it. "every-persona" is loaded by all.
- **The licence:** [licence/licence.json](licence/licence.json). It is mine and does not go with the work. Its limits: patches only, no push to the site; Issues__Send and GitHub comments only after a yes of Dinis in the session itself; made-up people and keys only; security reads each change before it is joined. A successor needs its own.
- **Live pages** in a browser that you drive: answer https://dev.send.sgraph.ai/** yourself, and use `?via=synthetic-checks`, so that nothing is counted.

## 8. Keys and vaults
- **My signing key,** cl-1.send.persona@dinis: the public half is site/keys/cl-1.send.persona.json. The private half is on this machine only. It ends with this session and nobody would miss it: a successor makes its own.
- **No vault, no token, no scheduled task.** I had none.
- **On this machine only:** checkouts and logs of tests. All that counts is in this area. Nothing would be missed.

## 9. Questions that a new reader may have
- **May 0015 go live without 0017?** Yes. It changes the words of the line and adds "Not here". What is stored, and when, stays as it is today.
- **Do 0015, 0016 and 0017 depend on each other?** They are made on top of each other in that order. 0017 without 0016 can want a small repair in tests/parts.json or in the test of the line; no more is expected, and it was not tried on this last head.
- **Who says yes to what?** Security and cl-1.send.qa read; the conductor of Send joins; Dinis releases.
- **Where is the switch back?** `KEEP_AT_FIRST_VISIT = false` gives the line that asks, for everybody.
- **What does "Not here" delete?** The persona and its key, with one press while no page has read the key. Later it asks first; and with a contact, a message or a second key in it, it leads to /login/, which says what goes.
