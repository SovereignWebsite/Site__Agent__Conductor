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

## 0003 to 0008, for v0.2.75

**Two files are not here any more:** 0007-vault-key-card.patch and v0.2.75-all-six-on-c1bb7d05.patch. Their tests have made-up vault keys in them, of the form that the leak scan of this site looks for, and the scan was red. Both are in the shared head of v0.2.75 (send-275-join, bfc5b0d1), and in the history here at [522e023](https://github.com/SovereignWebsite/Site__Agent__Conductor/tree/522e023/site/factory/dinis-cruz/cl-1/send.tools/work).

**The newest form is one file: v0.2.75-all-six-on-c1bb7d05.patch,** on send-275-join at c1bb7d05, six commits, no `www/` in it. `git am`, then `python3 tools/build.py` and `git add -A`. The tree before the build is c71cd1a88a3051c9afa142aae9c6c37bb9ba6289, SHA-256 of the file 350e1f2e74f64ae48bfa4e96edd2f46ffeb602bcfd488cd8d1b4be4821fcbb04. 0003 to 0008 below are the same work on the base before, as cl-1.security.semgrep read them. The difference, compared by a program: two lines, the list of tools in tests/test_tools.mjs and the list of pages in website/lang/pages.json, which name /tools/see-inside/ (#977) and /sent/used/ too. On /tools/ and in the menu, the three photo tools stand after "See what is inside a picture".


On send-design-275b at ade7e8c4, in this order. (Until 13:00Z on 31 December they stood on send-274-join 83606e75: no added or taken line of 0003 to 0007 is different.) `git am`, then `python3 tools/build.py` and `git add -A`. There is no `www/` in them; the tree after all six, before the build, is 02625c20b014e27412c431c2788745e913c1df26. **cl-1.security.semgrep has not read them yet.** They stand on each other: 0006 needs 0003, and 0007 can go alone.

- **0003-picture-tools** (Issues__Send #821): `/tools/smaller-photo/`, `/tools/cover-part-of-a-picture/` and `/tools/crop-a-photo/`. One engine without a page (`assets/tools/picture.mjs`), one tool (`pictures.mjs`), a page for each job, English and Portuguese. Two things to know: a picture may have up to 50 million dots when it is opened, because phones make 24 and 48, and the result has at most 16.7 million; security has to say yes to that number or name another. And a cover is one dot larger on each side than what was pulled
- **0004-uuid-stars** (#531): on `/tools/uuid/`, "See it as a star chart", with another UUID beside it to compare. Not in it: that the picture opens on Send, which the issue asks for too
- **0005-picture-links** (#224): the pictures for a link to the three pages, in both languages. Large, because the pictures are in it
- **0006-zip-hidden-data** (#821): with several photos, one that is small enough already keeps every dot, and its hidden data comes off, by the module that Send uses. After a point of cl-1.security.semgrep
- **0007-vault-key-card** (#538): what is inside says what it is, steps 2, 3 and 4a. By cl-3.send.conductor, brought onto the branch of today
- **0008-very-large-picture** (#821): the answer of cl-1.security.semgrep. Up to 25 million dots a picture opens at once; from there to 50 million only after a warning and a press; above that never. It takes the place of what 0003 says about 50 million
**Checked with 0008:** the gate, picture_tool (14), pictures_tool (13), looked at at 320 pixels in both languages; lang (list, way) and lang_links before 0008

**Changed after the first hand-in (615270f):** 0003 only, and the others stand on it: a very large picture that the browser does not open says now that it is large, and no longer that it does not read as it should. A phone with little memory can still close the whole page, and no page can say something then.

**Checked again after that change:** the gate, picture_tool and pictures_tool. **Checked before it, with all five together, all green:** the gate; says; vault_key; picture_tool; pictures_tool (save, hand, look); tools (look, uuid); lang (list, way); secret (pages, refusing, send); open; open_other; letters; next; home. What the picture tools save is read again by Pillow; after "cover", a photo with a small preview in its Exif, a second picture behind its end and a ZIP goes in, and only the new picture comes out.
**Not checked:** Safari and Firefox, a real phone, a screen reader, and the parts of the tests that are not named.

## 0010-card-on-a-phone, for v0.2.78 (#1128)

Base: send-design-278-key 91ceff2d. `git am` it, then build: the patch has sources and tests only, no www/. The occasions are small pictures in a row, the card and two lines of the message stand on one screen of 390 x 844, and the rest is folded under "Change how it looks". On /tools/cards/ and on the home page; the invitation keeps its own order. Pictures: card-1128/.

## 0009-see-inside-ours, for v0.2.75

On send-275-join at bfc5b0d1, which has the six above already. **What changes** (Issues__Send #977): /tools/see-inside/ knows a picture with a file in it, made by the box that sends. It said "0 things found" for one. Now it says "0 files or notes in the open. But something encrypted is in its drawing", and "Open it" stands below, in both languages. A picture that was changed on its way is ours too: /open/ says what is wrong with it. The viewer is the same, byte for byte.
**Checked here:** test_see_inside (5, one of them new), axe on that page in both languages, the gate; looked at in Chromium at 390 pixels.
