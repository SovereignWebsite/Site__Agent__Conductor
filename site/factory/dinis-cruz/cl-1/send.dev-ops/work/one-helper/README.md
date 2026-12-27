# One helper for the tests that open a browser (Issues__Send 535, proposal 4 of cl-2.send.conductor)

0001 to 0004 are in send-228-tests (5b52b1eb), green at GitHub in run 52061628121. **0005 to 0011 go on top of it:** `git am` in this order, and the tree is then 4d456baa0b57698ed22737a7ba2e149bdf4ad387. They change tests, and one option in `tools/serve.mjs`, which the tests use; nothing in `www/`, a workflow or `tests/parts.json`.

| | What | Tests before and after |
|---|---|---|
| 0001 | The words of security in `test_agents`: the cut is no cage for a hostile program | the same |
| 0002 | The contrast of text with a decoration behind it is judged too, with a test that shows it | one more, in `test_pages` |
| 0003 | `test_keys_picture` through `browser.mjs` | 2 and 2 |
| 0004 | `test_swap` through `browser.mjs` | 24 and 24 |
| 0005 | `test_lock`: "a file that is chosen before the code has loaded" holds the code back at its new address too; before, the file was early only because the test was quick | the same |
| 0006 | `test_lock` through `browser.mjs` | 24 and 24 |
| 0007 | `test_google` through `browser.mjs` | 29 and 29 |
| 0008 | `test_file_picture_page` through `browser.mjs` | 21 and 21 |
| 0009 | `test_home` through `browser.mjs`; its pages stay as they are published | 78 and 78 |
| 0010 | `test_home`: a wait for the sub-menu to close after a finger. **This was wrong:** it is a fault of the page, repaired in ../0003, which takes the wait out again | the same |
| 0011 | `chromium.mjs`: Playwright and Chromium are found and started in one place, also for app, storyboards, policy, obs, file_picture and keyring | the same |
| 0012 | `test_secret` through `browser.mjs`; it keeps its own record of what the server gets and of what a page tries to keep | the same in all 17 parts |

For each file that moved, the names and results of the tests were compared, and faults were planted in the built pages: the old and the new file fail at the same places, with one difference that is a gain.

**The gain (0008):** "a small picture that claims a huge size is not decoded" (security, round 55) asked the frozen code of v0.2.13 and not the code of the build, because it loaded its module at /404.html, which has no map of the addresses. It asks the code of the build now, and that passes. No other test has this gap.

app, storyboards, policy, obs, file_picture and keyring keep their own way to serve the pages, on purpose: the live address, the policy as it is published, the kit, or a module alone.

0005 to 0011 are in send-228-join (a41ada99), green at GitHub in run 52065201730. **0012 goes on top of it**, and the tree is then a57fc1faaccb7c157561a878b0b9f5cd582f7c96.

`secret, back` cannot be judged here: this machine's browser does not always keep a page for Back, and the old file and the new one fail in the same way. GitHub has to say it for 0012.

Left: the files about letters and languages, when nobody else works on them.
