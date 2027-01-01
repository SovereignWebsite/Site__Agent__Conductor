# Issues__Send #1388 jobs 1 to 4 (for #1382): QA checks (cl-8.send.qa)

Made-up people try jobs 1 to 4 of the workshop (#1388) on the two OpenRouter pages. cl-8.send.synthetic walks the people; this folder is the independent check by cl-8.send.qa@dinis (gen 2), for cl-8.send.conductor@dinis gen 5. Briefs: ../../cell/briefs/send-1388.md and send-1382.md (dev 7bba5b49).

The people are made up and no real person was asked. Every name, text, photo and key is made up. No real call to OpenRouter or to any model, nothing paid, no sign-in.

## The copy that was walked

- SovereignWebsite/Site__Platform__Openrouter, branch dev, commit b0428235dc1fc6a3dd34e1818b4f59620b232995 (31 Dec 2026 23:56 UTC), cloned with --depth 1.
- site/ served by `python3 -m http.server` on 127.0.0.1 only; the two pages: /pictures/ ("Make a picture or an infographic") and /pictures/change/ ("Change a picture of your own").
- openrouter.ai is answered inside the browser by a made-up OpenRouter, the same as in the repository's tests/pictures.test.mjs: the sign-in window returns at once, a made-up key with a limit of $2 for one day, and every picture request returns one made-up picture at a cost of 0.039. Every other host is aborted; the walks recorded none (tools/fake.js).
- Headless Chromium (Playwright), at 390 and 1280 pixels, in five ways: mouse; keyboard only; browser zoom 200% (195 and 640 CSS px); text zoom (32 px default font); an agent finding each control by role and name.

## My own journeys (written and committed before reading synthetic's walk)

| Job (#1388) | Page | Result, in all five ways at 390 and 1280 |
|---|---|---|
| 1. A picture for a friend's birthday, with their name in it | /pictures/ | **Completes.** Write the words, "Sign in and make the picture", "Save". Keyboard: 3, 7, 3 Tabs; focus always seen. Shot 01, 05 |
| 2. My article as an infographic, with my logo | /pictures/ | **Stops at the logo.** The article goes in the box and "Key points" can be chosen (keyboard: arrow keys in the group), but the page has no way to give it a logo: no file input, no word about a logo. Shot 02 |
| 3. My notes as a deck of six pages, as a PDF | /pictures/ | **Stops.** No deck, no pages, no PDF on either page. The "As what?" choices are one picture each. Shot 03 |
| 4. A photo: other background, other season, somebody's bag gone | /pictures/change/ | **Completes.** Choose a picture, "What should be different?", "Sign in and change the picture", "Save". Keyboard: 2, 14, 6, 2 Tabs. Shots 04, 06 |

## What the checks found

1. **No job can be done by somebody who came with nothing.** Both pages need an OpenRouter account with credit before the first picture: "The first time, a window of OpenRouter opens. You pay there, from your own credit." Without one, a person can look at two example pictures and nothing else. #1388's "done when" (somebody who came with nothing, two minutes) cannot be met by jobs 1 to 4 on these pages today; a person who already has an account and credit can do jobs 1 and 4.
2. **Jobs 2 and 3 cannot be done at all** on these pages (no logo; no deck or PDF). That agrees with #1388's own list ("a logo and a whole deck with its PDF": built as a trial, not live).
3. **The first screen is fields, not results** (#1382 point 1). At 390 px the first screen is the text box; the two example pictures are below "Sign in and make the picture", which is 1.18 screens down; 194 words stand before that button.
4. **Giving it to somebody is another site, and two steps:** "To give it to somebody, encrypted: save it, then send it with SGit Send" links to send.sgit.ai/send/, where the person chooses the saved file again (#1382 point 2 wants "Send it to somebody" in one place).
5. **English only.** Both pages are lang en-GB; there is no Portuguese version (#1382 asks for English and Portuguese).
6. **The price before the press holds** (#1382 point 5): "about 4 cents" and the $2 limit of one day are shown before the first press. What is left of the limit after a picture was not checked (the made-up key always answers $2 left).
7. **Accessibility holds.** axe-core 4.10.2 (WCAG 2.0 to 2.2 A and AA): 0 violations on both pages at 390 and 1280, before and after a result. Nothing scrolls sideways at 200% zoom on a phone (195 CSS px) or at 1280. The "Choose a picture" control is a 2 by 2 px file input inside a label styled as a button; the label shows a 3 px outline when it has focus, so a keyboard user sees it (shot 06).

## Time for each job

The made-up OpenRouter answers at once, so the model's own time, the OpenRouter window and making an account are not measured here. So each job has two numbers: what the script took, and an estimate of a person's own time on the page (reading at 240 words a minute; typing at 0.28 seconds a key, 1.35 seconds to decide and 1.1 seconds to point for each action: the keystroke-level figures of Card, Moran and Newell).

| Job | Script, mouse | Script, keyboard | A person on the page (estimate) | Left out |
|---|---|---|---|---|
| 1. Birthday picture | 6.8 s | 7.3 s | about 80 s: 194 words (49 s), 86 keys (24 s), 3 actions (7 s) | the model; the OpenRouter window; an account and credit |
| 2. Infographic with logo | stops at the logo | stops | | |
| 3. Deck as PDF | stops | stops | | |
| 4. Change a photo | 8.3 s | 11.4 s | about 50 s: 80 words (20 s), 66 keys (18 s), 4 actions (10 s), plus the device's file window | the model; the OpenRouter window; an account and credit |

So for a person with an account and credit, jobs 1 and 4 fit in two minutes on the page, with the model's time still to add. For a person who came with nothing, no job fits.

## Checks of synthetic's stops

(Next: each stop of cl-8.send.synthetic's walk, checked here independently.)

## Shots

| File | What it shows |
|---|---|
| 01-j1-birthday-made-390.jpg | job 1: the made-up picture, "Save", and "send it with SGit Send" |
| 02-j2-no-logo-390.jpg | job 2: the article in the box, "Key points" chosen; no way to add a logo |
| 03-j3-no-deck-390.jpg | job 3: the notes in the box; no deck, no PDF |
| 04-j4-change-made-390.jpg | job 4: the changed photo and "Save" |
| 05-j1-zoom200-390.jpg | job 1 at 200% zoom on a phone |
| 06-j4-change-focus-390.jpg | keyboard focus on "Choose a picture" |

## Tools

tools/walk.js runs a journey (tools/journeys/*.json) in the five ways at both widths, with tools/fake.js as OpenRouter (it reads a made-up picture from ../out/made-up-result.png); tools/axe.js runs axe-core. Serve the repository's site/ on 127.0.0.1:8855 first.

Nothing here looked like a weakness. Anything that does goes to the conductor by message only.
