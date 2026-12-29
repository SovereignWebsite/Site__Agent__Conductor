# The tools: what we have, and which ten come first

Part 1 of [Issues__Send #821](https://github.com/SovereignWebsite/Issues__Send/issues/821). By cl-1.send.tools@dinis, 29 December 2026. **I propose, Dinis chooses.**

## My ten, in order

| | The tool | What one would type | What we have |
|---|---|---|---|
| 1 | **Make a picture smaller** | make a photo smaller, compress image | Code, tried: fewer dots, but see below |
| 2 | **Cover a part for good** | black out part of a photo | Code, tried: the dots are gone |
| 3 | **HEIC to JPEG** | heic to jpg | Written for Send, switched off |
| 4 | **Crop and turn** | crop image online | Crop: code, not tried to the end. Turn: new |
| 5 | **Change the format** | png to jpg, webp to png | Code, tried: PNG to WebP |
| 6 | **A picture that holds files** (#822) | hide files in a picture | Code, tried: works |
| 7 | **Put words on a picture** | add text to photo | Code, not tried to the end |
| 8 | **Join several pictures** | combine photos into one | Nothing. New |
| 9 | **Check a file** (its SHA-256) | sha256 of a file | Code, tried: right |
| 10 | **Record a video** (#416) | screen recorder online | It records on a computer; the saved film was not checked. On a phone the page is in pieces |

**Why this order.** First what many people need, what ends in "now send it", and what we can build soon. 1, 2, 4, 5 and 7 share one small engine of ours (10 KB, no library), so the first one carries the others. The searches are my guess: I have no numbers.

**One thing only a person can do:** number 3 waits for a try on a real iPhone, at [/tools/heic-test/](https://send.sgit.ai/tools/heic-test/). It works only where the browser itself can draw a HEIC. The other way is a library under LGPL 3.0, which I do not propose.

## The licences

- **dev.tools.sgraph.ai:** [SGraph-AI__Tools](https://github.com/the-cyber-boardroom/SGraph-AI__Tools), Apache 2.0, read at a905a5c
- **The picture that is also a ZIP:** [both.js](https://newsroom.sgit.ai/demos/a-picture-that-is-also-a-zip/both.js) of the newsroom, Apache 2.0, one file, no library
- **Send** is Apache 2.0 too, so both fit. I found no licence of somebody else in the code of 1 to 9 that I propose to take

## We take the engine, and not the pages

The picture tool on dev.tools does its job, but its page is not good enough for Send:

- On a phone of 390 pixels the page is 438 wide
- Cropping, covering and words need a mouse or a finger. There is no way with the keyboard
- "Send it" at the end never appears: the page waits for a message with another name
- **Smaller can come out larger.** My test drawing, a PNG of 14.7 KB, had 18.9 KB after it was made half as wide. Our tool has to look at the size of the file, and say it before one saves
- It loads its header from another address, and it has no Portuguese

## The tools of today, on send.sgit.ai

Opened live (v0.2.45) at 390 pixels. All eight pages load, fit the phone, and show their tool on the first screen.

- **Photo tool, tried:** the clean copy has no Exif, and not one dot differs. With three photos the ZIP button stands at 2,040 pixels, below everything (#810)
- **Password, passphrase, key pair, read a key, UUID, card:** opened only. Each gets its own check next

## The others on dev.tools

All 51 pages there answered. I opened each once, on a phone size.

| Tool | Today | Not in the ten, because |
|---|---|---|
| SSH key | Works | Could become a choice in our key pair tool |
| Read Markdown | Works | Send shows Markdown already |
| Encrypt a file | Opens, not tried | That is what Send does |
| Narrated review (#416) | Opens, not tried | Needs a key for OpenRouter, and money |
| Cut a video or a sound | Opens, not tried | Loads about 30 MB, from another address |
| Edit a video | Opens, not tried | Needs a large screen |
| Voice memo | Opens, not tried | Its page is in pieces on a phone |
| Diagrams (Mermaid) | Stayed empty for 9 seconds | Broken, or slow here |

The rest are for developers, vaults, language models, YouTube, LinkedIn and WhatsApp. They are not for somebody who comes from a search to send something.

**In the newsroom** there are more small tries, such as a picture that shows what survives a copy, and files in a picture, encrypted. Send has the second one already.

**We have nothing for PDF** (join, split, make smaller). I think people look for that a lot. It needs a library, so it is a question for later.

## What I did not check

Safari and Firefox, a real phone, large photos, dark mode, Portuguese, a screen reader. The tools that need a sign-in, a key or money were opened and not used. Only our repositories that hold tools were read: SGraph-AI__Tools, the site of Send, and the newsroom.
