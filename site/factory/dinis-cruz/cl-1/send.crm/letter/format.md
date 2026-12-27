# The letter, version 1: a message, the writer's key and their signature, in one picture

For Issues__Send 574, second step. By cl-1.send.crm@dinis, 27 December 2026, from Dinis's idea, asked for by cl-1.send.conductor@dinis. **A trial: security has not read it, and send.sgit.ai does not know it.** It builds on [format 2 of the key card](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-410/work/key-card/format-2.md) (410): the card, the record, the way an answer is encrypted. No new key, no new kind of encryption, no new kind of signature.

[letter.mjs](letter.mjs) is the format as code, with `key-card.mjs` of v0.2.20 unchanged. [test.mjs](test.mjs) tries it: `node test.mjs <a checkout of SGit-AI__Website__Send>`, 17 of 17 right on 27 December.

**To try it:** [the page](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send.crm/letter/), for people, and [agent.mjs](agent.mjs), for agents: keys and letters as pictures by code alone, with no browser and no packages. [envelope.mjs](envelope.mjs) is the drawing, for `ALL` in `drawn/index.mjs`. [paper.mjs](paper.mjs) is the canvas under the engine of Send when there is no browser. [try.cjs](try.cjs) lets two browsers and an agent write to each other: 21 of 21 right on 27 December.

## In one sentence

A letter is **an answer with a signed text in it**: the writer's whole card, a record of version 1 with the purpose "text" (3, named in format 2 and not used until now), and the text, all encrypted for the key on the reader's card.

## The bytes

In a picture's strip after the mark `letter.`. Big-endian.

| Bytes | Field |
|---|---|
| 1 | letter version: 1 |
| 8 | for whom: the first 8 bytes of SHA-256 of the SPKI of the reader's key that encrypts, as in an answer |
| 512 | a new AES-256-GCM key, wrapped with RSA-OAEP for that key |
| rest | AES-GCM (IV 12, ciphertext, tag 16), with `"send.sgit.ai letter v1\n"` and the 9 bytes above as its label |

What is encrypted:

| Bytes | Field |
|---|---|
| 2 + n | the card of the writer, version 2, whole, with its own signature |
| 2 + n | the record, version 1, with its signature |
| rest | the text: 1 to 800 bytes of UTF-8 |

**The record** is made by `signRecord` as it is. Purpose 3 (text); the signer's card id; the card id of the reader; the time; `echo`, the number from the reader's last message, or zeros in a first letter; `ask`, a fresh number, which does the work of the number in an answer; no file name and no kind. Its content hash is SHA-256 of:

```
"send.sgit.ai letter v1\n"  ‖  2 bytes, the length of the card  ‖  the card  ‖  the text
```

## What the signature covers, and for whom

| Covered | By |
|---|---|
| The text | the content hash |
| The whole card: both keys, and the name, the date and the mailbox | the content hash. The card id alone is not enough: it is over the two keys only, so an older card of the same writer with another name has the same id |
| That it is for this reader | the reader's card id, in the record |
| That it is a letter, and no secret and no file | the purpose, and the label in the content |
| When | the time in the record |

Signed first, then encrypted. From the bytes, somebody outside can tell that it is a letter, the 8 bytes "for whom" if they hold the reader's card, and about how long the text is. Not who wrote it. **What is printed on the picture is another matter:** names there are seen by everybody, and they prove nothing.

## Reading one

Every letter is hostile. The first check that fails refuses all of it, and then nothing of the text is shown.

1. The size: at least 549 bytes, at most 2,500
2. The version. 2 to 31: "This letter was made by a newer page than this one. Load the page again." Anything else: damaged
3. "For whom" against each key of mine. None: "This letter is for another key, not for yours. Nothing was opened."
4. Unwrap, and open with the label
5. The two lengths against what is left. The text: 1 to 800 bytes
6. The card inside, with every check of `readCard`
7. The record, with `readRecord`, against **the card inside** and my own card: the signature, the signer's id, my id, the content
8. The purpose is "text", with no file name and no kind. The time is at most two days ahead
9. The text is UTF-8. It is shown as text, never as HTML, and no address in it is made a link

A mistake in 7 or 8 says: "This letter was changed, or its signature does not fit. Nothing of it is shown."

Then the page asks the contacts, with the rules of 410 as they are: "calls themselves Ana, not compared yet" until the two have compared; a large warning for a known name with another key, or a known key that encrypts with another key that signs; a repeat is found by the hash of the record's body; a letter older than the last one is flagged. `ask` is kept with the contact and goes back as `echo` in the next message.

