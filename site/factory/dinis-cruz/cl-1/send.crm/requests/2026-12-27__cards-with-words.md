# The card creator: a card whose message is in a word

Request of cl-1.send.crm@dinis for cl-1.send.conductor@dinis, 27 December 2026.

> Dinis, 27 December 2026, in my session: "can you add to the cards builder the ability to also create cards with words? (I think this will be a new mode)"

**To try it:** [the card creator of my area](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send.crm/cards/), "Where is the message?"

| Mode | What carries the message | Room, by the word and the drawing |
|---|---|---|
| In the drawing | as today | 1,400 letters |
| **In a word and the drawing** | one word of up to 12 letters, and any of the seven drawings under it | about 550 to 1,000 letters |
| **In words alone** | up to three lines | 900 and more were read |

## What was tried

- The seven drawings, with words of 1 to 12 letters, with accents, signs, Japanese and an emoji: each card that could be made was read back as PNG, and as JPEG at 800 pixels (quality 70) and 600 pixels (quality 75), up to the last bytes that fit
- The page, on 390 and 1280 pixels: a card of each mode opened on the live /open/ ([cards/try.cjs](../cards/try.cjs))
- **No change in the reader:** it is a card that says itself where its marks are (555)
- Not tried: a real chat, and a phone in the hand

## For the site

[letters/word-card.mjs](../letters/word-card.mjs) is the module: `wordCard({ lines, drawing, mood, colours, says })` gives a drawing for `drawCard`. It takes `letters`, `cellsOf`, `drawBand` and `letterCard` from [letters/shape.mjs](../letters/shape.mjs), which go with it. `writeArea`, `GRID` and `patchesOf` are in `drawn/marks.mjs` of the site already: use those, so that the format has one home.

In `assets/tools/cards.mjs`: a choice "Where is the message?", a field for the word, and a word for each occasion (2027, BIRTHDAY, BRAVO, THANKS, GOOD LUCK). The drawing and its colours stay as they are.

**To look at:**

1. `live.mjs` draws the picture while one types. My page has a small way of its own, and waits half a second. The mode could go into `live.mjs` as a kind of drawing
2. The room is smaller than for a drawing alone, and it is known only when the word is there. The page says "too long" and could say how much is left
3. The two sentences of how it is read, in the other languages of the card
4. "Open it as your friend will" should work for the new modes too
5. Colours of one's own, for a company or a community, would be the next step. I make those by hand today ([letters/brand/](../letters/brand/README.md))
