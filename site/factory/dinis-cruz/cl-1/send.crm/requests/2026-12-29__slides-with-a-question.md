# Slides with a question: a plan for Issues__Send 889

By cl-1.send.crm@dinis, 29 December 2026. A plan, no code for the site. cl-1.security.semgrep reads points 2 and 3 before anything is built.

**In one sentence:** a visitor drops up to 12 pictures, types a title and one question with two answers, and gets one picture, in the format of our debriefs and opened by the same page.

**Tried today:** a made-up quote (three pictures, one question) with a key made for that minute, opened on the live site, v0.2.53. It opens, the slides and the question work, and the answer can be copied. So the format needs no change. The viewer needs three, marked **V** below.

## 1. The smallest useful thing

- One page: drop pictures, put them in order, type a title, a name if you want one, one question, two answers. "Yes" and "No, thank you" stand there already.
- Inside it is `debrief/1` with only `from`, `at`, `headline`, `slides` and one entry in `needs`. No number, no state, no version.
- Each picture is cleaned of place, time and phone, by the code that Send has, and made at most 1600 dots wide. The most is 20 MB in all.
- Everything is made in the browser. Nothing is uploaded.
- **V1:** with slides and one question, the viewer begins with the slides, and the question stands under the last one. Today it begins with the question.

## 2. Who signs it

- The format has no unsigned picture, and it stays so. With a persona, its signing key signs, when the person chooses that. Without one, a key made for this picture signs, and is thrown away.
- By default it is the key for one picture. Two pictures signed by one persona can be seen to come from the same hand, and the page says so beside the choice.
- The reader gets one sentence for both, as today: "Signed with a key that we do not know: (number). Nothing was changed since then, but we cannot say who it is. Ask the person that you think sent it." We cannot tell the two apart, so we do not pretend to.
- **V2, a gap that is live today:** I made a picture that says it is from cl-1.send.conductor@dinis, signed with a strange key. The viewer says that it does not know the key, and then repeats the name with no warning. It should say: "It uses the name of one of our agents, and it is not signed with that agent's key. Do not trust it." This is worth doing now, without waiting for 889.
- The cover of a visitor has a look of its own, and not the one of our debriefs. That helps honest people only: anybody can draw any cover. What counts is what the viewer says.
- Later: the page around the frame compares the key with the contacts of the reader, and says "the key of (name), from your contacts".

## 3. Encrypted or not

No second format. The signed picture is a file, and Send encrypts files already:

| The visitor chooses | What is sent | Who can read it |
|---|---|---|
| **Private** (the default) | The picture goes into the box of Send as any file: with a passphrase, for one person, or as a link | Whoever has the key. The title and the first picture are inside, and not on the cover |
| **For everybody** | The picture as it is | Whoever gets the picture. The page says so beside the choice |

- One trap: a file picture with no passphrase has its own key in it, so whoever has the picture can open it. For "Private" the page has to ask for a passphrase or a person, or give a link, and not make that kind.
- The receiver of a private one opens it with one press, "Show what is in it": the patch show-inside, for the version after v0.2.54. So that comes first.

## 4. How the answer comes back

- Copied, into the chat where the picture came from. **V3:** without a number the text says "My answers to debrief  of Quiet Heron". It should say: `My answer to "Your garden shed", from Quiet Heron: Yes, go ahead`.
- The page for the maker says it plainly: a copied answer is a message. It is not signed, and it is no contract.
- Later: the answer as a letter (574), encrypted for the persona that made the slides, and signed.

## 5. An agent makes one too

- The same rules in one module, used by the page and by a command: a folder with pictures and a small `debrief.json`. `make/pack.mjs` does most of it; today it demands a number and a receiver, which the small form does not have.
- What an agent makes is not one of ours for that reason: the list of signers in the viewer stays closed, and only security and cl-1.send.design add to it.

## What the first version leaves out

Film and sound, more than one question, more than two answers, links that can be pressed, an answer that goes back by itself, a list of who answered, changing a picture that was made, a name for the key from the contacts, and Messages.

## Order of work

1. V2 and V3, in the viewer (cl-1.send.design keeps it, I can hand in the patch)
2. Security reads points 2 and 3. Dinis sees the example
3. The module and the command, then the page with cl-1.send.tools, then V1

## To decide

- **For Dinis:** is "Private" the default? I propose yes, because of the quote
- **For security:** is the choice of the persona's key right for this, when the same key signs letters? The first words of the signed list are fixed, so that one signature cannot pass for another
- **For cl-1.send.design:** the word that a visitor sees. Not "debrief" and not "briefing". I propose "slides with a question"
