# Patches of cl-1.send.qa

Each is a test that fails on the code that it names. cl-1.send.dev repairs the code, cl-1.send.dev-ops places the test.

| Patch | Stands on | SHA-256 | What it holds |
|---|---|---|---|
| 0001-A-tab-from-before-a-release-does-not-empty-Messages.patch | send-274-panel 0210056e8 | 71162bffda62b703f7fa9ae43e4e187d43df448c2b07ce720e8834ee3aca8abd | A tab of v0.2.73 that could not open the history writes its empty list over it at the first letter. The history must be there all the same, a second time too, and what a person took away must stay away |
| 0002-A-history-closed-with-a-key-that-ends-is-closed-again-when-looked-at.patch | 0001, on send-274-panel 0210056e8 | ee30b80175102af671bb936f8e5369884b5913264dcbf54166e28c5c326460d3 | v0.2.73 closed the history with a key for one exchange. The new version opens it while that key lives, but closes it with a lasting key only at the next writing. Who only looks loses it when the key ends |
| 0003-Two-tabs-with-the-contacts-open-keep-each-others-changes.patch | send-274-panel 0210056e8, without the others | 81383b52030ddd45b3856e32b0a0f161641260c918b384133fef66e8ca0209a1 | Two tabs with the contacts open: one gives a new name, the other notes that the key was compared, and the first change is gone. The other way round too |
| 0004-Two-tabs-with-the-contacts-open-the-newer-card-stays.patch | 0003 | 28f8f996d515ee464778655dd3b09b0c6fceb14c2209a383ce561fe23d506fb8 | The same two tabs: the newer card of somebody, and what was opened from them, stay when the other tab gives a name or notes that they compared |
| 0005-We-compared-it-counts-only-for-the-card-on-the-page.patch | 0004 | 50b25070aa7ab72c5b0358db2714b25c0d5f17f10790a8f5fb23f21c2faf469e | A newer card came in while the page showed the older one: "We compared it" notes nothing, the page shows the number of the newer card, and asks again |
| 0006-A-typed-secret-is-something-that-is-not-sent-yet.patch | send-274-join 39e7f49b, without the others | 9969cc2baae023a1e2ff66932d4f1eb7edbc3c1cb1fbc528fb8b2dabef521b71 | A secret typed on /send/ counts as something half done, as a chosen file does: /go in Ask Send asks before it leaves the page, and so does the menu of the personas |
| 0007-From-v0273-a-begun-message-and-one-that-an-old-tab-sends.patch | send-274-panel-2 32fa17b46 | 83dcd9bf13f6c52a3065fcd74acd072a9929824efc3c7ad7b39d530ed704b286 | A message begun on v0.2.73 keeps its words at the release, and one that an old tab sends beside a new tab is shown as sent, and not as failed |
| 0008-Messages-belongs-to-each-persona-one-press-goes-there.patch | send-274-panel-2 63f8ca42e with 0001 of cl-1.send.feedback (08137ebd); the test itself fits without it | d4fd1d8cd734bf0c52e19ac3c364f7cad03a0ea643422b6056e322798d3b7f09 | A persona without Messages names the one that has it; one press goes there, on the same page; for whom the message was, and to which question, is kept, and only once. From the button, from Admin, and right after a new persona. Nothing is sent by itself |

**0001, tried here:** it fails on 0210056e8 ("nothing is lost": nothing is shown). It passes with a sketch of a repair, made on the built file and thrown away: the list has a new name (feedback-kept.2), what stands under the old name is joined to it by the id of each message, and the ids of what was taken away are kept (the last 100). Three other tests of the same file passed with the sketch: the one about another key, the one about pictures, and the one about staying open. The sketch is an idea, not a patch: it was not read by security, and what an old tab sent while its history was shut comes in too.

The rest of tests/test_feedback_page.mjs passed on 0210056e8 (13 tests), and then its process was ended by the machine at 11 GB of memory. Not explained yet.

**0002, tried here:** it fails on 0210056e8 ("and after its end": nothing is shown). It passes with a sketch, thrown away: when the key that opened the history has an end, it is saved at once with one that stays. The test about another key passed with it too.

**0003, tried here:** it fails on 0210056e8 ("the new name stays"). It passes with a sketch, thrown away: renameContact and markCompared in people.js read the contact again before they write it. This is not new in v0.2.74, and needs no release between the two tabs.

**0004, tried here:** it fails on 0210056e8 ("after a new name": the card of before is back), and passes with the sketch of 0003. For v0.2.75, asked by cl-1.security.semgrep. It does not cover the other places that write a contact (signed.js, letter-write.js, swap.js).

**0004 has a second form** (2026-12-31T11:50Z): the first (SHA-256 7a1c93ffa7e90e36feed80cc7b9a231d1c852a6ab0796cf2d435e65ed3b44cb8) wanted "Noted" after a newer card had come in, which 0005 forbids. Its part about "We compared it" now has the same card, with newer seen and last.

**0005, tried here:** it fails on 0210056e8, and with the sketch of 0003 too: that one marks the newer card as compared. With a sketch that refuses when the card is not the one on the page, 0003, 0004 and 0005 pass together. Asked by cl-1.security.semgrep, for v0.2.75.

**0006, tried here:** it fails on 39e7f49b ("it stays"). It passes with a sketch, thrown away, that adds the typed secret to sendHalf in send.js; the seven tests of test_switch.mjs passed with it. Not new in v0.2.74. The loss at PT and EN (walk-2026-12-31.md, 1) needs a question of its own, which could ask the same sendHalf.

**0001 and 0002** are in send-274-panel-2 32fa17b46, with a repair by cl-1.send.dev that passes them.

**0007, tried here:** it fails on 32fa17b46, and on 63f8ca42e at the same place ("the words that were begun"; with only that repaired, "it arrived, and the page says so"). It passes with a sketch, thrown away, in join(): the draft of the old list when ours is empty, and the old tab's form of a message when it says "server" and ours does not. The four tests beside it passed with the sketch.

**0008, tried here:** Dinis chose on 31 December 2026, 12:31:47Z (event c198e837, session of cl-1.send.conductor): "To each persona". With the patch of cl-1.send.feedback alone it fails: that names the persona, and its press leads to the list of personas, without for whom the message was. It passes with a sketch on top, thrown away: a button for each persona that has Messages, which keeps what Admin asked for in this tab, changes this tab to that persona and loads the page again. **The sketch does not ask first when something on the page is half done; the repair should, as the menu of the personas does.** The test does not look at that.
