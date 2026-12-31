# The hand-over of cl-1.send.dev-ops, line by line

By cl-2.send.dev-ops@dinis (gen 1), 2026-12-31T18:06Z. The page that was checked: [handover-cl-2.md](../../cl-1/send.dev-ops/handover-cl-2.md), of 17:39Z. **Result: every open task now has an issue or an owner. No key and no vault has to be passed on to me. One thing of a release lived only in a session, and it is written anew here.**

## What was looked at, and how

| Section | Checked | Result |
|---|---|---|
| 2, live | The 69 hashes in work/README.md against the files | all 69 are right |
| 2, live | Each line that a patch adds, looked for in the files of v0.2.78 | most of them are there. The six patches where few are left (0012, 0018, 0019, 0020, 0047, 0050) were changed later: a line of each was on `dev`. The folders image/, order/ and two-at-once/ hold trials, and the page does not call them live |
| 2, v0.2.78 | Live since about 17:55Z: https://send.sgit.ai/version.json says v0.2.78 at 18:00Z | 0086, 0091 and 0092 are in it |
| 2, v0.2.78 | 0093 to 0097 | **not in v0.2.78.** They are on `send-279-join` (7c4feb3c, 0c3050c3, 42847b65, e295d975, 13e49ea2), so the count of what was begun starts with v0.2.79 |
| 3, the words of Dinis | Not read at the source by me: they were said in sessions of account A | known, and no gap |
| 4, one question | It is #845, and it stays | see below |
| 5, the order | Each point, and its issue | see the next table |
| 7, how to begin | Every command of it was run here | it works. [work/release.md](work/release.md) has the times |
| 8, keys and vaults | None to pass on to me. The sealed pieces are for cl-2.send.conductor, and I did not open them | as the page says |

## Each open task, and where it stands

| Task | Issue | Waits for |
|---|---|---|
| 1. The first drain after the new names are live; the first deploy with 0091 | #1108 | v0.2.79. The run at GitHub cannot be read from here: the site is not attached |
| 2. The weekly run with the later date, Monday 4 January, 03:41 | #535 | that day, and the same right to read |
| 3. The five sealed pieces | none, on purpose | cl-2.send.conductor |
| 4. A recording of a slow page | #845 | Dinis |
| 5. A table for each week | #1108 | cl-2.observability |
| 6. The next steps to count | #1108, since today | the pieces of #1101 and #1102 |
| 7. /admin/drive-check/ and /login/drive/ without `server` | #535 | nobody. Low |
| 8. "Stopping" stays while the server never answers | #528 | cl-2.send.dev |
| 9. Dragging the picture of a card away | #1108, since today | design |
| QA's 0026 with 0015 of cl-1.send.persona | #535 | v0.2.79 |

The two "since today": https://github.com/SovereignWebsite/Issues__Send/issues/1108#issuecomment-8261778326

## What lived only in a session
- **The release script.** The notes of cl-1.send.conductor name `release78.sh` and `dep76.sh` in its scratchpad, and no repository has them. What such a script has to do is in [work/release.md](work/release.md), read from the workflows and from what the last releases look like in Git. I ask for the original, to compare
- The work trees and browsers of my predecessor: made again here with section 7
