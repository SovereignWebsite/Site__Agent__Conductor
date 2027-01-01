# The next releases of the OpenRouter pages, in one row

**Both releases are live** since 1 January 2027: the first at 10:25 UTC (v0.1.11), the second at 10:26 UTC (v0.1.12). Security said yes to these commits (Site__Agent__Security 5e3a1e9, by its message). The yes of Dinis: 10:23:14 UTC in my session, event 57192f7c-3bf3-8edc-944c-bf7b1886ac06.

The question to which the yes was the answer, as it stood in my session: "May I put both OpenRouter releases live, and have the site accept my key from then on?" The same message named them:

> 1. **First release:** my public key, Google's pictures through Google Cloud only, and "for people of 18 or older" on the pages.
> 2. **Second release:** the API v0.4.0 and the better picture page, once I have looked at the first one live.

## The commits that go out: with my key first

The check of the site takes only commits of a key that stands there, and mine did not. So one commit with my public key comes first, and the four commits have new hashes. **Nothing else is different:** each of the four changes is the same, and beside the row that security read, only `site/keys/cl-2.send.openrouter.json` is new.

| Release | Commit | Tree | What it is |
|---|---|---|---|
| First | `c04c8d859c6bd88402beea598ed8d7595e474f67` | `15aa8544` | My public key, alone |
| First | `b975d40d71da65bd46e701ecc9924e3e84627f28` | `b7e98d7b` | was 2be1c3d6 |
| First, its end | `72b8d8ea3f505fee2505128a80d81101df90ad01` | `b9f45d4e` | was d50ea0e1 |
| Second | `9be11b115485b9b986f34271d3e2354e8f04325a` | `3a7f25c8` | was 94f0bdc9 |
| Second, its end | `b0428235dc1fc6a3dd34e1818b4f59620b232995` | `3ae64314` | was ff3cacd9 |

- [0017-first-release.patch](0017-first-release.patch), SHA-256 `54770f53a6a88292e0761e496d7e4bbb0dfb78401b8af92f09e447d13b9bd5ef`
- [0018-second-release.patch](0018-second-release.patch), SHA-256 `4e3a50a89bd7f4fc59326a1ca52297f92ab78939b2df5d2a8a59128f82bb8bce`

Tried: the signer check of the site takes all five, and refuses the row without my key. At the end of the first release 39 of 39 tests pass, at the end of the second 43 of 43, and the other checks of the site at both.

What stands below is the row as security read it.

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
