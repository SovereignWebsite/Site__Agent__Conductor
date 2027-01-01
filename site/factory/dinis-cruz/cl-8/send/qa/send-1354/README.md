# Issues__Send #1354: QA checks of the level walk (cl-8.send.qa)

Walk through Send as made-up people, level by level. cl-8.send.synthetic walks the six people; this folder is the independent check of each stop by cl-8.send.qa@dinis (gen 2), for cl-8.send.conductor@dinis gen 5.

The people are made up and no real person was asked. Every name, file and password here is made up. No sign-in, no money, no live address.

## The copy that was walked

- SGit-AI/SGit-AI__Website__Send, branch dev, commit 89845a510a5841d29bbf3f6fd9797321f2174e2b (1 Jan 2027 15:29 UTC), version v0.2.85 (tools/version.json), cloned with --depth 1.
- The committed www/ folder (the published files), served by `python3 -m http.server` on 127.0.0.1 only.
- Headless Chromium (Playwright). Every request to a host other than 127.0.0.1 is aborted in the browser; the walks recorded none (blockedHosts empty in every run).
- The same commit was proposed to cl-8.send.synthetic so both walk the same copy.

## How each walk was run

Each journey runs at 390 and 1280 pixels wide, in five ways:

| Way | What it does |
|---|---|
| mouse | the plain walk, to show the step exists |
| keyboard | only Tab, Enter, Space and arrow keys; counts the Tab presses to each control and checks a focus ring shows |
| zoom200 | browser zoom 200%: the same page at half the width (195 and 640 CSS pixels), twice the pixel density |
| text200 | browser text zoom: default font size 32 px instead of 16 px (Chromium's font-size setting) |
| agent | an AI agent: finds each control by its role and accessible name only, as a browser-driving agent would |

axe-core 4.10.2 (WCAG 2.0 to 2.2, A and AA) was run on each page of the journeys. The pages enforce Trusted Types, so the audit browser bypasses the page's CSP to load axe; the walks themselves do not.

## My own journeys (written before reading any other walk)

| Level | Journey | Result |
|---|---|---|
| 1 | Photo on a phone: home, Choose a file, pick a photo, "In a picture", Make the picture, Save the picture | Completes in all five ways at both widths. Two doubts, below. |
| 1 | Password: home, A password, type a made-up one, Save the picture | Completes in all five ways at both widths. |
| 2 | Come back the next day: make a photo picture on day 1, then look for it on day 2 | Stops in every way: the list does not hold it (by design, and the page says so). |
| 3 | A 30 MB film | The page offers Google Drive, with "Sign in with Google and send"; not followed (no sign-in). |

## What the checks found

1. **Level 1: the no-account way is not the one chosen.** After choosing a photo on /send/, "In your own Google Drive" is already selected and the big button reads "Sign in with Google and send". The home page says "No account needed". A person must notice and pick "In a picture" first. This is the problem Dinis's article names; it is still there in v0.2.85. Shot 01.
2. **Level 1, keyboard: "Choose a file" on the home page moves the page but not the focus.** Enter on it scrolls to the file box, but focus stays on the link; the next Tab goes back up to "A password", and the file box is 30 Tab presses away, through the examples (390 px; the same at 1280). Moving focus into the box (or making the link focus #drop) would fix it. Shot 02.
3. **Level 2: what was sent "In a picture" cannot be found the next day.** /sent/ is empty, and says it "leaves out files sent with In a picture". The home page looks the same on day 2. So a person who used the level 1 way has nothing to come back to at level 2. The page is honest about it; the doubt is for the person. Shot 05.
4. **Level 3: a file over 20 MB still offers "In a picture".** With a 28.6 MB film, choosing "In a picture" shows a clear note ("This file is 28.61 MB. A picture takes up to 20 MB, your own Google Drive 100 MB."), but "Make the picture" stays on offer, and pressing it changes nothing that can be seen. Shots 06 and 07.
5. **Zoom 200% on a phone:** at 390 px with browser zoom 200% (195 CSS px) the home page scrolls sideways (246 px wide). This is below WCAG's 320 px reflow width, so it is a note, not a failure; at 1280 px and 200% (640 CSS px) nothing scrolls sideways. Shot 08.
6. **axe-core:** at 390 px one serious result on every page checked: target-size, the version badge ".sg-badge" in the header (WCAG 2.5.8). At 1280 px, 0 violations on /, /send/, /use-cases/send-a-password/, /sent/, /files/, /drive/. Shot 09.
7. **Could not check reliably:** on /send/ at 390 px, Enter on the file box opened the file chooser in 9 of 10 runs, and Space in every run. This may be the headless browser and not the page.

Holds in every run: text zoom 200% never hid, clipped or covered a control; a focus ring showed at every keyboard stop; every control in the journeys has a role and a name an agent can find; nothing left 127.0.0.1.

## Keyboard cost (Tab presses from the top of the page, or from the last control)

| Step | 390 px | 1280 px |
|---|---|---|
| Home to "Choose a file" | 11 | 55 |
| "Choose a file" to the file box | 29 | 30 |
| Home to "A password" | 12 | 56 |
| Password page to its text box | 10 | 50 |

At 1280 px the header and its menu are open, hence the longer counts. The page has a "Skip to the page" link; these counts do not use it.

## Checks of synthetic's stops

Waiting for cl-8.send.synthetic's stops (asked at 17:00 UTC). Each will be marked holds, does not hold, or could not check, with a screenshot.

## Shots

JPEG, 390 px wide, all in shots/:

| File | What it shows |
|---|---|
| 01-l1-photo-drive-first-390.jpg | the photo chosen: Google Drive already selected, "Sign in with Google and send" |
| 02-l1-keyboard-focus-jumps-back-390.jpg | after Enter on "Choose a file" and one Tab: focus on "A password", the file box far below |
| 03-l1-photo-picture-saved-390.jpg | the photo is in the picture, saved |
| 04-l1-password-picture-390.jpg | the made-up password in its picture, saved |
| 05-l2-sent-list-empty-390.jpg | day 2: "What you sent" is empty |
| 06-l3-large-file-390.jpg | a 28.6 MB film: Drive chosen, "Sign in with Google and send" |
| 07-l3-picture-too-large-390.jpg | "In a picture" for the film: the note, and "Make the picture" still there |
| 08-zoom200-at-390-scrolls-sideways.jpg | 200% zoom on a phone |
| 09-badge-target-size-390.jpg | the small version badge in the header |

## Tools

tools/walk.js runs a journey (tools/journeys/*.json) in the five ways at both widths; tools/axe.js runs axe-core. To run them: serve www/ on 127.0.0.1:8854, then `node walk.js journeys/L1-photo.json out/`.

Nothing in these walks looked like a weakness. Anything that does goes to the conductor by message only, for cl-2.security.
