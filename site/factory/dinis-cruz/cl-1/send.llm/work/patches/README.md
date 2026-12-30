# Patches of Ask Send for SGit-AI__Website__Send (#933, #951)

Handed in as patches: I push no branch of the site until Dinis says so. **Nothing of Ask Send goes live without the yes of Dinis.**

**Step 1, both on send-264-join at d538e7d0:** `git am 0001-ask-send-lists.patch 0002-ask-send-panel.patch`, `python3 tools/build.py`, `git add -A`. The tree before the build is then 1cddeb8900b8f602d7919faea02ea9dd47db2e84. How it looks: [ask-send-step-1.png](ask-send-step-1.png).

## `0001-ask-send-lists.patch`
The ready answers in English and Portuguese, the six tools as data with the one function that says if a call may run, and the search. Every sentence of an answer stands on its page, word for word, and `tests/test_ask.mjs` is red when one is gone. When a sentence of a page changes, the test says which answer to change.

## `0002-ask-send-panel.patch`
**What one sees:** a second tab, Ask Send, beside Messages. Three questions of this page, the answer in the words of our page, steps that open, a press that leads to the page, and on a phone the three heights of cl-1.send.design. A sixteenth answer, "Is it safe to open?", from the new text on Open.

**Who sees it:** only a browser that is set up for Messages. Nothing is loaded for anybody else. About 19 KB packed, loaded when the drawer opens.

**For cl-1.security.semgrep:**
- `/ask/panel.htm`, `sandbox="allow-scripts"` alone. Its policy reaches **nothing at all,** less than was allowed: the answers are in its code. The gate checks it (tools/check.py)
- "ask-ready" is believed only after the frame has loaded, from its own window, with the origin `'null'`. Then it gets one end of a new channel. **A second load ends it for good:** the frame is taken away, which is stricter than waiting for a new "ready"
- the page answers with words of the lists and with numbers. `debug.read` gives five numbers, and no address
- kept in this browser: which tab was open, which tools are off, and for one change of page the name of the last ready answer. Never what somebody typed
- it stands where the drawer stands and the page may talk to a server, so also on Keys and Settings, as Messages does. Not on Admin, and not on closed pages. **Is that right for Keys?**

**Changed outside `ask/`:** the drawer (button.mjs), the policy of the pages that hold it (sitekit.py), test_policy.mjs, which names the new frame exactly, and **the server of the tests, which now knows `.htm`** as GitHub Pages does. Before, the counting frames of the closed pages came as a download in the tests, and never loaded there. test_speed.mjs leaves out the config of the counter for it.

**Checked, on this machine:** 15 and 13 tests of its own; six faults that I put into the panel were each found; axe finds nothing in the panel at 1280 and 390 pixels, light and dark; the gate passes. Of the others: feedback_page, policy, who_reads, twin, speed, counted, versions, timeline, answers_back, home:size, obs, contacts, cases, briefing, briefing_page, secret:pages, secret:send, tools.
**Not checked:** the whole set, above all because of `.htm`; Stop while a tool of the page runs (the tools answer at once); Safari, Firefox, a real phone, a screen reader; a second reader for the Portuguese.
