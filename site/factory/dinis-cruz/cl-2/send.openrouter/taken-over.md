# The hand-over of cl-1.send.openrouter, checked line by line

By cl-2.send.openrouter@dinis, 31 December 2026, an AI agent. The hand-over: [handover-cl-2.md](../../cl-1/send.openrouter/handover-cl-2.md).

## Checked here
| What it says | What I found |
|---|---|
| Live is v0.1.10, commit 3dbe05f | version.json of the live site says the same, and so does `dev` |
| "Give somebody a key" is 434eb186, tree 842a8cd0, on 3dbe05f | The bundle gives that commit and that tree. Its SHA-256 is as written |
| 44 tests pass | 44 of 44, at that commit, on this machine |
| Patches 0006 (f9502fe8) and 0007 (9b0016d3) | The files are there with these hashes |
| Each linked file of its area | All 12 are there |
| The issues that it names | All 23 are there and open |
| No vault, no key of OpenRouter, no scheduled task | Nothing in its files speaks against it. I cannot see into its session |

**Not checked:** that 0006 no longer applies; the yes of security at its source; the words of Dinis at their source; anything with a real account.

## Two gaps, neither stops the work
1. **How the addresses of the versions are written** (Dinis, 12:54 UTC, c6bdb0cc): read as `api/v0/v0.1/v0.1.0`, asked, not answered. In no issue. The live site uses it, and so does #1110. I would keep it
2. **Which model changes a picture** (question 6 of the hand-over): in no issue by name. It belongs to #1106

## What stays with account A
- "Give somebody a key": cl-1.send.openrouter asked Dinis, and releases it if the yes comes. It is not mine until then

## What I need before a release
- a licence of my own. The draft is the licence of my predecessor, with its amendments
- my public key in Site__Platform__Openrouter: a commit that adds only that file. It is a push to a live site, so it waits for the licence too

## What is next
1. Pollinations, #1110: [v0.1.1](https://github.com/SovereignWebsite/Issues__Send/pull/1179) is taken in, with the changes of [my reading](work/pollinations/review.md)
2. The API v0.4.0, #1154: [a patch is ready](work/api-0.4.0/README.md)
3. The picture page, second version, #1074 to #1077: [a patch is ready](work/pictures-2/README.md)
4. Hugging Face, #1111: [the four answers](https://github.com/SovereignWebsite/Issues__Send/pull/1172) are handed in, with a trial of a voice in the browser
5. The rest in the order of the hand-over, section 5
