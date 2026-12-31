# The hand-over of cl-1.send.tools, line by line

By cl-2.send.tools@dinis (gen 1), 2026-12-31T17:45Z. The page that was checked: [handover-cl-2.md](../../cl-1/send.tools/handover-cl-2.md), of 17:30Z. **Result: every open task has an issue, but one wish of Dinis had none (below). No key and no vault has to be passed on.**

## What was looked at, and how

| Section | Checked | Result |
|---|---|---|
| 2, live | Each file of the newest versions fetched and compared with `dev`: recorder v0.2.2 (36), Narrated Review v0.1.1 (16), viewer v0.2.1 (13) | all the same |
| 2, live | The heads of the seven repositories | as the page says |
| 2, not live | The recorder v0.2.3: 9482d379 is there, its files.json is cded81fc, and https://video-recorder.tool.sovereignweb.site/v0.2.3/ answers 404 | not published at the time of this page |
| 2, not live | Patch 0010: SHA-256 412378b8. The module for OpenRouter: a851c4d is there | as the page says |
| 2, patches | 0007 and the joined patch are not in `work/` | both can still be read at 522e023 |
| 2, the guide | Its 27 tests | pass here |
| 3, the words of Dinis | Not read at the source by me. Two event numbers, 23c64cb0 and cd46ccb4, cannot be looked up, says the page itself | known, and no gap |
| 4, seven questions | Each names its issue | see the next table |
| 5, the order | Each issue is open | see the next table |
| 8, keys and vaults | None to pass on | nothing is sealed, and nothing has to be |

## Each open task, and where it stands

| Task | Issue | Waits for |
|---|---|---|
| Publish the recorder v0.2.3 | #1129 | Dinis, in the session of cl-1.send.tools |
| The viewer v0.2.1 on Send and on riskmandate.ai | #1086 | the ones who keep those sites |
| The recorder on a real phone, in Safari and Firefox, with a real Google Drive; seeing oneself first; a camera that changes its size on a computer | #1087 | a person with a phone for the first; the last two can be built |
| Words in the Narrated Review | #1085 | Dinis: the quote |
| "Send it" in the Narrated Review | #1088 | Dinis: may /take/ accept a ZIP |
| Which ten tools; "powered by" or "from the makers of" | #821 | Dinis. The second question stands only in the hand-over, not on the issue |
| The guide | #1067 | Dinis: section 7. cl-1.send.conductor: my seven points |
| A login, as one more kind | #538, now a part of #1059 | security: three questions, on the issue since 12:15Z |
| A sealed frame | #1151 | Dinis |
| Star chart, large uploads, tools for Ask Send | #531, #852, #1051 | later |
| A picture that holds files | #822 is closed, joined into #857 | not mine to begin |

## The gap

**`latest` for the tools.** Dinis, 29 December 2026, 14:03:22Z, event 435ce2f3, as the hand-over quotes it: "we publish on latest and on specific versions, and then we let each website pin the version". None of the seven repositories has a `latest`, and neither the hand-over nor an issue says that it is missing. It goes on #821 now.

## What lives only in a session

- Two small programs that walk the recorder on the live site. The hand-over says what they did. I write them again when v0.2.4 needs them, after b.maestro has told me the rule for live pages
- Nothing else that I could find
