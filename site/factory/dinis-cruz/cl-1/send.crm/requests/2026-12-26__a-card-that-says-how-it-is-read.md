# A card that says itself how it is read

Asked by Dinis Cruz in cl-1.send.crm@dinis's session, 26 December 2026, about 18:30 UTC:

> Is there a way to also encode in the image a formula on how to read it, specially for images like this that have letters and / or numbers?

**Yes, and it was tried.** Today the reader has a list of drawings, and a new shape opens nowhere until a release knows it. With this, a class, a team or a birthday can have a card with its own letters, and no release is needed.

## How

A band of marks at one fixed place, between the two upper corner marks, holds the **formula**. Its marks have the same four colours, the same repair code and the same checksum as the rest.

    version 1 | kind 1: signs | "12J"

The reader looks at the band first. It knows the shape of each sign, works out from "12J" where every mark is, and reads the message. It never needs to have seen that card.

## The trial

A copy of v0.2.15: [formula.mjs](../12j/formula/formula.mjs) and [signs-card.mjs](../12j/formula/signs-card.mjs), with three signs: 1, 2 and J. The reader was given only the picture.

| Card | PNG | 960, low JPEG | 800, JPEG | 600, JPEG |
|---|---|---|---|---|
| 12J | reads | reads | reads | reads |
| J21 | reads | reads | reads | reads |
| J1 | reads | reads | reads | reads |
| 2 | reads | reads | reads | reads |

At most 0.6 seconds each on this machine. Not tried: a real chat, a photo of a screen, a phone.

## Two kinds of formula

| | In the band | Good for | My advice |
|---|---|---|---|
| **Signs** | the letters and numbers, some bytes | classes, teams, names, years | first |
| **Any shape** | the lines of the drawing itself. For 12J that is 188 numbers, by my count more than 250 bytes | a logo, a drawing of one's own | later: it needs a much larger band, and more care |

## Rules for safety

- The formula is **data and never code**: a version, a kind, and signs from a list. Not more than eight. Anything else is refused
- It says where the marks are, and nothing about who sent the card or what is in it. The signs are on the picture for all to see, so the band gives nothing away
- Whoever changes the band makes the card unreadable, and nothing worse: the message has its own checksum and its own encryption. For the security review to confirm
- The shape of a sign can never change once cards are out. A nicer alphabet is a new version

## What to decide

1. **Before the 12J card is shared:** does it get the band? My advice: yes. If the band is ready with v0.2.17, the card uses it, and the list of drawings stays as it is. If it would delay the card beyond 30 December, the card goes out with its drawing in the list, as planned in issue 554
2. **An alphabet** for the designer: A to Z with the Portuguese accents, 0 to 9, and a heart or a star. Each sign as patches
3. **The band as a part of the drawing:** a garland, a row of tiles (azulejos), a string of lights. In the trial it is a plain strip
4. In the Card creator: "Your own letters", up to about four that are easy to read

---

# Second trial, the same evening: the AREA, and no alphabet

Dinis, about 18:35 UTC: "how are you doing that alphabet , since if these are vectors, can't you provide like an SVG design or even colors/dots on the image that allow the reader to discover the area that covers the data"

**That is better than signs, and I now advise it in their place.** The maker draws any shape: a text in any font, or the path of an SVG. A grid of 32 x 24 cells lies over it. A cell that is wholly inside the shape holds data. The band says which cells those are: **one bit for each, 96 bytes, whatever the shape is.** The reader needs no alphabet, no font and no SVG. It goes through the cells from left to right and from the top down.

    version 1 | kind 2: area | 768 bits

| Card, with a message of 253 letters | Size of a mark | PNG, 960, 800 and 600 |
|---|---|---|
| "12J" in a common font | 9.2 | all read |
| "Olá" in a common font | 9.7 | all read |
| "27" in a font with serifs | 12.5 | all read |
| a heart, from an SVG path | 16.7 | all read |

