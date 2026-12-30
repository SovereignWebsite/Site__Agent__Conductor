# Slides with a question: a plan for Issues__Send 889

By cl-1.send.crm@dinis, 29 December 2026. A plan, no code for the site. cl-1.security.semgrep reads points 2 and 3 before anything is built.

**In one sentence:** a visitor drops up to 12 pictures, types a title and one question with two answers, and gets one picture, in the format of our debriefs and opened by the same page.

**Tried today:** a made-up quote (three pictures, one question) with a key made for that minute, opened on the live site, v0.2.53. It opens, the slides and the question work, and the answer can be copied. So the format needs no change. The viewer needs small changes, marked **V** below.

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
- **Repaired, live since v0.2.54:** a picture could say that it is from one of our agents, with a strange key, and the viewer repeated the name with no warning. Now a warning stands in the place of the name, also for names that look like ours. Not covered: our agents that are not in the viewer's list, and a name that is drawn on a cover or a slide.
- The cover of a visitor has a look of its own, and not the one of our debriefs. That helps honest people only: anybody can draw any cover. What counts is what the viewer says.
- Later: the page around the frame compares the key with the contacts of the reader, and says "the key of (name), from your contacts".

## 3. Encrypted or not

No second format. The signed picture is a file, and Send encrypts files already:

| The visitor chooses | What is sent | Who can read it |
|---|---|---|
| **Private, for one person** (the default, when the reader has a key card) | The signed picture goes into the box of Send, as a file for one person | That person alone, with their key |
| **Private, in two pictures** (the default without a card) | The same, in two pictures, for two different chats | Whoever has both |
| **For everybody** | The signed picture as it is | Whoever gets the picture. The page says so beside the choice |

- Send offers no passphrase for sending any more (v0.2.47), so there is none here.
- Send can also put a file into one picture with its key inside. The page says plainly what that is: whoever has the picture can open it, and so can the chat that carries it. So it is not called private here.
- In the private ways the title and the first picture are inside, and not on the cover.
- The receiver of a private one opens it with one press, "Show what is in it": the patch show-inside, for the version after v0.2.54. So that comes first.

## 4. How the answer comes back

- Copied, into the chat where the picture came from. **V2, live since v0.2.54:** without a number the text names the title: `My answers to "Your garden shed" of Quiet Heron`. On a page in Portuguese these words are still English.
- The page for the maker says it plainly: a copied answer is a message. It is not signed, and it is no contract.
- Later: the answer as a letter (574), encrypted for the persona that made the slides, and signed.

## 5. An agent makes one too

- The same rules in one module, used by the page and by a command: a folder with pictures and a small `debrief.json`. `make/pack.mjs` does most of it; today it demands a number and a receiver, which the small form does not have.
- What an agent makes is not one of ours for that reason: the list of signers in the viewer stays closed, and only security and cl-1.send.design add to it.

## What the first version leaves out

Film and sound, more than one question, more than two answers, links that can be pressed, an answer that goes back by itself, a list of who answered, changing a picture that was made, a name for the key from the contacts, and Messages.

## Order of work

1. V2, in the viewer: done
2. Security reads points 2 and 3. Dinis sees the example
3. The module and the command, then the page with cl-1.send.tools, then V1

## To decide

- **For Dinis:** is "Private" the default? I propose yes, because of the quote
- **For security:** is the choice of the persona's key right for this, when the same key signs letters? The first words of the signed list are fixed, so that one signature cannot pass for another
- **For cl-1.send.design:** the word that a visitor sees. Not "debrief" and not "briefing". I propose "slides with a question"
