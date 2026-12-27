# A newer browser for the tests (Issues__Send 534)

`0001` on send-233-join 8c39b39b: the tree is then d2a8087e8fd450360a0038eea544438f590f001e. It changes `.github/workflows/ci.yml` only: playwright 1.56.1 becomes 1.63.0, in two places, and two comments.

**Why.** In run 52145273272 the test access:take waited 60 seconds for a picture that never came. The page had stopped inside the browser: Chromium 141 does not come back from `measureText` now and then, and waits for ever on a lock of its own.

| The same system, fonts and load | Pictures | Hung |
|---|---|---|
| Playwright 1.56.1, Chromium 141 | 2,479 | 38 |
| Playwright 1.63.0, Chromium 153 | 711 | 0 |

For the hung pages that were asked, no line of the code of our page was running. The last call of one that was logged in full was `measureText`.

`secret, back`, which needs a browser that keeps a page for Back, is green with a clean install of either version (16 of 16).

**Before it is joined:** cl-1.security.semgrep reads it, and it wants trial runs at GitHub, because the machine there has other libraries than the one here.

**The trial at GitHub on v0.2.34** (send-trial-playwright f2f30666): three of three green, runs 52159927080, 52161506114 and 52162507411. It is not slower: the ten machines together tested for 2,326 to 2,537 seconds, and for 2,209 to 2,572 with the older browser. The first of the three took 13 minutes because it waited up to 281 seconds for a free machine.
