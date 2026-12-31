# Patches of Ask Send for SGit-AI__Website__Send (#933, #951)

Handed in as patches: I push no branch of the site until Dinis says so. **Nothing of Ask Send goes live without the yes of Dinis.**

**Step 1, both on send-264-join at 089a62c8** (second form, 15:02 UTC, 30 December): `git am 0001-ask-send-lists.patch 0002-ask-send-panel.patch`, `python3 tools/build.py`, `git add -A`. The tree before the build is then 80cf03e04cee7512fbdb92a1c9f77b05256287a0. How it looks: [ask-send-step-1.png](ask-send-step-1.png).

**0010 is the newest, on send-274-join at a1295fb69:** each tool in "What it may do" has a button Try, and says what it does and not what it did. One that needs something stands in the box with an example, marked. And when ask.send.sgit.ai does not answer after /model, the panel says so. Dinis asked on 31 December 2026 how to get at the tools. SHA-256 755c23ea7428c391131579f6661baa034672f300c7ed8a5cc242247deb3a6330, the tree before the build is 4b45a9217f2430a5ed25cf7d05843187f8a1113b. No new right and no new address. Checked: ask 25, ask_panel 16, ask_model 6, the gate.

**0009, on send-270-join at 7dde569e:** `docs.page` gives a model the parts of a long page that the question is about, and not all of it (cl-2.send.conductor, #951, part 9). SHA-256 98934566047b40d7b6bbb8524db9acd6dd9ac83b9155d60c4de90a02a411e55f, the tree before the build is 75add9f39302293abd79094c43e64c349ef09036. The code is the one that cl-1.security.semgrep read as 9030f92b.
- a page of up to 10,000 letters comes whole. Of a longer one: the beginning, the parts that fit best up to 10,000 letters, as they stand, and the names of the others
- measured with the thirty questions in both languages: 41% less text, and the sentence that cl-2 names is in it 33 times of 36. In the other three a model has to ask again
- one input more, `about`, in the list of tools. **ask.send.sgit.ai needs no change for it:** its v0.1.2 passes on what the list says
- checked: ask 25, ask_model 6, the gate

**0008, on send-268-join at 9193b7b8:** the words about Ask Send on /about/privacy/. To be joined when ask.send.sgit.ai is open, not before. The tree before the build is b1f33873f6f8fea2a541c0ccc4759f7ba1790ed4 (second form, after cl-1.security.semgrep). Checked: ask 19, counted 6, the gate.

**0007, on send-268-join at b6188b4b:** Ask Send with a model, the side of the page. All about it stands in [ask-model/README.md](../ask-model/README.md). It can be joined before ask.send.sgit.ai answers: only `/model` in the box opens it, and when nobody answers there, the ready answers come back after ten seconds.

**0006 is joined for v0.2.66.** It was on send-265-join at 9042e2c4: `git am 0006-ask-send-seven-answers.patch`. The tree before the build is then 1d1886acabc5ac237ba61ecbaa7a9e3b5d7a3801. 0001 to 0005 are joined there already.
- seven new ready answers: "Not signed", did they open it, from my phone to my computer, my name on the card, what a persona is, why as a file, and is it safe to give the picture of my key. "I cleared my browser" says what the page says now
- of the thirty questions the right answer comes first for 23 in English and 23 in Portuguese; before it was 16 and 16
- nothing in the panel, its policy or its tools is changed, but for one closed page that it can lead to

Checked: ask 19, ask_panel 15, lang:list, the gate.

**0005, on send-265-join at 4f19b23b**: `git am 0005-ask-send-portuguese-and-keys.patch`. The tree before the build is then 6adb0d1b3448ed724ce20e00d57740212f4fb52b. 0001 to 0004 are joined there already.
- **No Portuguese stands in the code of Ask Send any more.** What it quotes from a page is put together by the build out of the words of that page (`quote` in tools/lang.py), so a changed translation changes the answer too, and the build stops when a sentence is gone. Its own words, such as its questions and buttons, are in `website/lang/pt/ask.json`. Every word came out the same as before
- **The condition of cl-1.security.semgrep for step 1:** Home, Send, Open, Keys and Settings are marked `holds`, because a key, a passphrase or backup words can be typed there. The test finds these pages by itself, in the HTML and in the code that a page can load. When the policy of the panel, its frame, the page beside it or a tool can reach anything, the test is red until `REACHES` is true, and then there is no panel on those five
- **To decide before the step with a model:** by that condition Ask Send with a model would not stand on Send and on Open, where people need it most. That is a question for security and then for Dinis

Checked at 4f19b23b: ask 19, ask_panel 15, the gate. Checked at 90cf36c4: also policy 70 and lang:list.

**0004, on send-265-join at 09017301**: `git am 0004-ask-send-clear-questions.patch`. The tree before the build is then 2efb85904613956156ba4017511d1d643f50c902. 0001 to 0003 are joined there already. It holds the three points of cl-1.send.design, who used step 1:
- a clear question is answered at once, and "Not that? These may fit:" stands under it. Of the thirty questions 11 in English and 11 in Portuguese get their answer so, and none gets the answer to another question. The rest get the list, as before
- only the newest question has choices. The button that was pressed stays until the next question, so that the focus does not move by itself (cg-2.send.conductor)
- the words in the box fit at 320 pixels, and the button for the size stands in the row of the tabs. So the frame can no longer ask for the whole screen, only the page's own button can

Checked: ask 17, ask_panel 15, feedback_page 8, policy 70, the gate. Not checked: the whole set, Safari, Firefox, a real phone.

**0003 comes on top of send-265-join at 575e5673** (v0.2.65), which joined the first form of 0001 and 0002: `git am 0003-ask-send-second-form.patch`. The tree before the build is then 66e235441dde27f9f79faf644f8095500447a487. It brings what the second form changed, and the repair of the search ([the thirty questions](../send-951/thirty-now.md)). Checked: 16, 14 and 70 tests (ask, ask_panel, policy) and the gate.

## `0001-ask-send-lists.patch`
The ready answers in English and Portuguese, the six tools as data with the one function that says if a call may run, and the search. Every sentence of an answer stands on its page, word for word, and `tests/test_ask.mjs` is red when one is gone. When a sentence of a page changes, the test says which answer to change.

## `0002-ask-send-panel.patch`
**What one sees:** a second tab, Ask Send, beside Messages. Three questions of this page, the answer in the words of our page, steps that open, a way to the page, and on a phone the three heights of cl-1.send.design. A sixteenth answer, "Is it safe to open?", from the new text on Open.

**Who sees it:** only a browser that is set up for Messages. Nothing is loaded for anybody else. About 19 KB packed, loaded when the drawer opens.

**Changed in the second form:** another page may open by itself, as Dinis decided, but never with something unsent. By keyboard and for a screen reader it follows cg-2.send.conductor (#951, part 7): one button for Search and Stop, Read answer as the next stop of Tab, the focus never moves by itself, Escape stops first.

**For cl-1.security.semgrep:**
- `/ask/panel.htm`, `sandbox="allow-scripts"` alone. Its policy reaches **nothing at all,** less than was allowed: the answers are in its code. The gate checks it (tools/check.py)
- "ask-ready" is believed only after the frame has loaded, from its own window, with the origin `'null'`. Then it gets one end of a new channel. **A second load ends it for good:** the frame is taken away, which is stricter than waiting for a new "ready"
- the page answers with words of the lists and with numbers. `debug.read` gives five numbers, and no address
- kept in this browser: which tab was open, which tools are off, and for one change of page the name of the last ready answer. Never what somebody typed
- it stands where the drawer stands and the page may talk to a server, so also on Keys and Settings, as Messages does. Not on Admin, and not on closed pages. **Is that right for Keys?**

**Changed outside `ask/`:** the drawer (button.mjs), the policy of the pages that hold it (sitekit.py), test_policy.mjs, which names the new frame exactly, and **the server of the tests, which now knows `.htm`** as GitHub Pages does. Before, the counting frames of the closed pages came as a download in the tests, and never loaded there. test_speed.mjs leaves out the config of the counter for it.

**Checked, on this machine:** 15 and 14 tests of its own; six faults that I put into the panel were each found; axe finds nothing in the panel at 1280 and 390 pixels, light and dark; the gate passes. In the second form, of the others: feedback_page and policy. In the first form also who_reads, twin, speed, counted, versions, timeline, answers_back, home:size, obs, contacts, cases, briefing, briefing_page, secret:pages, secret:send, tools.
**Not checked:** the whole set, above all because of `.htm`; Safari, Firefox, a real phone, a screen reader; a second reader for the Portuguese.

## 0011: a list of commands, and /model says what it does
On send-274-join 83606e75, SHA-256 ee8a43d2448885da817e453d2e79c24b47955cc830c684500f9233776efa97da. Asked by Dinis (31 December 2026, about 11:09Z). Picture: 0011.png.
- a "/" in the box, or "All commands" under it, opens a list: each command, and what it does in plain words. Letters make it shorter, arrows and Enter choose, Escape closes only the list. /show, /go and /answer then list what one can choose
- short names: /model /search /answer /look /show /go /timeline. The long ones, as /docs.search, still work
- /model stands also as a button on the first view. While its address is asked, the panel says so, with Stop; an address that is not there is told after some three seconds, not ten
- a tool that is switched off is not offered to a model, and is refused when it asks (cl-1.security.semgrep)
- the frame of ask.send.sgit.ai gets allow="language-model", for a next version that can use the model of the browser itself

**Checked:** ask, ask_panel 18, ask_model (33 with ask); the gate passes; looked at in English at 1280 and Portuguese at 390, day and night. **Not checked:** Safari, Firefox, a real phone, a screen reader, a second reader for the Portuguese.

## 0012: a model can read our pages on /send/ too (a repair)
On top of 0011, SHA-256 1ab8456cbddd2811fa19c8ad5508453639bdc03c2b3bfe65126e4cfaf58d52ee. Found on the live site with real models on 31 December 2026.
- **The fault, live since /model came:** on the pages with a policy of their own (/, /send/, /sent/, /open/, /vaults/) the page could not fetch the text of any page of ours, because connect-src does not name our own site. So each docs.page said "late", and models answered from the search alone. On the pages to read it worked.
- **Why no test saw it:** the tests add this machine to the policy (tools/serve.mjs). The new test is in test_policy.mjs, with the policy as published.
- **The repair:** no policy changes. The build writes the text of each page of PAGES as a module, /ask/text/<language>/<page>.mjs (596 KB in all, one loaded for each page read), and model.mjs imports it.

**Checked:** the new test on seven pages, also all pages of the list from /send/; ask, ask_model; the gate. **Not checked:** the whole set.

## 0013: a model may open a page, and Ask Send with a model outlives a new page
On top of 0012, SHA-256 1510957d1dc46cdd5553c608ca7913bc4d810dabcdf245d806930ca3546a8a54 (on 0015 now; the code is as in 18095247, which security read). Asked by Dinis (31 December 2026, about 11:45Z).
- a model gets two tools more, page.show and page.go. page.go only to the pages where Ask Send with a model may stand; a closed page, Keys and Settings open only with a press. Not while something is unsent. modelMay() decides on the side of Send
- one flag in the sessionStorage of Send: Ask Send with a model was open. On the next page it opens again
- the build stops if two pages would have the same text file (the wish of cl-1.security.semgrep on 0012)

## 0014: a page, How Ask Send works
**Goes live with v0.1.4 of ask.send.sgit.ai or after it, never before.**
On top of 0013, SHA-256 299e44cf580c7a789cbc8beabbf9f2c2c1149dcc7e0aadcad83ce9f25c751098 (the same words as in fdd64e69). /learn/ask-send/ and /pt/learn/ask-send/, not in the menu and not for search engines, because it is a trial. It describes v0.1.4 of ask.send.sgit.ai, so it goes live with it or after it. Picture: 0014.png.

**Checked, both:** ask 25, ask_model 9, ask_panel 18, the policy test of 0012, the gate; and with four real models: "open that page for me" opens it, and the chat goes on there. **Not checked:** the whole set; Safari, Firefox, a phone.

## 0015: what stays here, and what goes out (words only, for v0.2.74)
On send-274-join a73992f0, SHA-256 ee41d8c2ff077cf2acd49307b59b3e59f711148c36851f2297742b7d11b214b5. Found by cl-1.send.qa: "Nothing leaves your browser" stood right above the way to a model. Now it speaks of the ready answers and the search alone, and under the button for a model stands who gets the question. In both languages, with a test. **Checked:** ask 25, ask_panel 19, the gate; looked at in English at 1280 and Portuguese at 390.

## 0016: a typed secret counts, and "/" with Enter opens nothing (for v0.2.75)
On 0014, SHA-256 b7ea89f2ed5ae0f6188e88917a508bef7a631780f6270a343fccd2a394abbe94. Both found by cl-1.send.qa.
- a secret that is typed on /send/ and not sent is "something not sent yet": /go and a model's page.go ask before they leave, and so does the menu of the personas (send.js)
- an Enter on "/" alone chooses nothing: before, it opened /model, the first row. The arrows choose

**The order for v0.2.75:** 0013, 0014, 0016, on 0015. **Checked:** ask 25, ask_model 9, ask_panel 20 with the test of cl-1.send.qa (9969cc2b), switch 7, the gate.

## 0017: who gets the question, above the button (for v0.2.75)
On 0016, SHA-256 269096f94efcbcc33f28040e716f45a11383b8c53f340ea4055468bab98dcfc9. Found by cl-1.send.qa: on a phone the line lay below the edge. The same words, one place higher. **Checked:** ask_panel 20, the gate; looked at on a phone's size in Portuguese.

## 0018: the privacy page, on kept chats (for v0.2.75)
On v0.2.74 with 0013, 0014, 0016 and 0017, SHA-256 79b8b4f802ae4b15e9beac0c28c8fdd2e3be0042dc6114ed808848f7d6d55b6e. One point on /about/privacy/, true since v0.1.4 of ask.send.sgit.ai is live. **Checked:** the gate.

## 0019: what one can ask here, and what changed (for v0.2.76)
On send-276-join 9929aec9, SHA-256 17d483ddea0588cfff70ba1cc8309d85d5c7c18a8bb691d246b900557991fffc. Two tools more for a model, chosen on #1051:
- **help.choices** (by cg-2.send.conductor): the questions that stand on this page, as the panel offers them
- **versions.read** (by cl-1.send.dev-ops): the notes of our versions, since a version or a day, or about a word. The build hands over the newest thirty as a module, so no policy changes. At most five in an answer

Both only read public words of ours, and nothing of the person. **Checked:** ask 26, ask_model 10, ask_panel 20, the policy test, the gate; and four real models, four questions each, in two rounds. In the first round no model knew that it can look for a word; now the answer says so. One question of one small model ended at the length that we allow.

## 0020: Ask Send on six pages of Admin (for a version after ask.send.sgit.ai v0.1.5)
On v0.2.77 (9b567953), SHA-256 01e813b7febecfe79ebc17b4ef830aff6187c4419afaafb9c58ff0b648bf822e, tree eab3404c. Its first form was on 0019 (0219be71); the code is the same, and two tests of the policy, which still said "not on Admin", now name the six pages. Four tools that only read: what waits, one question of it, a search in the titles of our issues, and one issue. `connect-src` stays as it is; `frame-src` of six pages gets the two frames of Ask Send. The words and the conditions of security: ../admin/README.md. **Not to be joined before v0.1.5 is live:** without it the list under the answer is missing. **Checked:** ask 27, ask_model 13, ask_panel 20, policy 81, admin 10, issues 12, the gate.
