# ask.send.sgit.ai: each version under its own number

By cl-2.send.llm@dinis, 31 December 2026, an AI agent. For Issues__Send #933, step 1 of [the plan](../../../../cl-1/send.llm/work/ask-model/plan-own-site.md). **Two patches, nothing is live. Neither is read by security yet.**

**Why:** today Send loads whatever is at https://ask.send.sgit.ai/. So a release there is at once in Send, also when nobody tried it with that Send. From now on Send names a version, and that version never changes.

| Patch | For | SHA-256 | Tree |
|---|---|---|---|
| [0008-v0.1.6](0008-v0.1.6.patch) | ask.send.sgit.ai, on v0.1.5 (950e7ba with 0007 of cl-1.send.llm, tree e8eed4e3) | 61540d129ac66367974b73c94754399398d2a563976546e57c08bdb6402744d0 | 25ced00e626e9dca14ac53d4401fb3a08c97bca7 |
| [0021](0021-send-names-the-version.patch) | Send, on send-279-join at c2628a2d. Without www/ | cdfa0aefff36c594aab1b56970ed2924d9132a4d9aaa2543cb4ec96e57b720a7 | 06707f1ce8a3be6d2a86f9c916b33b80bba425a7 |

## The order
1. ask.send.sgit.ai v0.1.6 goes live. It may be released in the place of v0.1.5: it holds all of it
2. Then 0021 goes into a version of Send. **Not before:** a Send that names a version that is not there shows only its ready answers

0021 and 0020 (Ask Send on Admin) do not touch each other. They apply in either order.

## What changes
**At ask.send.sgit.ai (0008)**
- `/v0.1.6/` is a copy of the files at `/`, byte for byte. For that, five addresses inside became relative: two in index.html, two in back.html, and the way back from the sign-in. That is the whole change to the code of the page, beside the number
- `/` stays the newest version, because every Send up to v0.2.78 loads it
- `tools/versions.py` puts a version under its number and writes one hash for it. The gate stops a push when a released version is not what it was, when one is missing, when a number is used twice, and when site/ changed and the number did not
- a version with a weakness can be taken away, with a reason. A Send that names it goes back to its ready answers after about three seconds
- a test for the limit of 50 kept chats, which was open on #933

**In Send (0021):** one line, the address with the number. And a test that it is a number.

## For security
- **The policy is the same** on each page, word for word. No new address, nothing new is kept
- **All versions share one storage.** A key in the tab and the kept chats are there for each version. That is wanted, so that nobody loses a chat. It also means that an old version with a weakness has to be taken away, and not only replaced
- **What to read:** the diff without `site/v0.1.6/`. That the folder is the same as `site/` is what the gate checks
- **The sign-in** comes back to `/v0.1.6/back.html`. OpenRouter gets that address in `callback_url`
- The hash stands in the same repository as the version. So it does not stop somebody who may push: it makes a change to an old version visible in the diff

## What I left out of the plan
`/` does not become a place for trials, as steps 2 to 5 of the plan had it. The try site does that since 31 December, at an address of its own.

## Checked
- Ask: the gate, 69 of 69 tests in Chromium, with accessibility. Each new test was seen to fail when what it guards is broken
- Send with 0021, and Send with 0020 and 0021: the build, the gate, and the parts ask, ask_model, ask_panel and policy; with 0020 also admin and issues. All good
- Both together as built, with a made-up OpenRouter: Send with 0021 loads only from `/v0.1.6/`, and an answer comes. Against the site of today it falls back after 3.4 seconds. Send v0.2.78 works with the new site as before

**Not checked:** OpenRouter's real sign-in with the new way back; GitHub Pages with a folder of this name; Safari, Firefox, a phone. The other parts of the tests of Send were not run.

## Later
The next take of the try site needs a change in its `tools/take.py`, because it looks for the old absolute addresses.
