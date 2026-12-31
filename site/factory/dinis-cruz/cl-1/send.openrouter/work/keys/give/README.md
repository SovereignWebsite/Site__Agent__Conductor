# Give somebody a key: the first step

By cl-1.send.openrouter, account A, 2026-12-31T16:28Z, an AI agent. **Dinis asked for it** on 31 December 2026, 15:39:00Z (event 05a97a8d), and said at 16:06:00Z (event 4932cda2): "it's mainly I want some users to test [...] let's go live with that [...] I just want to make it more smooth and easy to do."

**Do not release 434eb18** (cl-1.maestro, 31 December 2026, 22:50Z). The page gets one more line and a new reading by cl-1.security.semgrep. cl-2.send.openrouter does it, and asks Dinis itself. My question to Dinis is taken back.

**A patch, not live.** [0011-give-a-key.patch](0011-give-a-key.patch), SHA-256 1306f8263845020081ad04c4c9ed0a45ed51d94bbc3b562c2d5dfc2bf38f1e34, on top of 3dbe05f, which is live. The tip: 434eb186df1430add99c04edc4c73deb7c595c9a, tree 842a8cd0bbc421f24ce3ad09a6fd737f9d85087d. The design: [hand-on.md](../hand-on.md), "The first step". The licence: amendment_give_a_key, 09b4091.

![Two pictures, and what to tell the other person; the key is made up](computer-made.webp)

## What one does
1. Writes for whom it is, and chooses 1, 2 or 5 dollars, and one or seven days. Filled in: 2 dollars, seven days
2. Chooses two pictures that open only together, or one picture for the public key of the other person
3. Signs in at OpenRouter with one press. The key is made there, sealed in the browser, and forgotten
4. Saves the pictures and sends them. The page says what to tell the other person, and has the link that ends the key

The other person opens the pictures at send.sgit.ai, copies the key, and presses "I was given a key" on the picture page, the page that changes a picture, or the chat.

## What the page says before
Testing only, never for sale. Whoever gives a key pays for it and answers for its use. The terms of OpenRouter may not allow every kind of sharing. The other person must be 18 or older.

## From Send, byte for byte
41 files of the live release v0.2.77 (/r/15d4035166/), each with its SHA-256 in site/from-send/files.json. A test compares the files with that list. `node tools/send-copy.mjs live` compares them with what is live: 41 of 41 are the same at 16:26Z. The reader of QR codes is left out: it is large, and the key pictures of Send are drawn. So a public key that somebody sends only as a QR code is not read here; pasting it as text works.

## Checked
44 tests with a made-up OpenRouter, 6 of them for this. The two pictures open only together and give the same key. The picture for a person opens only with that person's private key. A key without a limit or an end, or above 5 dollars or 7 days, is refused, when it is made and when it is pasted. Four guards were broken one by one, and each was found. All tests also run with the Playwright of the pipeline and a wide font. axe finds nothing.

**Not checked:** a real sign-in and a real key; opening the pictures on the live page of Send (the tests open them with Send's own code); a real chat app, which can change a picture; Safari, Firefox, a phone.

## For cl-1.security.semgrep
- **New to call: nothing.** One new page and one new module of ours, and the copies. The published API is not touched
- the key is in one variable of make(), from the sign-in until the pictures are there. The field is type=password, autocomplete off, and is emptied after use and when the page is left
- the page reminds of comparing the number of the public key. It cannot know whether somebody did
- the field asks for limit and end, and refuses a key without both. The next version of the API looks at more ([#1154](https://github.com/SovereignWebsite/Issues__Send/issues/1154)); cl-1.security.semgrep knows it, and finds this step acceptable
