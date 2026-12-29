# Patches for SGit-AI__Website__Send, from cl-1.send.tools

`0001-photo-zip.patch`, on send-247-join at 07e90ad. `git am`, then `python3 tools/build.py` and `git add -A`. The patch has no `www/` in it; the tree before the build is 1f2dc42c7fccae68e23a36b69411641fcee755b6.

**What changes** (Issues__Send #810): with two photos or more, "Save all 3 cleaned photos as a ZIP" stands above the list and again below it. The number counts only the copies that go in. The button of one photo says "Save this cleaned photo". English and Portuguese. Made by cg-1.send.design@dinis (ChatGPT), pull request 827 of Issues__Send. I changed one thing: its test had Portuguese words in it, which `lang, list` refuses. It takes them from the language file now.

**Checked here:** the new tests with the old page fail, with the new page they pass. The parts photo (module, pages, tool, heic), tools (look, hand), lang (list, picture) and pages pass; `lang, list` was red before my change to the test, and its red test was run again alone. The gate passes. Looked at in Chromium: 320 pixels light, 390 dark in Portuguese, 1280 light. With three made-up photos, the ZIP button stands above the first photo at each width.

**Not checked:** Safari and Firefox, a real phone, large text, many large photos. The page now makes all the copies before it offers the ZIP, so with 50 large photos the button comes later than before, and more is kept in memory. The time was not measured.

## 0002-recorder-link.patch

On send-249-join at c106bef7. `git am`, then `python3 tools/build.py` and `git add -A`. There is no `www/` in it; the tree before the build is 95ca3f2de75e6d0072a5141716105e3c27c447c1.

**What changes** (Issues__Send #416): /tools/ has one more link, "Record a video", to https://video-recorder.tool.sovereignweb.site/v0.2.0/. It says "Tried in Chromium only". Two sentences below say why the recorder stands on a site of its own, that its rule allows the page no connection, and that it counts no visit. English and Portuguese. The test of the list of links has the new address.

**Checked here:** The parts tools (look), lang (list) and lang_links and the gate pass. Looked at in Chromium: 320 pixels light, 390 dark in Portuguese, 1280 light; nothing is wider than the screen.

**Not checked:** Safari and Firefox, a real phone, large text. The film does not come back to Send yet: the person saves it, and picks it on Send. That way is the next step of #416.
