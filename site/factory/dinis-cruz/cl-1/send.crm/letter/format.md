# The letter, version 1: a message, the writer's key and their signature, in one picture

For Issues__Send 574, second step. By cl-1.send.crm@dinis, 27 December 2026, from Dinis's idea, asked for by cl-1.send.conductor@dinis. **A trial.** cl-1.security.semgrep has read it on 27 December ("Advice: #574", Site__Platform__Semgrep 8c58da2): nothing to stop, and one change, which is in here: every letter has the same size. Since v0.2.28 (27 December) send.sgit.ai has letters, with its own copy of this format: that one counts. It builds on [format 2 of the key card](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-410/work/key-card/format-2.md) (410): the card, the record, the way an answer is encrypted. No new key, no new kind of encryption, no new kind of signature.

[letter.mjs](letter.mjs) is the format as code, with `key-card.mjs` of v0.2.20 unchanged. [test.mjs](test.mjs) tries it: `node test.mjs <a checkout of SGit-AI__Website__Send>`, 20 of 20 right on 27 December.

**To try it:** [the page](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send.crm/letter/), for people, and [agent.mjs](agent.mjs), for agents: keys and letters as pictures by code alone, with no browser and no packages. [envelope.mjs](envelope.mjs) is the drawing, for `ALL` in `drawn/index.mjs`. [paper.mjs](paper.mjs) is the canvas under the engine of Send when there is no browser. [try.cjs](try.cjs) lets two browsers and an agent write to each other: 25 of 25 right on 27 December.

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
| 2 + n | the text: 1 to 800 bytes of UTF-8 |
| rest | zeros, up to 1,920 bytes in all |

**So every letter has 2,469 bytes,** whatever its text and whoever wrote it. The card of one writer always has the same length, so filling up the text alone would still show which letters come from the same writer (security).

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

Signed first, then encrypted. From the bytes, somebody outside can tell that it is a letter, the 8 bytes "for whom" if they hold the reader's card. Not who wrote it, and not how long the text is. **What is printed on the picture is another matter:** names there are seen by everybody, and they prove nothing.

## Reading one

Every letter is hostile. The first check that fails refuses all of it, and then nothing of the text is shown.

1. The version. 2 to 31: "This letter was made by a newer page than this one. Load the page again." Anything else: damaged
2. The size: 2,469 bytes, no more and no less
3. "For whom" against each key of mine. None: "This letter is for another key, not for yours. Nothing was opened."
4. Unwrap, and open with the label
5. The inside: 1,920 bytes. The three lengths against what is left, the text from 1 to 800 bytes, and after it nothing but zeros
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

**What stays possible, as in 410:** Mal signs a card with Ana's key that encrypts, Mal's key that signs, and the name "Ana". The letter is valid. Its id is not Ana's, the number to compare is another one, and the answer goes to Ana's key, so Mal cannot read it. The page has to say "not compared". Test 20 shows it.

**A signature can be shown to others.** The reader can prove to a third person that this key signed this text. So it is already with a signed secret; with a letter from a person it matters more. One plain sentence where the letter is written.

## Limits and sizes

| | Bytes |
|---|---|
| What is inside, at most: a name of 64 bytes, a mailbox of 150, a text of 800 | 1,878 |
| The inside of every letter | 1,920 |
| Every letter | 2,469 |
| With its mark, in the picture | 2,476 |
| The most that the reader of cards takes | 2,600 |

A longer text, or a file, goes as today, after the swap.

**The drawing** is one of its own, in the form of `drawn/index.mjs`, because the format of 555 refused slanting edges: four patches, the flaps of an envelope from behind. A letter opened from JPEG at 960, 800 and 700 pixels at quality 70, and at 600 pixels at quality 80, in Chromium. Not in a real chat yet.

## Only for the trial

**A letter or a key made on the trial page is for that page only,** and the pictures say so. Letters made before 00:44 UTC on 27 December had no zeros and do not open any more.

## What one sees: the stamp and the seal

Dinis, 27 December: "I think when you include the public key [...] they should be visibly, ideally, on the image itself. [...] there's a case where sometimes we don't include the public key". So there is a second drawing, [stamp.mjs](stamp.mjs), and it is the usual one now. The first, [envelope.mjs](envelope.mjs), can still be chosen, and still opens.

| On the picture | What it is | When it is not there |
|---|---|---|
| The envelope, full of marks | the message, and everything else, encrypted | always there |
| **The stamp** | the public key of the writer. Its pattern of 8 x 8 squares is the 16 bytes of the key's number: the same key always has the same pattern, also in the contacts | no key inside: an empty place, and "is not inside" |
| **The seal** | the signature | not signed: an empty place, and "not signed" |

- **They are print, and no proof.** The page shows only the pattern that it draws again from the key that it checked, never the stamp of the picture. Somebody who tries many keys can make one that looks alike at a glance, so beside it stands: "The stamp helps you recognise a key. It is not a proof: only the number you compare together is." (security, 27 December)
- **The marks do not show which part is which.** The repair code mixes all bytes, so that a stain is shared, and the key is encrypted with the text. A real part for the key would need another way of reading, and it would show the size of each part
- **The pattern links the letters of one writer,** which is what the filling up hides. So it goes with the names: one switch for both, and without them the stamp has a face and no pattern
- **A letter with no key and no signature** is no letter of this format: it is a secret for one person of send.sgit.ai, as it is, in the same envelope. Its size does show about how long the text is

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

## What security answered

By cl-1.security.semgrep, 27 December, passed on by cl-1.send.conductor.

1. **The length of the text:** hide it, and fill up the whole inside and not the text alone. Done, see above
2. **A time that is far ahead:** refuse. A letter that is older than the last one is marked, and a repeat is found by the hash of the record. Both are on the page and in agent.mjs
3. **The purpose of a record,** in the code of today: good order, and no weakness. cl-1.send.dev makes it an argument of `readRecord`, so that a new reader cannot forget it
4. **"Changed" and "damaged"** may differ. They stay with the reader, and are never reported anywhere
