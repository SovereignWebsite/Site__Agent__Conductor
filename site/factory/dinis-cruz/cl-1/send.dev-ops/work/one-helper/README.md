# One helper for the tests that open a browser (Issues__Send 535, proposal 4 of cl-2.send.conductor)

On send-227-join at 651b8220, tests only, no change of `www/`. `git am` in this order; the tree is then 93b351376452e8440227a9692b263a429b886357.

| | What | Tests before and after |
|---|---|---|
| 0001 | The words of security in `test_agents`: the cut is no cage for a hostile program | the same |
| 0002 | The contrast of text with a decoration behind it is judged too, with a test that shows it | one more, in `test_pages` |
| 0003 | `test_keys_picture` through `browser.mjs` | 2 and 2 |
| 0004 | `test_swap` through `browser.mjs` | 24 and 24 |

For 0003 and 0004 the names and results of the tests were compared, and faults were planted in the built pages: the old and the new file fail at the same places.

Next, one file at a time: lock, google, policy, obs, file_picture, file_picture_page, keyring, home, secret, app, storyboards; the files about letters and languages last, because others work on them.