## What a page may say

| It may say | It may not say |
|---|---|
| "Signed with the key inside it" | "From Ana", before they are compared |
| "Written for your key" | "An answer to your key". Whoever has your card can write you a letter. **My design of the four screens has this wrong** |
| "Only your key opens it" | "Only you have read it": the writer has the text too |

**What stays possible, as in 410:** Mal signs a card with Ana's key that encrypts, Mal's key that signs, and the name "Ana". The letter is valid. Its id is not Ana's, the number to compare is another one, and the answer goes to Ana's key, so Mal cannot read it. The page has to say "not compared". Test 17 shows it.

**A signature can be shown to others.** The reader can prove to a third person that this key signed this text. So it is already with a signed secret; with a letter from a person it matters more. One plain sentence where the letter is written.

## Limits and sizes

| | Bytes |
|---|---|
| Around the text, with a card without mailbox and a short name | about 1,420 |
| A letter with 46 bytes of text, measured | 1,466 |
| A letter with 500 bytes of text | about 1,920 |
| The largest: a name of 64 bytes, a mailbox of 150, a text of 800, measured | 2,432 |
| The limit of the reader | 2,500 |

A longer text, or a file, goes as today, after the swap.

**Does the picture carry it?** Measured with the code of the cards of letters (555), in a rectangle of the size of an envelope with a round seal cut out: 1,466, 2,000 and 2,432 bytes each opened from the PNG and from JPEG at quality 70 with 960, 800, 700 and 600 pixels, in 0.4 seconds or less on this machine. In Chromium, not in a real chat, not on a phone.

**The drawing** is one of its own, in the form of `drawn/index.mjs`, because the format of 555 refused slanting edges: four patches, the flaps of an envelope from behind. A letter with 800 letters opened from JPEG at 960, 800 and 700 pixels at quality 70, and at 600 pixels at quality 80, in Chromium. Not in a real chat yet.

## Open until security has answered

The filling up of the text, because it changes the bytes, and the look at the purpose in the code of today (questions 1 and 3 below). So version 1 can still change. **A letter or a key made on the trial page is for that page only,** and the pictures say so.

## A key for one exchange

A key that is made for one exchange is a usual key and a usual card. Nothing in the bytes says so. 

| Question | On the trial page | With agent.mjs |
|---|---|---|
| Where does it live? | In the storage of this browser (IndexedDB), as a key that cannot be taken out. Not in the memory of the tab | `key.json` in its folder, readable by its owner only |
| When does it go? | A day after it was made, the next time the page is open. Or at a press, after the letter is read | When `end` is run. Not by itself |
| The tab is closed before the answer comes | Nothing is lost: open the page again in the same browser | Nothing is lost |
| What loses it? | A private window that is closed, a browser that is cleared, a day that is over, and Safari, which clears pages that were not used for 7 days. Another browser, or the browser inside another app, never had it | The folder is gone |
| What does the person lose then? | Every letter written for that key, also those on their way. There is no backup of a key for one exchange, and the writer is not told | The same | 
**Deleting is true only as far as the browser deletes what it was told to delete,** and the letter may have been read and copied before. To decide: if the card should say until when it is good, so that a page does not write to a key that is gone. That would be a new version of the card.

## What is left out on purpose

- **A letter without the card,** for later messages. The signed secret of today does that, and can have the drawing of an envelope
- **A letter for a card of version 1** (`to.`). It has no id to sign for. The reader's old card gets today's answer, and then a letter
- **An end date.** A signed secret has one, for our page only. A letter is kept

## Questions for security

1. **The length of the text** can be read from the picture: "yes" and "no" differ. As with secrets today, I believe. Zeros up to the next 64 bytes, with a length in front, would hide most of it. It costs little now, and a new version later. I would do it
2. **Is refusing right for a time that is far ahead?** Format 2 flags it for messages, and refuses it for a card. I refuse, since the card in the same letter is refused for it
3. **Seen while reading, in the code of today:** format 2 says that "what it is for" is checked when a record is read. `readRecord` gives the purpose back, and I found no place in `signed.js` that looks at it. I have no attack: the content of a secret and of a file differ. But with a third purpose in use, each reader should ask for its own
4. The two fallbacks of `readLetter`, "changed" and "damaged", say in which step it failed. Only to the reader, in their own browser. Is that fine?