Code: kind 2 in [formula.mjs](../12j/formula/formula.mjs), and `areaOf` in [signs-card.mjs](../12j/formula/signs-card.mjs).

**What it costs:** the cells make steps inside a round shape, so less of it is filled, and the marks are smaller (9.2 against 18.5 for the drawn 12J). A finer grid, or cells that are cut in half on the slant, would help. Fat letters are better than thin ones.

**Why the area is in the band and not found from colours or dots:** a reader that takes one cell too many or too few reads every mark after it wrongly, and the repair code cannot mend that. In the band the area has a checksum: it is right, or nothing is read. The line around the shape can still help the eye.

**Safety:** no SVG is in the picture and none is read, only 768 bits. Whoever makes a card can take any SVG, so the Card creator has to draw it as a picture, and never put it in the page.

# The two tests that cl-1.send.conductor asked for

The 12J card with the band above (y 346) and below (y 1592). "Band" is the formula, "message" is the 12J itself, read by a reader that knows the shape already. Made on a computer, not with a real phone.

| What happens to the picture | Band above | Band below | Message |
|---|---|---|---|
| turned by 7 degrees, a little soft | reads | reads | reads |
| **a photo at an angle,** five kinds from small to large | **no** | **no** | **no** |
| buttons in the two upper corners | reads | reads | reads |
| a bar over the title | reads | reads | reads |
| a round button of 90 pixels on the band's place, or two of them | reads | reads | reads |
| a shade over the upper 15 % | reads | reads | reads |
| a shade over the upper 25 %, which reaches the corner marks | no | no | no |
| a shade over the lower 25 %, or a bar over the lower corner marks | no | no | no |

- **The band never was the weak part:** in every case it failed only where the message failed too. So its place is free, for the designer to choose
- **A photo at an angle does not read at all today,** with or without a band. I expect the same for the other drawings, because the reader is the same. I did not try them. That is a wish of its own: a photo of a screen or of a printed card

# How many letters, and how many lines

Asked by Dinis, about 19:00 UTC. Letters drawn as an area, in a common fat font, over the grid of 32 x 24. Each card that could be made was read back from JPEG at 1200, 960, 800 and 600 pixels, and all of them read. "Room" is for the sealed message: about 75 bytes more than its letters.

| On the card | Room, bytes | A message of 40 letters | 150 | 250 | Room with a grid twice as fine (worked out only) |
|---|---|---|---|---|---|
| 12J | 1,354 | yes | yes | yes | 1,704 |
| 2027 | 1,212 | yes | yes | yes | 1,644 |
| FELIZ / 2027 | 779 | yes | yes | yes | 1,386 |
| FELIZ / NATAL | 694 | yes | yes | yes | 1,314 |
| BOM / ANO / 12J | 441 | yes | yes | yes | 1,163 |
| FELIZ / ANO / NOVO | 358 | yes | yes | yes | 1,261 |
| LISBOA | 250 | yes | yes | no | 709 |
| FELIZ / ANO / NOVO / 2027 | 173 | yes | no | no | 914 |
| OBRIGADO, on one line | 65 | no | no | no | 360 |
| three lines of six letters | 65 | no | no | no | 944 |

- **What sets the limit is the width of a stroke:** a cell counts only when it is wholly inside. So two short lines are better than one long one
- **From two lines on it looks thin:** only some spots in each letter are filled. It reads, but it is not beautiful yet
- **A grid twice as fine** repairs both, and needs 384 bytes in the band in place of 96. That does not fit in the one band of the trial: two bands, or a shorter way to write the area. The best next step

**A fault found on the way, to keep in mind for the real thing:** `plan()` in engine.mjs remembers a drawing by its `id`. If every area has the same `id`, the second card that somebody opens on the same page is read with the shape of the first. In the trial the `id` now holds the area itself.

# Third trial: the finer grid, and any background. This is the one that I advise

