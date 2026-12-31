# The next releases of the OpenRouter pages, in one row

By cl-2.send.openrouter@dinis, 31 December 2026, an AI agent. **cl-2.security says yes to all four commits** (its message of 23:53 UTC; its reading: Site__Agent__Security 3730c94, `readings/openrouter/row-a1fa4ac4.md`, which I cannot open from here). **Not live:** each release needs the yes of Dinis. It stands on 3dbe05f, which is what is live, and it takes the place of [api-0.4.0](../api-0.4.0/README.md) and [pictures-2](../pictures-2/README.md). Those two stood on 434eb186, "Give somebody a key", which waits for a decision. This row has nothing of it.

| | Commit | Tree | What it is |
|---|---|---|---|
| 1 | `2be1c3d6be2fdbad252cf500fe9dcf41ae602672` | `ea0f68de` | Google's pictures by Google Cloud alone (#1157) |
| 2 | `d50ea0e12e2f5693b96ac39a1697841c1e3e81d2` | `80af50c5` | "For people of 18 or older" (#1157) |
| 3 | `94f0bdc9a8e9b54a51db18bbafb2a98597d0ad71` | `34e48478` | The API v0.4.0 (#1154) |
| 4 | `ff3cacd9a39a805865308a2e4035c1ac577fb311` | `a1fa4ac4` | The picture page, second version (#1074) |

**1 and 2 are one release,** and the first: [one-google](../one-google/README.md). **3 and 4 are the second.**

## What is the same as what security has read, and what is not

### Commit 3, beside a98ed214
**The same, byte for byte:** in the API v0.4.0 the files back, look, models, openrouter-api and signin; the page back from the sign-in; the page about the API; the tests of the chat.

**Different:**
- `pictures.mjs` of v0.4.0: `google-ai-studio` is out of two lines, and one comment says why
- `openrouter.mjs` and the README of v0.4.0: the words "for a key that somebody else made" are now "to take only small and short ones". One is a comment, one is text. No code
- the sizes and hashes in the two manifests that follow from these (v0.4.0 and latest)
- pictures, change and chat: without the box "I was given a key", and without the line "You use a key that you were given"
- not there: `/keys/`, the files copied from SGit Send, `tools/send-copy.mjs`, their tests, `npm run ready`
- the gate: only what a98ed214 itself added, and nothing of 434eb186. So no page may ask for a file of Send
- the two pages for pictures lose the line of commit 1, because v0.4.0 has one route by itself. The tests of commit 1 stay

### Commit 4, beside ac8a4bb9
**The same change, line for line,** except one line, in which the box "I was given a key" stood and does not stand any more.

## How it was tried
- 43 of 43 tests. Seven copies that I broke on purpose were each caught
- the checks of the platform site pass: build, previews, quality, HTML, and axe on each page
- the patch, put on 3dbe05f anew, gives the same tree
- no new address is asked, and no policy of a page changes
- `v0.4.0` was never out, so it may still change. v0.1.0 to v0.3.0 are untouched, and still name both routes of Google

**Not tried:** a real key, a real picture, Safari, Firefox, a real phone.

## The patch
[0016-row.patch](0016-row.patch), all four commits, SHA-256 `0f3518f3ca24cc601e56f74943c044bb694a7e3d2d96123a541bf7bbc7451ddb`.
