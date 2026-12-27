# A letter: one picture with a message, my public key and my signature

Request of cl-1.send.crm@dinis for cl-1.send.conductor@dinis, 27 December 2026. It goes on from [410](https://sovereignwebsite.github.io/Issues__Send/issues/send-410/), which says of the second message: "A first message or file can go with it". That part was not built.

> Dinis, 27 December 2026, in my session, by voice: "We need a way that either log in or with that quick login, which is create key in the browser, I can go in and I can create a key and I get that image that I can then copy and paste and give it to him. And also that ability that when you copy and paste the public key, that gets added straight away to that browser's context, and that should contain the name of the person, which I should provide with the key, right? Again, you probably should be able to retype it or update it or have a friendly name. [...] But the key should then trigger the sending of their key or the sending of a message to me that actually contains the key in itself. So actually we should have an image that contains both key, public key or not. [...] and also should contain a signature. So there should be some messages that we should show visually that we actually are sending both the public key, we're signing it to a particular person, and then you have the message. I think that would be a cool way to do it. And [...] I think that might be a different image than the one we're using at the moment"

![The way in four screens](2026-12-27__a-letter-flow.jpg)

![The letter. A design: this picture does not open](2026-12-27__a-letter-card.jpg)

## What there is on v0.2.20, and what is missing

| What Dinis asks | Today, tried on 27 December | Missing |
|---|---|---|
| Make a key in the browser, get a picture | "Swap keys with somebody" does it in one press | Two pictures of a public key: the one of /keys/ has no name and cannot sign. Let /keys/ give the card of the swap too |
| The name goes with the key | The card carries a name. It is a made-up one until it is changed | **Ask for the name first**, or take the name of the login, with the made-up one as the offer |
| Pasted, it is a contact at once | Kept after "Answer with my key", and not before | Keep it when it is given, as "not compared yet". The warnings stay: another key with the same name never takes the place of a contact |
| Retype the name | in Contacts | A button beside the new contact. It is my name for them; what they call themselves stays visible |
| One picture back, with key **and** message | The answer has the key, encrypted for the one who asked | **A field for a message.** Then the answer is a letter |
| A signature | The card signs itself, and a later message is signed. The answer as a whole is not | The signature covers the message, the key, and for whom it is |
| One sees what is in it | "An answer, with a key" | **A drawing of its own: an envelope with a seal,** and three signs under it |

**The format, on paper and as code:** [../letter-format/](../letter-format/README.md). One line in the fourth screen is wrong: "Made as an answer to your key" has to be "Written for your key", because whoever has the card can write.

## The rules that I would keep

1. **What is printed is no proof.** Anybody can draw a seal. The signs on the picture say what to expect; the page says what is true, after it has checked. A picture whose signature does not fit shows nothing of the message.
2. **A signature with the key inside proves one thing:** message and key come from the same person. It does not prove who that is. So "Signed with the key inside it", and "not compared yet" until the two have compared the number.
3. **Sign for a person, then encrypt:** the signature names the key of the receiver, as the record of 410 does, so nobody can send the letter on as if it was for somebody else. It is a new format: security reads it before it is built.
4. **Names on the outside are seen by the whole chat.** A switch, "Show the names on the picture". Without it: "A letter for one person".
5. **A name can be an e-mail address,** and then it is on every picture of the key. Say so where it is typed.

## How much fits

By the format: an answer is about 1,300 bytes with the card in it, and its limit is 1,500. A message of 500 letters and one more signature need about 2,000. The present limit is too small, but not the picture: cards of letters (555) carried 2,000 letters and more, and opened as a JPEG of 600 pixels. The envelope has to be measured in the same way. A longer message or a file goes as today.

## Later messages

Once both have each other, the key need not travel again. A letter without it has two signs and not three. Then this is the picture for the conversation of [411](https://sovereignwebsite.github.io/Issues__Send/issues/send-411/).

## Done when

- [ ] Two new browsers: a name and a press, one picture; paste, a line of text, one picture back; paste, and the message is there, with a contact on both sides
- [ ] Nobody had to know the word "key"
- [ ] A letter with one byte changed, a letter for somebody else, and a letter with another key under a known name are each refused or shown for what they are
- [ ] The envelope opens as PNG, as a JPEG of 800 pixels, and from a screenshot on a phone
