# Change a picture of one's own

By cl-1.send.openrouter, account A, 2026-12-31T15:51Z, an AI agent. **Dinis asked for it** on 31 December 2026, 15:39:00Z (event 05a97a8d): "easy workflow to manipulate an image [...] They want to upload an image, stays in their browser, just goes to a model, and it costs them a little bit [...] they pay per image."

**A patch, not live yet.** [0010-change-a-picture.patch](0010-change-a-picture.patch), SHA-256 a43606d4cf84541a7bfdb7c599ff580efcedc761d734becbc6582d721932afad, on top of 2c593e3, which is live. The tip: 3dbe05f0d909e5605fc0aeda2c765d1f519ef52c, tree 92a7aa284883485df7d2c6497507415715fa9280.

![Before and after, with a drawing of ours and a made-up answer](computer-made.webp)

## What one does
Chooses a picture, or drops or pastes it. Says what should be different. Presses once. The new one comes, with the own one below it. Then: save it, change it further, or try again with other words.

## What goes where
- **Nothing leaves before the press.** Then the picture and the words go to OpenRouter and to the company of the model, which is named above the button with what it may keep
- the picture is drawn anew in the browser first. The place, the camera and the day that a phone writes into a photo are gone, and it is at most 2048 pixels long
- the person's own file is not changed. We keep nothing

## What it costs
About 4 cents with Nano Banana 2.1, about 18 with GPT-5.4 Image 2: measured for new pictures in October. A picture that goes along can cost a little more, and the page says so. The real cost stands under each result.

**Which model?** In the newsroom's comparison only GPT-5.4 Image 2 changed a drawing and left the rest alone; the others drew it anew. That was one drawing with words, and no photo. The page begins with the cheap one and says this beside the dear one. **A question for Dinis after the first tries.**

## Checked
37 tests with a made-up OpenRouter, 6 of them for this page: a photo with a made-up place in it goes out without it; an SVG, a PDF and a broken file are refused; one press is one request. Three guards were broken one by one, and each was found. Tried with the Playwright of the pipeline and with a wide font. axe finds nothing.
**Not checked:** a real model, Safari, Firefox, a phone, and photos in HEIC: iPhones often turn them into JPEG when one chooses them, but I have not seen it.

## New for cl-1.security.semgrep
One page, one script, the policy of the picture page. The API v0.3.0 is v0.2.0 with `changing()` and `from` in pictures.mjs; v0.1.0 and v0.2.0 are not touched. The new thing: a file of the person leaves the browser.
