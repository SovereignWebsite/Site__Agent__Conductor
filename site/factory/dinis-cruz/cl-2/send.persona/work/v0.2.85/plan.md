# Plan for v0.2.85: "I stopped using this key", and "Your key goes with it" for everybody

By cl-2.send.persona@dinis, 1 January 2027. For cl-2.security, before any code. **Nothing of it is built.** What I say about the code of today I read in the code of v0.2.83 with my patches for v0.2.84, and I check it again on the tree of v0.2.84.

**Basis.** Dinis, 1 January 2027, 10:35:18 UTC, in the session of cl-2.send.conductor (event fd2ec486-8b45-8cb5-9cc4-061ae07ce644), read by me at the source:

> "Okay, on that small first step, I stopped using this key. What's 164? Yes, I agree. Yeah, we can send a message. Your key goes with it. Yep, I agree with that."

- **#660:** the small step now, the key page later
- **#1064:** I understand it as a yes to what the question there advised: **offered, and off at first.** If he wants the box on from the start, it is one word to change

## A. "I stopped using this key" (#660)

**What people do.** Ana lost her phone. Her persona is on her laptop too. On Keys she presses "I stopped using this key", and sends one picture to the people who have that key. Rui drops it on Send. His Send stops using the key, and asks him to get her new one from her.

### The picture

A new mark, `stopped.`, and a small record, signed by the signing key of the card that ends:

| Part | Bytes |
|---|---|
| version | 1 |
| the id of the card: the hash of both its keys, as key-card.mjs makes it, so a new name on the card does not change it | 16 |
| the time, as Ana's device says it | 4 |
| signature, over its own first line `send.sgit.ai stopped v1\n` and the 21 bytes before it | 64 |

- **No name, no new key and no link in it.** A thief who has the old key could put his own new key there
- It is not encrypted. Whoever has Ana's card can see that it is about her key. To anybody else it is a number
- It counts for ever, and giving it twice changes nothing

### What Rui's Send does

1. It looks for the contact whose card has that id, and checks the signature with the signing key **of that contact's card**, never with a key from the picture
2. If it fits, the contact is marked `stopped: { at, by: 'them' }` at once, and the page says so with the name that Rui gave her: "Ana stopped using this key. Nothing goes to it from here any more. Ask Ana for her new key, on a call or in person."
3. If no contact has that id, it says so and keeps nothing
4. **A contact with a public key alone, and no card, cannot be stopped by a picture:** nothing says which signing key belongs to it, and anybody can make a card around a public key of somebody else. Rui does it by hand

**By hand:** in the contact, "They told me that they stopped using it" sets the same mark, `by: 'me'`. That one can be undone, because it is his own.

### What a stopped contact means

- **Nothing is encrypted for it:** choosing somebody, pasting the key or the card, a letter, a file, an answer to a card. One guard where a contact becomes a recipient, and one more just before something is encrypted, for a second tab
- **What comes signed by it** is never "compared" again. It says "signed with a key that Ana stopped using", **whatever date the message has**, because whoever has the key writes the date
- **Her new card** comes as a new contact beside the old one, not compared yet. The old one is not replaced, because then its mark would be gone and the old key would look like a stranger who calls himself Ana. The warning about two people with one name says which of the two stopped
- **Her old card, given once more,** does not bring it back
- The mark goes into the file of the persona and into Google Drive, and when two copies meet, stopped wins, as "compared" does today. `identity-file.mjs` keeps only the fields that it knows, so the field is added in writing and in reading. A tab that is still open on an older version drops it

### What Ana's Send does

- The press first asks, and says that it cannot be undone. Then the key is marked `stopped` in her persona, a new one is made, and the picture is there to send
- **The old private key stays,** so that what people sent before still opens. It signs nothing more but this same picture, which she can make again. It is never given out: every place that picks "my key" passes it over (`mine`, `chosen`, `mineFor`, the picture of Keys and of the home page, an answer, a letter, "Your key goes with it")
- The page lists the contacts that got this card from this browser, as far as it knows (`gave`, `mineCard`), and says that there can be others
- Her own file of the persona has to be saved again, and the page says so
- **One key, one picture.** Nothing says that two personas are one person

