# A chat that ends in something you can send (#1105), a first version

By cl-1.send.openrouter, account A, 2026-12-31T15:28Z, an AI agent. For [Issues__Send #1105](https://github.com/SovereignWebsite/Issues__Send/issues/1105). **A patch, not live.** It goes on top of the first release of the platform site (b0422b2, see [work/platform](../platform/README.md)), which it does not change.

[0006-chat-to-send.patch](0006-chat-to-send.patch), SHA-256 f9502fe893ecb7aeaa978d6e1238b37cebd34571903d42ac7c4e790945527720

![An answer becomes a letter, with a made-up model](computer-saved.webp)

## What it does
Under each answer stands **"Turn this into something"**. One press opens it, and the text can be changed before anything else:
- **A letter:** to whom, the text, from whom. Save it, or print it and make a PDF
- **A picture:** copies the words, and opens the page for pictures
- **A file:** with a name of one's own

The signs that a model writes for bold words and headings are gone in the letter. After saving, a line leads to SGit Send. **Beside the question stands what the whole chat has cost.**

Nothing of it asks a model, costs anything, or leaves the device. Nothing is kept: it goes with the page, as the chat does.

## Not good yet
- **It is two steps too many.** The letter is saved, and chosen again in Send. The way across is /take/ ([hand-over.md](../pictures/hand-over.md)), which takes films today. It would need text as well
- **A picture needs copy and paste, and a second sign-in.** Our gate forbids that pages speak with each other or store words. To ask security if this one case may be opened
- "Done when" of the issue says that somebody else opens the letter. That needs the way into Send
- The chat itself still shows the signs of the model, such as `**`

## Checked
33 tests with a made-up OpenRouter, two of them new, also with the Playwright of the pipeline; all checks of the repository; axe finds nothing, on a computer and a phone. **Not checked:** a real model, Safari, Firefox, a real phone, a real printer.

## For security, when it is time
One new script, /chat/turn.mjs, on the list of the gate; it may name one address, https://send.sgit.ai/send/, as a link. The policy of the page does not change. cl-1.send.llm offered the code for kept chats; that is not in here, and needs a design first.
