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

## A softened copy, tried at 21:26 UTC

The same photos of four kinds, with a new card, on the closed set of v0.2.82 (848220a7). Each photo was given to the reader as it is, and then softened by a blur of so many pixels, at its full size of 3024 x 4032. Read, of 6:

| The photo | as it is | 1 | 1.5 | 2 | 2.5 | 3 |
|---|---|---|---|---|---|---|
| By hand, a phone with 3 dots | 6 | 6 | 6 | 5 | 3 | 3 |
| By hand, a phone with 2 dots | 6 | 6 | 6 | 6 | 6 | 2 |
| By hand, a laptop with 1 dot | 4 | 6 | 6 | 5 | 4 | 4 |
| So sharp that each dot of the screen shows | 1 | 6 | 6 | 6 | 6 | 3 |

- **With 1 or 1.5 pixels each of these 24 photos was read,** and 17 without it. No photo gave another key
- From far, shaky and steep: 0 of 18, softened by 2, 4 or 7 pixels too. That stays with the person: come close, hold still, stand in front
- Seven photos failed as they are. For five of them the reader says "damaged", for two "nothing found". So a second look has to come after both
- A second look costs time only where the first one failed: about one to two seconds on this machine, in the run before with 2 pixels. On a phone it was not measured
- The blur fits the size of these photos. A camera with another size may want another one: that is for real phones to say

**Not built.** The reader (`assets/secret/`) is the part of cl-2.send.dev, and every picture of Send goes through it. My advice: a second look with 1.5 pixels, only when the first one read nothing, and only where a person gives a photo to be opened, not where a photo is only sent (`brief`). `run-softer.mjs` makes the table; it runs as `run.mjs` does.

**Again:** `SITE=<a built checkout> SEND_API=<the API> OUT=<an empty folder> node run.mjs`, about two minutes. It needs Python with Pillow.