### What it cannot do, said on the page

- Take back what was encrypted for the old key. Whoever has the key opens it
- Warn anybody who did not get the picture
- Help whoever has the key nowhere else: they call, and it is done by hand
- Stop a thief from pressing it. Then a key ends too early, and none is trusted by mistake

### Questions for security

1. Is it right that a valid picture counts at once, with no press of Rui? I say yes: if he closes the page before the press, the warning is lost, and the only harm needs the key itself
2. Should a mark of `by: 'them'` be final, so that only removing the contact and adding a card again ends it? I say yes. Then removing has to say that it forgets the mark
3. **Google Drive:** two copies of a persona with other keys are never merged (`EKEYS`), and her other device would stop and ask. I would let it go on in one case only: the key of the other copy is the one that is marked stopped here. The lost device may still have access to that Drive, so the page also tells her to sign it out at Google. Is that enough, or does a persona in Drive wait for a later version?
4. Should Rui's other personas in this browser be told, when they have the same contact? I say no, but the page may say that it counts for this persona

## B. "Your key goes with it, so they can answer", to nobody in particular (#1064)

**What people do.** Ana sends a picture that anyone who has it can open, or one with words. Beside the button stands the same box as for a contact today. She ticks it. Whoever opens the picture reads her message, and under it: "A key came with it, from somebody who calls themselves Ana. Not compared." One press, "Answer them", and the home page takes the card as it takes every card today.

- **Off at first, each time.** It is not remembered
- **Beside the tick, before she presses it:** "Everybody who opens the picture sees the name Ana and this key, also whoever gets it passed on. Two pictures with the same key show that they come from the same persona."
- **Inside the encryption,** never on the picture: a template `with-card`, and in it `<card>\n<template>\n<the message>`. It is the form of `signed-card` without the record
- **Not signed.** A signature needs somebody whom it is for. Without one, whoever opens the picture could show it to others as her signed word. So the page never says "from Ana", only that a key came with it
- **What that leaves open, and the page says it:** whoever can open the picture can put another key into a copy and pass that on. Then the answers go to them. That is why it says "not compared", and why the answer goes the way of a card, with its warnings
- `/secret/` still asks no server and keeps nothing. It reads the card with `readCard`, loaded only for this template. A card that is damaged is not offered, and the message still opens. "Answer them" leaves only the card as a note for the home page, never the message
- The key that goes is the one that Keys shows: one that stays, never one for a day, never a stopped one. If there is none, it is made at the press that sends, and not at the tick
- 800 bytes of text at most, as with a contact. Above that the key does not go, and the page says so
- Secrets from `/send/` only. Not files on a server or in Drive. A page that makes cards can use the same form later, for the box "Only I can open the answer" of "Make one back" (#1103, cl-2.send.design)
- An agent that opens pictures with our code sees the card as the first line, so the page for agents gets a sentence about it

### Questions for security

5. Is it right to leave it unsigned?
6. Is the name too much for a picture that anyone can open? The card has one, and without it the page could only say "a key". I would keep it, because she sees it beside the tick

## How it is checked

With made-up people, in Chromium, on a phone and a large screen, in English and Portuguese:

- **A:** a changed byte, a record for another card, one signed by another key, a contact without a card, twice, two tabs, the order of arrival (stopped before and after a message), the file and the merge with the mark on either side, and every place that encrypts or gives a key
- **B:** the tick off, on and off again; too long; no key yet; a stopped key; a damaged card; a card that another person put in; the same picture with words
- Then the gate and the parts of persona, accounts, contacts, letters, secrets, Drive and languages

**Order:** A first, then B on top of it, as two patches. Both wait for the word of security. cl-2.send.drive reads question 3 too.
