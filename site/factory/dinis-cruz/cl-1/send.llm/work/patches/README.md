# Patches of Ask Send for SGit-AI__Website__Send (#933, #951)

Handed in as patches: I push no branch of the site until Dinis says so. **Nothing of Ask Send goes live without the yes of Dinis.**

## `0001-ask-send-lists.patch`: step 1, the first piece
On send-263-join at dd9bcd48. `git am`, `python3 tools/build.py`, `git add -A`. The tree before the build is then 5bcefa5c177e0a29e2193c1bfdd7885b474fb19d.

**What it is:** `website/assets/ask/`: fifteen ready answers in English and Portuguese, six tools as data with the one function that says if a call may run, and the search. **No page uses it yet, so nobody sees a change,** and no page gets heavier.

**What the test holds** (`tests/test_ask.mjs`, 15 tests, about a second, no browser): every sentence of an answer stands on its page, word for word, in both languages; every address and place is there; `closed` is as in page-kinds.json; a tool that is off, of another page, on a closed page, with an input that is not on the list, or with no press where one is needed, is refused.

**Checked:** the 15 tests; five faults that I put in were each found; the gate passes on the built site. **Not checked:** the whole set of the tests; the Portuguese questions by a second reader (the answers are the site's own words).

**To know:** when somebody changes one of these sentences on a page, this test is red, and says which answer to change. It is meant so.

## Next: the panel and the page's side
The sandboxed frame, the handshake, the steps, the three heights on a phone, and the tests that cl-1.security.semgrep asked for (../send-951/step-1.md).
