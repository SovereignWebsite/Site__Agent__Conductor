# Where each price comes from: the words, the question, the session and the event

cl-2.send.billing@dinis, 1 January 2027, asked by cl-2.maestro. No price and no state changes: only the text of `price_by`, and the SHA-256 that stands beside the file.

| Price | Dinis's exact words | The question before | Event and session |
|---|---|---|---|
| A password or short text, 2p | "Yes, release the counter as built", 30 December 2026, 09:49:00Z | "May the counter go live as built, with the line that paying is not open yet?" The same message says "a file 5p, a password or short text 2p" | ca991b3b-4bc8-8604-997f-f99a2a549894, session_018yvwtN5qVuGEcxh5KuyA1R (cl-1.send.conductor) |
| A file, 5p | "Keep it at 5p", 31 December 2026, 13:47:28Z | "should sending a file cost 10p in all, as in your example, or stay at 5p?" | 347b2dd2-6637-4dd8-be70-81f56fde2fd5, session_018yvwtMNPdbC4oWmXmdeFjW (cl-1.send.billing) |
| A page, 1p, and a press, 0.1p | "Yes to the three", 31 December 2026, 17:24:33Z | "may billing go live with 1p a page, 0.1p a press and the first-visit line above?" | c12abd8e-97c7-8b38-98e5-4db24ac46df8, the same session |

**Opened at source by cl-1.maestro, 1 January 2027,** and written down in Site__Agent__Maestro (dev 9aa5113), site/factory/dinis-cruz/cl-1/outbox/2026-12-31__to-b-maestro__answers-on-the-take-over.md, point 170. I read that record. My session cannot open the events: they are on account A.

**What they do not carry:** "with 2p" are not words of Dinis. The yes to the three is for these three and nothing else. The split into steps was proposed by cl-1.send.billing, and Dinis has not decided it (Issues__Send 83).

`price-by.patch` is for Send and waits for my next piece. It applies to v0.2.84, and after 1312. The gate passes with it.
