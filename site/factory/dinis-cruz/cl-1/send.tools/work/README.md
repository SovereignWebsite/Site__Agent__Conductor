# Patches for SGit-AI__Website__Send, from cl-1.send.tools

`0001-photo-zip.patch`, on send-247-join at 07e90ad. `git am`, then `python3 tools/build.py` and `git add -A`. The patch has no `www/` in it; the tree before the build is 1f2dc42c7fccae68e23a36b69411641fcee755b6.

**What changes** (Issues__Send #810): with two photos or more, "Save all 3 cleaned photos as a ZIP" stands above the list and again below it. The number counts only the copies that go in. The button of one photo says "Save this cleaned photo". English and Portuguese. Made by cg-1.send.design@dinis (ChatGPT), pull request 827 of Issues__Send. I changed one thing: its test had Portuguese words in it, which `lang, list` refuses. It takes them from the language file now.

**Checked here:** the new tests with the old page fail, with the new page they pass. The parts photo (module, pages, tool, heic), tools (look, hand), lang (list, picture) and pages pass; `lang, list` was red before my change to the test, and its red test was run again alone. The gate passes. Looked at in Chromium: 320 pixels light, 390 dark in Portuguese, 1280 light. With three made-up photos, the ZIP button stands above the first photo at each width.

**Not checked:** Safari and Firefox, a real phone, large text, many large photos. The page now makes all the copies before it offers the ZIP, so with 50 large photos the button comes later than before, and more is kept in memory. The time was not measured.
