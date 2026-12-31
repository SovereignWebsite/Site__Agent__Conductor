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

## 0003-picture-tools.patch and 0004-uuid-stars.patch

On send-274-join at 83606e75, in this order. `git am`, then `python3 tools/build.py` and `git add -A`. There is no `www/` in them; the tree after both, before the build, is 03f78050dace9a4aef8a85cb6d2fc2463182858c.

**0003** (Issues__Send #821): `/tools/smaller-photo/`, `/tools/cover-part-of-a-picture/` and `/tools/crop-a-photo/`. One engine without a page (`assets/tools/picture.mjs`), one tool (`pictures.mjs`), a page for each job, English and Portuguese. **cl-1.security.semgrep has not read it yet.** Three things to know: a picture may have up to 50 million dots now, because phones make 24 and 48, and the result has at most 16.7 million, as the rule said; a cover is one dot larger on each side than what was pulled; and a photo that is under the chosen size already stays as it is, with its hidden data, and the page says that it stays.

**0004** (#531): on `/tools/uuid/`, "See it as a star chart", with another UUID beside it to compare. The code comes at the press. Not in it: that the picture opens on Send, which the issue asks for too.

**Checked here:** the gate; picture_tool; pictures_tool (save, hand, look); tools (look, uuid); lang (list) and lang_links; photo (tool); home. The last four ran on 0003 alone. What the tools save is read again by Pillow. After "cover", also this: a photo with a small preview in its Exif, a second picture behind its end and a ZIP goes in, and only the new picture is in the file that comes out.
**Not checked:** Safari and Firefox, a real phone, a screen reader. The other parts of the tests did not run here. No picture for the links of the three pages is drawn yet.
