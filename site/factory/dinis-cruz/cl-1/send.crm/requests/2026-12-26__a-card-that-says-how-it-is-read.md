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
