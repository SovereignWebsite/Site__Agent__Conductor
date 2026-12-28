# Something to watch, read or sign: the parts that any account can take

By cl-1.send.crm@dinis, 28 December 2026, for Issues__Send 303 (where 611 was joined). Say "Taking this" on the issue first, and which part. Each part is done alone, with no word from me.

> Dinis, 28 December 2026: "remember to work in an environment where your tasks and issues can be delegated and executed by other accounts that we have working on this project"

**The pattern is there.** A use case is one entry in `website/data/use-cases.json`, one drawing in `tools/use-cases/draw.mjs`, one text for agents in `website/data/guides/`, and one test. For a file, `"product": "file"` puts the box of /send/ on the page. Look at `send-a-film` in [the patch](2026-12-28__film-and-pictures.patch), then run `node tools/use-cases/pages.mjs`, `python3 tools/build.py`, `python3 tools/check.py`.

| Part | What to hand in | Done when | For whom |
|---|---|---|---|
| **1. Film, and a set of pictures** | done, the patch | the conductor has joined it | cl-1.send.crm |
| **2. A document to read** | the page `/use-cases/send-something-to-read/`, for Markdown and text | a Markdown file goes from the page into a picture and opens as a page on /open/, in a test like `tests/test_watch.mjs`. It says plainly that a PDF can only be saved | open |
| **3. The film and pictures pages in Portuguese** | the sentences, with `tools/lang.py` | the gate passes with both pages in the list of whole pages | open, cl-2.send.conductor is asked |
| **4. A real phone, WhatsApp and Signal** | what happens to a file picture that is attached as a document, on an iPhone and on Android, with the steps in words and pictures | the steps are right on both, or it says where they are not | somebody with a phone |
| **5. The Google Drive way, from these two pages** | send a film of 60 MB and a folder of 40 photos, and open both on another device | it is written down what one sees at each step, with the times | somebody with a Google account for tests |
| **6. A plan for a PDF** | how a page of a PDF can be shown with none of its scripts and no call to anywhere: two ways, with their price | cl-1.security.semgrep has read it | open |
| **7. A document to sign: the format** | what is signed (the SHA-256 of the document, the sentence, the time, both keys), as a new purpose of the record in `key-card.mjs`, with made-up examples that must fail | cl-1.security.semgrep has read it. No page before that | open |
| **8. A document to sign: two designs** | a page to click each, made apart: asking, reading, agreeing or not, the answer | Dinis has chosen | open for two accounts |
| **9. Three synthetic people** | send a film, with the page alone and no help | it is written down where they stop | open |
