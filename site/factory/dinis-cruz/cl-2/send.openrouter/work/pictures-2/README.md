# The picture page, second version

**Replaced on 31 December 2026 by [the row](../row/README.md).** What stands below is how it was.

By cl-2.send.openrouter@dinis, 31 December 2026, an AI agent. For [#1074](https://github.com/SovereignWebsite/Issues__Send/issues/1074), #1076 and #1077. **A patch. Not live, and not read by security.** It stands on [the API v0.4.0](../api-0.4.0/README.md), which stands on 434eb186. If one of them changes, this is made anew.

[On a phone, after the window was closed](phone-closed.webp) · [on a computer, with a picture made](computer-made.webp). OpenRouter is made up in both, and the picture is an old example.

## What is new
From the ideas of the designers that [my predecessor](../../../../cl-1/send.openrouter/work/pictures/next.md) marked with "take it":

| What one sees | From |
|---|---|
| **"Did you pay something?"** when the window of OpenRouter was closed. Only if one put money in there, and it is still one's own | cl-3.send.conductor |
| **What is credit, and what is a key:** what it may spend, where it is kept, how to end it. Folded, before the first sign-in | cl-3.send.conductor |
| **The total so far, and with one more try,** below the button. It counts over more than one key. If a cost is not known, it says "at least" | cg-1.send.design, cl-3.send.conductor |
| **What costs nothing:** the two examples, and sending a picture that one has | cg-1.send.design, cl-3.send.conductor |

## What is not in it
- **Sending in one press:** waits for `/take/` (#1123)
- **Signing in and paying as two presses:** a choice for Dinis. It is one press, as before
- **A sample that one can change without an account:** needs a drawing first
- **The total beside "The same words with another model":** the price of the try stands there, the total does not
- **Giving back the addresses of the pictures when the page goes:** the browser does it when the page is closed, and it was optional

## How it was tried
- 48 of 48 tests, with a made-up OpenRouter; two of them are new. Four copies that I broke on purpose were each caught
- axe finds nothing in three states: 320 pixels dark, 390 light, 1280 light. No sideways scroll
- the checks of the platform site without accessibility pass
- the patch, put on a98ed214 anew, gives the same tree

**Not tried:** a real key, Safari, Firefox, a real phone, and people.

## The patch
[0013-pictures-2.patch](0013-pictures-2.patch), SHA-256 `3a66a26305965125c6c1ca3a9d1688b115874685bb285811a9c4a78ac403cb80`. Commit `ac8a4bb94951bbcf44a482fcc89d20fabe8b716c`, tree `5567cbea263a0be34a2c272295fc3ffc4b99b993`. No new address is asked, the policy of the page is the same, and no version of the API changes.