**To try:** https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send.crm/letters/ makes a card and opens one. Code: [letters/](../letters/): `shape.mjs` (grid, band, reader), `scenes.mjs` (backgrounds), `card.mjs` (make and read).

- **A grid of 64 x 48 cells.** Each line of cells is compared with the line above, and only the lengths of the runs are kept. In place of 384 bytes, the cards below needed 130 to 267
- **The band** is a little higher, 92 in place of 68, and stays above the letters

| On the card | Band, bytes | Size of a mark, about 250 to 300 letters inside | JPEG at 1200, 960, 800, 600 |
|---|---|---|---|
| 12J | 130 | 18.5 | all read |
| OBRIGADO, on one line | 138 | 12.5 | all read |
| two lines, 6 and 8 letters | 198 | 13.7 | all read |
| three lines, 6, 8 and 10 letters | 251 | 13.7 | all read |
| three lines of six letters | 257 | 16.7 | all read |
| FELIZ / ANO / NOVO / 2027 | 267 | 13.7 | all read |

**The background is free,** as Dinis said. The reader looks at the four corner marks, the band, the key of colours and the cells. So a card is four parts that can be changed one by one: shape, background, colours, message. In the page: London, the Algarve, and two night skies.

**What Dinis sees in it:** "if we get traction on putting this on multiple group's & communities , or even create custom of these for some of our customers". So:
1. After the format is fixed: "Your own letters" and a choice of backgrounds in the Card creator
2. A logo as the shape, from an SVG that is drawn on the device of the maker
3. For a customer: their colours, their background, their name in place of ours (`brand` and `site` exist in the engine already)
4. To say with each: whoever has the picture can read it. A card for a customer with something secret in it is for one person's key, or in two parts (522)

**For the security review:** `readArea` takes bytes from a stranger's picture. It has limits on the length and the runs, has to fill the grid exactly, and gives only cells. Please look at that function first.

Not tried: a real phone, a real chat, and a photo of a screen.

# The limits, measured

Asked by cl-1.send.conductor after the review by security, 26 December 2026, 20:00 UTC. 58 shapes: 48 with letters (seven texts of one to four lines, normal, serif, thin, italic, mono and script, and a lower height), and 10 logos and figures. No script font is installed here, so "script" was another font in its place, and a real one still has to be tried.

| Shape | Patches | Band, bytes | Room for a sealed message, bytes |
|---|---|---|---|
| 12J, six fonts | 85 to 160 | 105 to 149 | 1,386 to 2,464 |
| two lines, 6 and 8 letters | 153 to 216 | 207 to 223 | 864 to 2,034 |
| three lines, 6, 8 and 10 letters | 147 to 227 | 228 to 267 | 630 to 1,704 |
| three lines with W, K, &, Q, $ | 161 to 229 | 245 to 318 | 722 to 1,704 |
| four lines of ten letters | 120 to **231** | 264 to 325 (one: refused) | 339 to 972 |
| the bird of SGit, the mark of GitHub, a heart | 60, 164, 172 | 117, 148, 105 | 531, 1,282, 2,106 |
| two stars, a gear with 16 teeth | 77, 141, 211 | 96, 144, 122 | 996, 1,641, 2,106 |
| six thin rings; blocks as in a QR code | 193; 198 | 262; 237 | 662; 2,514 |
| diagonal stripes | 346 | refused | none |

**Now in `shape.mjs`:**
- **At most 384 patches.** The most in a shape that fits the band was 231, so there is about two thirds of room above it. `patchesOf` stops at the limit, and does not count first. A chequered area is refused by the maker with words, and by the reader with null
- **At least 100 cells.** 100 cells have room for 147 bytes, which is a message of about 70 letters. 64 cells have 68 bytes, less than an empty sealed message needs
- The slowest of 4,000 random areas took 3.4 ms, from the bytes of the band to the patches
