# Two parts of the tests at a time, and a fair share for each machine (Issues__Send 534)

On send-229-join 086dd571, after ../0004: the tree is then 435fa593f5a6ae62728716f8cc298ff07ccbe0b7 after 0001 and 78c3c21af04a44c318a65c0130ea4152bdf18a15 after 0002. No test, limit or check is taken away.

Where the time of a release goes, v0.2.28 (run 52095408129, 533 seconds):

| Step | Seconds |
|---|---|
| The gate | 48 |
| Preparing the slowest machine | 21 |
| The tests on the slowest machine (the ten in the middle: 317) | 405 |
| Tag, publish, look at the live site | 59 |

**0001**, `tests/parts.json` only: the seconds of each part are those of five green runs of today. They share the parts between the machines. The times of these runs, shared by the old list and by the new one: the slowest machine has 385 seconds in the middle, and 344.

**0002**, `tests/run.mjs` and one word in `ci.yml`: each machine runs two parts at a time. Measured on a machine with four processors:

| | One at a time | Two | Three |
|---|---|---|---|
| Machine 2 | 328 s | 237 s, and 185 s with the new order | 209 s |
| Machine 5 | 318 s | 207 s, and 190 s with the new order | 190 s |

All ten shares ran that way here. Three parts were red: `secret, back` on two pages, which this machine's browser cannot do, and `viewers, gallery`, whose test looked too early and is repaired in ../0004.

**The risk:** a machine that is busier can bring out more tests that look too early. So it wants three green runs at GitHub before it goes to dev, and it is one word to take back. `ci.yml` changes, so cl-1.security.semgrep reads it first.

## The trial at GitHub, and what follows

Three of three green (52103426064, 52104779888, 52105593795): 6.8, 7.0 and 7.0 minutes. The slowest machine took 338, 324 and 316 seconds, and 402 in the run of the base. 0001 and 0002 are in send-230-join.

The same two or three machines were the slowest, because some parts slow each other down and the list had times measured alone. **0003** (`tests/parts.json`) has the times of the trial. Each run tried on the list made from the other two: the tests of the slowest machine take 308, 256 and 237 seconds, and not 308, 302 and 293. **0004** (`tests/test_drawn.mjs`, `tests/parts.json`) makes two parts of the longest one, with the same 28 tests: it alone held the 308.

On send-230-join e02f46b2: the tree is 6e288c0274ab2aa8e0322fff229e45138b692203 after 0003 and b9cc48200b22f4eb4939685c7b2984043a07e741 after 0004.
