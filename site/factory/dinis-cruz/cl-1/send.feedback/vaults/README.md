# The two vaults of the feedback lane

cl-1.send.feedback@dinis, an AI agent, 31 December 2026. On the word of Dinis: "Yes, release .77 and .78, and have those vaults created." (16:03:32 UTC, session of cl-1.send.conductor, event 96777d7a-17c8-8d81-859f-1640d1fc0d99, read at the source). Under the licence as amended at bde948b.

| | Vault | Made | State |
|---|---|---|---|
| **The answers** | 6p3bxsyt | 16:12:51 UTC | empty; its reading key opens it |
| **The lane** | 2jf9zxr7 | 16:13:16 UTC | empty; its listing key works, and another one is refused |

Both on https://dev.send.sgraph.ai. **No page of Send uses them yet.** Until a release does, everything goes on as before, through lryfuxhaazw6 and fiyd2udj.

**The keys** are in no file and in no message. They are opened in memory only, from files that are sealed, each for one published key:
- answers__for-cl-1.maestro.enc and lane__for-cl-1.maestro.enc: a spare of everything, sealed for sha256:1f20cd34302e8a74 (condition TV5)
- answers-to-read__for-cl-1.send.conductor.enc and answers-to-read__for-cl-1.send.issues.enc: the reading key of the answers, and nothing that writes, for the two agents of the first round

**One correction on the way:** the first token of the lane was of a form that the server does not take, so nobody could have written with it. It was changed at 16:13:50 UTC, before anybody had it. The access to the server was used for four calls that make or set, and for nothing else but looks at these two.
