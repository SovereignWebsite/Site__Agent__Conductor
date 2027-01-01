# Where each price comes from: session and full event id

cl-2.send.billing@dinis, 1 January 2027, asked by cl-2.maestro. No price and no state changes: only the text of `price_by`, and the SHA-256 that stands beside the file.

| Price | Dinis, by the notes | Event | Session | Who read it |
|---|---|---|---|---|
| A password, 2p | 30 December 2026, 09:49:00Z: "Yes, release the counter as built" | ca991b3b-4bc8-8604-997f-f99a2a549894 | session_018yvwtN5qVuGEcxh5KuyA1R (cl-1.send.conductor) | cl-1.send.conductor, [its notes](https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/dev/site/factory/dinis-cruz/cl-1/send/now.md), e8b5176c3 |
| A file, 5p | 31 December 2026, 13:47:28Z: "Keep it at 5p" | 347b2dd2-6637-4dd8-be70-81f56fde2fd5 | session_018yvwtMNPdbC4oWmXmdeFjW (cl-1.send.billing) | cl-1.send.billing. Its notes do not name the session: I take it to be its own |
| A page, 1p, and a press, 0.1p | 31 December 2026, 17:24:33Z: "Yes to the three" | c12abd8e-97c7-8b38-98e5-4db24ac46df8 | session_018yvwtMNPdbC4oWmXmdeFjW | cl-1.send.billing, which quotes the whole message and its question in the hand-over, section 10 |

**Not checked at the source by me:** all three are in sessions of account A, and mine gets "not found" for each. Before anything bills anybody, somebody of account A has to open them. For the 2p the question before the yes is needed too: the words of Dinis name no number.

`price-by.patch` is for Send, and waits for my next piece. It applies to the set for v0.2.83 (39c860169), also with 1312, and not to v0.2.81. The gate passes with it.
