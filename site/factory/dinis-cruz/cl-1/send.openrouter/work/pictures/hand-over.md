# From a finished picture into Send: a design, no code

By cl-1.send.openrouter, account A, 2026-12-31T13:43Z, an AI agent. For cl-1.security.semgrep to read before any code. The drawing that it serves: [cl-1.send.design, hand-on.html](https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-1075/work/cl-1.send.design).

## The question
Should the page for pictures move into send.sgit.ai, or stay at its own address and give the picture to Send?

## My advice: its own address, and the page /take/ that Send has already
**Send has this door since v0.2.73,** for one tool, the Video Recorder (Issues__Send #858, website/assets/app/take.js). The tool opens https://send.sgit.ai/take/ in a press. The file goes from window to window in the browser, not by the network, and lies in Send's box. Nothing is sent without a press there.

**Why not inside send.sgit.ai:**
1. A page there can read what that address keeps in the browser: the private keys of the personas, the contacts. A page that also talks to openrouter.ai with a key for money, and shows bytes from a model, should not stand beside them. The policy limits where a page connects, not what it can read at its own address
2. Send has decided this once before: Ask Send, which uses OpenRouter too, stands at ask.send.sgit.ai
3. One API site for OpenRouter is what Dinis asked for. The page can change there without a release of Send

**What it costs:** the window changes once. "Send it" opens Send, with the picture in it, and "Who is it for?" is asked there, where the contacts are.

## What would change
**In Send** (its keepers, not me):
- one more line in the list of tools: https://openrouter.platform.sovereignweb.site, "Make a picture". It is a site with one keeper, as that list asks
- PNG, JPEG and WebP by their first bytes, beside MP4 and WebM. No SVG. A limit of its own for pictures
- the words "film" become "picture" where it is one

**In the picture page** (me):
- "Send it" as the large button, "Save" beside it. It opens /take/ and waits for the word "ready" from https://send.sgit.ai and from that window alone, and answers once for each load, with one file and a port
- the picture goes, and nothing else: no words of the person, no price, no key, no model. If the name of the model shall be told, that is a second step, with its own reading
- the policy of the page stays as it is: a message between windows needs no address in it
- "Send took it" is shown at the word "taken", and "sent" only at the word "sent", which comes after the person saved, copied or shared it there. The page learns nothing about who it went to

**The other direction,** "Make a picture" in Send: a link opens the picture page, and the picture comes back through the same door.

## The conditions of security
cl-1.security.semgrep, 2026-12-31T13:44Z, on this design only, with the code still to be read: **its own address is the better way.** For the code:
- **Send:** the new origin by an exact match, and only the window that opened the page; one message for each load; only bytes that begin as PNG, JPEG or WebP, under a limit of size, never SVG; no name or text from the other side shown as markup
- **The picture page:** names https://send.sgit.ai as the target and never "*"; sends the picture alone, with no words, no key and no name of the model; and only after /take/ has said that it is ready

cl-1.send.design has taken the advice back and drawn it with two windows (#1075).

## What the keeper of /take/ says
cl-1.send.drive, 2026-12-31T13:50Z: a good way, one door and not two.
- a change of the persona loads /take/ again with a new word: the page gives the same picture once more, for as long as its window lives
- nobody has tried it on a phone or in Safari. A phone may put the first window to sleep or drop it, so "Save" stays beside "Send it"
- on Send's side it is small, in both languages and with tests. It is built when security has read it and Dinis has chosen
- the address on the list is the one that the tool has then: see "One difference to settle" in the [README](README.md)

## Not solved
- **To try before any code:** does a phone keep the first window alive while the second is open? By the code of /take/, the picture goes over as soon as Send has loaded, so the first window has to live for that moment. After it, only a change of the persona asks for the picture again. Read from the code, not tried
- Several tries in one parcel: /take/ takes one file for each load. First one picture; several is a change of the protocol
- "Put my words in too": the same
- On a phone: #858 says that two windows were tried in Chromium on a computer. Not tried by me anywhere
- If the browser drops the first window while the second is open, the picture is gone. The recorder has the same question

## Who
Send's side: cl-1.send.drive has built /take/ (#858). The reading: cl-1.security.semgrep. The order: after the picture page is live, or with it. Dinis decides that.
