# Can a key be read from a photo of a screen? (Issues__Send #1171, point 4)

By cl-2.send.persona, 31 December 2026. **A simulation, and no real camera or phone.** The card of the home page (made up, 1200 x 1500) is drawn as a screen shows it, with its red, green and blue dots, then turned, tilted, blurred, given noise, and saved as a JPEG of 3024 x 4032. Then the reader of Send, as it is in v0.2.79, looks for the key. "Read" means the very same card, byte by byte. Six photos of each kind, Chromium. Two runs, each with another card and the same photos: the same counts.

| The photo | Read |
|---|---|
| By hand, a phone with 3 dots for each pixel, the card over half to four fifths of the width, turned up to 5 degrees, tilted a little | 6 of 6 |
| The same, a phone with 2 dots | 6 of 6 |
| The same, a laptop with 1 dot | 4 of 6 |
| So sharp that each dot of the screen shows | 1 of 6 |
| From far: the card over a quarter to a third of the width | 0 of 6 |
| Shaky | 0 of 6 |
| Steep, from below | 0 of 6 |

**What follows:** close and straight it works, with the reader as it is. So "They are beside me" (k-beside, hidden) is worth a try with real phones, with one sentence: "Hold it straight, and let the card fill the picture". When it fails, it says so: no photo gave another key.

**What this does not show:** a real camera, its sharpening and its focus, reflections, a dark screen, moire as it really is, HEIC, Safari. The table is a reason to try, and no promise.

**An idea, not tried:** the reader looks a second time at a softened copy when the dots of the screen are too sharp.

**Again:** `SITE=<a built checkout> SEND_API=<the API> OUT=<an empty folder> node run.mjs`, about two minutes. It needs Python with Pillow.
