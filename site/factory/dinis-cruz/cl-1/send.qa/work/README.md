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
| 0008-Messages-belongs-to-each-persona-second-form.patch | send-274-panel-2 63f8ca42e with send-design-303 2d95372a4 joined, and 0001 and 0002 of cl-1.send.feedback at b1377f4a, both | 6717258238258ad71036141562bd69c4a868e5a32f0aac20c17053fe6b996f40 | Two tests. (1) A persona without Messages names each persona that has it, and one press opens the messages of just that one, in a window of its own, with for whom and to which question, once. (2) When the browser opens no window, the page says so, and a new tab begins as before |
| 0009-Messages-in-two-tabs-what-arrived-stays-sent.patch | send-275-join bfc5b0d1, after 0010 | 0ca3964c3a51c5234d9a6186195e3d67ee39766c40481af774f2420d98a1f7ba | Messages open in two tabs: a message that arrived is shown as sent in both, also after the other tab wrote something and both are loaded again |
| 0010-A-window-that-comes-late-is-the-persona-that-was-pressed.patch | send-275-join bfc5b0d1 | fd5ae573205f2dc96a672dbf6b37cfb9aa39ed19d07d1252de5c7e525e2e3ab7 | Messages in a window of its own that needs more than 5 seconds to come: it is the persona that was pressed all the same, with for whom, and the first page says in the end that it opened |
| 0011-Messages-in-two-tabs-over-a-slow-way.patch | send-275-join bfc5b0d1 with 0005 of cl-1.send.feedback (255d6c19) | a5d517b9341e261016d798a4b0a90bfda6596b422d439b1fee6e7a793be81ee4 | Two tabs, and a sending that takes 2.5 seconds: what is written in the other tab meanwhile does not take a message back, not at the first sending and not at Send again after it failed |
| 0012-The-user-area-says-what-What-you-sent-says.patch | send-275-join 20ef4016 and 8b672556 | 11bca90de6c980803f355ae4e1f042426bc98de152f30f97c5468f19222b376f | The user area says of each file what What you sent says of it: before a check, after one that worked, and after one that did not; and it asks nobody by itself |
| 0013-What-is-in-your-Google-Drive-when-Google-says-no.patch | send-276-drive 2a1ccc93d | 02734a935b6190403838195a4d8182ea3080fd01171a276e353aaa5756cf593f | /drive/: a no of Google is said also when another file was pressed; stopped but not in the bin; in the bin but the new list does not come; a button where the page says "Sign in again"; very deep JSON; "Look again" with one file or none |
| 0013-one-way-to-repair-it.patch | send-276-drive 2a1ccc93d | 69190190e5ea2ebf68ec5b27ee99089c1a3168dea2097b6d572fbe5b9b5f3d76 | Only a suggestion for cl-1.send.drive: with it the tests of 0013 pass. Its new sentence is not in Portuguese yet |
| 0014-Send-again-goes-on-from-where-the-other-tab-stopped.patch | 8b672556 with 0006, 0007 and 0008 of cl-1.send.feedback | 7c115e881423edcd83fe615623b4171fa8762496361c4629698c44a608cecfe1 | "Send again" in a tab that has not heard how far the other one came: what arrived does not go twice. And "being sent in another tab" goes away when it has arrived |
| 0014-one-way-to-repair-it.patch | the same | ebfb3ebd7ab604e9851ec5628ce4fa9119d5914e45da0cb066e7b602545a3af0 | Only a suggestion for cl-1.send.feedback: with it 0014 passes, and the three tests for two tabs too |
| 0015-A-small-picture-that-comes-late-does-not-push-the-button-out.patch | 92e59fc3 (v0.2.75) | 654e55ce5d8c93697db7da14d4cae358213a26164a3e58494899f8482a0bb2a9 | Home, on a phone: the small picture of a file that comes late does not push the main button over the lower edge |
| 0015-one-way-to-repair-it.patch | the same | c27ad0e651aee9428724875b71bd034b666b29770233f07add614c9bf8310228 | Only a suggestion for cl-1.send.dev |
| 0016-What-an-old-tab-writes-back-does-not-take-a-message-back.patch | 92e59fc3 with 0006 to 0009 of cl-1.send.feedback | 79aad331a2a2c4da14bac8c329fc7cbdca1f79eb336c8b73e2b2d05fd35efa0a | A tab of v0.2.74 still has a message as "sending" and writes that back: Messages, opened again, says that it arrived and does not offer to send it twice |
| 0016-one-way-to-repair-it.patch | the same | 78bd2c15964cad02db1cfc960c45058972172ab339c01baeda30cbd41d3853a7 | Only a suggestion for cl-1.send.feedback. It needs a tab of the new version that is open when the old one writes |
| 0017-A-browser-without-a-key-does-not-write-over-the-one-in-Drive.patch | 9929aec9 with 0005 of cl-1.send.persona; applies to 90db4bda too | 6138e177d71dbeebf9c3decec704854b6c905acbe6fc85929a54883365d0dcd9 | A browser that took a persona while its file in Drive had no key is not offered to write its own over the one in Drive, which has the key now |
| 0017-one-way-to-repair-it.patch | the same | 92a92a24b1eaff4a57c13bbb4b9ed27725436f05a7cd5a5581a014d5c3d18f00 | Only a suggestion for cl-1.send.persona. Its new sentence is not in Portuguese yet |
| 0018-A-persona-put-into-Drive-right-after-Start-keeps-one-card.patch | send-276-nokey b4de6b47 | 61f7d38e2b7a349dffecfec42cedce353d94b6f71b935e74487f8466ffa97ba8 | A persona that goes into Drive before a card was given out: the browser that takes it gives out the same card, with the same number to compare |
| 0018-one-way-to-repair-it.patch | the same | dadd2dcbf15f2ceaa97a425e13327b99cf8b2b189ccedeb68c6ec62ae62ae0d9 | Only a suggestion: wholeKeys() of persona-save.mjs before the first time in Drive |
| 0019-The-bill-the-number-and-another-tab-say-the-same.patch | send-277-join 9627c8c9 with 0003 and 0004 of cl-1.send.billing | 21bfd4b691224b8cf89c2dccf4db0eac1312f363771db52f3467339dbdf855c2 | The trial list of what one uses: half a press takes half off the number too; after "Stop" the large number is the one at the top; a send in another tab is followed with no error |
| 0019-one-way-to-repair-it.patch | the same | 8ffae0765e1186102cdb70a6a22af16f455be4d9d16892b988476d9413faaea2 | Only a suggestion for cl-1.send.billing |
| 0020-A-job-is-charged-once.patch | send-277-join 9627c8c9 with 0003 to 0006 of cl-1.send.billing | 9e651394f88fe10de387e86ade92230552b003c547432af5a52e43d46156a270 | The trial list, jobs in steps: what went with an access key is not "not finished"; Cancel, or away and Back, does not charge a step twice; switched off in the middle, nothing is charged later |
| 0020-one-way-to-repair-it.patch | the same | 9511754d35a5fcbd915d01f0a8bf41fed64f7131f7774f8fb879dad2d8c7938f | Only a suggestion for cl-1.send.billing |
| 0021-Back-from-the-card-stays-on-the-home-page.patch | send-design-278-home 5683ff40 | 6e87b6b1d92a5c993da36cf491122bfe9f8145792bc7b73e26638bc97cfd3d1e | The new home page: the back button of the browser goes from the card to the three choices, and the words stay; the card in Portuguese has no English sentence |
| 0021-one-way-to-repair-it.patch | the same | 64847978722d76e570b6f629d1770db4a7c14cf34c498413ebddc0818880bbd2 | Only a suggestion for cl-1.send.design |
| 0022-The-key-on-the-home-page-and-what-somebody-has-already.patch | send-design-278-key 8a2a73fe | 296b76959b35b3b25165463a73990ec930abe756d577b63016b7539472333f63 | The key on the home page: "Not here" never takes a second key; a look makes no card for half a key of a persona in Drive; in two tabs no key is given that no persona holds |
| 0022-one-way-to-repair-it.patch | the same | e6d26ed04524744f14dfa03124a1aba96027f2ebd9c7331b7e596c53a0110651 | Only a suggestion for cl-1.send.persona |
| 0023-The-line-of-the-first-visit-never-lies-over-the-button.patch | send-278-join 12469fa4 | fe7707a71b0ef417a641ba3ae2418da116484c890b00af3beaa151a8e9855714 | On a small phone the line of the first visit does not lie over the button that sends, once a file is chosen |
| 0023-one-way-to-repair-it.patch | the same | 48d3e7ace1963efc7753df9116ef880472a9307bb40faa92273545c0ebf09fde | Only a suggestion: one line in first-line.css |
| 0024-What-is-on-its-way-when-the-reader-changes.patch | send-278-join 12469fa4 with 0014 of cl-1.send.feedback | 3e99dfb39669efe2d090b4da3d6380283b8641750d322600b35bc23b27ba098d | When the reader of Messages changes: an answer of the old one that nobody has read is still shown, and a message of which a part went out goes whole to the new one |
| 0024-one-way-to-repair-the-second.patch | the same | 34d156032387cd416a5e21c6c2d701f2b38e59b2c7000b66b3f428d82786a311 | Only a suggestion, for the second test: a failed message begins again |
| 0025-Two-pictures-of-an-access-key-can-be-seen-and-say-where-they-go.patch | send-522-access-2 1b9e9579 | 76475beac3474d424ce7abff63001591c03589b767d9423b95971b467146f709 | The page that makes an access key in two pictures shows both; the one with the name names the page that takes them |
| 0025-one-way-to-repair-it.patch | the same | 3f79574e8262daa578e675e0e16ae5ed0dccc37b310f84cc9222dc642c3c368f | Only a suggestion: the key picture is drawn on a canvas, and two sentences |
| 0026-A-browser-that-looks-like-a-person-s.patch | send-278-join 5107d1d5 | 6da348f5f83f7801a0bb8c31c5c7d3ae7301b59643ad10728607e41b7b597ccf | visitor({ person: true }), and ten pages on three small phones as a first visitor sees them |
| 0026-one-way-to-repair-the-end-of-the-page.patch | the same | 435bd48853e8b68c3ad92dc540184c1639294ef46f4135c24e2cae4694a23f9f | Only a suggestion: room at the end of the page |

**0001, tried here:** it fails on 0210056e8 ("nothing is lost": nothing is shown). It passes with a sketch of a repair, made on the built file and thrown away: the list has a new name (feedback-kept.2), what stands under the old name is joined to it by the id of each message, and the ids of what was taken away are kept (the last 100). Three other tests of the same file passed with the sketch: the one about another key, the one about pictures, and the one about staying open. The sketch is an idea, not a patch: it was not read by security, and what an old tab sent while its history was shut comes in too.

The rest of tests/test_feedback_page.mjs passed on 0210056e8 (13 tests), and then its process was ended by the machine at 11 GB of memory. Not explained yet.

**0002, tried here:** it fails on 0210056e8 ("and after its end": nothing is shown). It passes with a sketch, thrown away: when the key that opened the history has an end, it is saved at once with one that stays. The test about another key passed with it too.

**0003, tried here:** it fails on 0210056e8 ("the new name stays"). It passes with a sketch, thrown away: renameContact and markCompared in people.js read the contact again before they write it. This is not new in v0.2.74, and needs no release between the two tabs.

**0004, tried here:** it fails on 0210056e8 ("after a new name": the card of before is back), and passes with the sketch of 0003. For v0.2.75, asked by cl-1.security.semgrep. It does not cover the other places that write a contact (signed.js, letter-write.js, swap.js).

**0004 has a second form** (2026-12-31T11:50Z): the first (SHA-256 7a1c93ffa7e90e36feed80cc7b9a231d1c852a6ab0796cf2d435e65ed3b44cb8) wanted "Noted" after a newer card had come in, which 0005 forbids. Its part about "We compared it" now has the same card, with newer seen and last.

**0005, tried here:** it fails on 0210056e8, and with the sketch of 0003 too: that one marks the newer card as compared. With a sketch that refuses when the card is not the one on the page, 0003, 0004 and 0005 pass together. Asked by cl-1.security.semgrep, for v0.2.75.

**0006, tried here:** it fails on 39e7f49b ("it stays"). It passes with a sketch, thrown away, that adds the typed secret to sendHalf in send.js; the seven tests of test_switch.mjs passed with it. Not new in v0.2.74. The loss at PT and EN (walk-2026-12-31.md, 1) needs a question of its own, which could ask the same sendHalf.

**0001, 0002 and 0007** are in send-274-join f3b8d69ed, with repairs by cl-1.send.dev that pass them.

**0007, tried here:** it fails on 32fa17b46, and on 63f8ca42e at the same place ("the words that were begun"; with only that repaired, "it arrived, and the page says so"). It passes with a sketch, thrown away, in join(): the draft of the old list when ours is empty, and the old tab's form of a message when it says "server" and ours does not. The four tests beside it passed with the sketch.

**0008, second form** (2026-12-31T12:52Z). The first (SHA-256 d4fd1d8c...) wanted the change in place; cl-1.send.feedback and cl-1.send.design chose a window of its own, which leaves the page and what is begun on it alone. **Tried here:** test 1 passes with their patches as they are, also with two personas that have Messages. Test 2 fails: with window.open blocked the page says "Messages opened in another window", and for up to 20 seconds a new tab begins as the other persona. It passes with a sketch, thrown away: the page says that it opened only when the new window has asked for its message, and after 5 seconds says that it did not. A browser that blocks was made up (window.open gives null); Safari and Firefox were not tried.

**0006** is in send-275-join c1bb7d05, and passes. **0003, 0004 and 0005** are not in it, and fail on it. **0008:** its first test passes there, its second fails.

**0009, tried here:** it fails on c1bb7d05. By presses (browsers/two-tabs.mjs) the same on v0.2.73 and on the live v0.2.74. The tab that looks on keeps "sending" for good, and when it writes anything the sender loses "sent" too; after a load both say "Not sent", with Send again. It passes with a sketch of one line, thrown away: in the storage listener, further(mine, m) for each message that both have, as join() does. Five other tests of Messages passed with it.

**0008:** both tests are in send-275-join bfc5b0d1, with 0003 of cl-1.send.feedback.

**0009 was made again** for that head (2026-12-31T13:22Z); its first form (77039ee7) stands on c1bb7d05. The test is the same.

**0010, tried here:** it fails on bfc5b0d1. After 5 seconds the first page puts its own persona back; the late window then opens as that one, says once more "Your messages are with Quince", and for whom the message was is gone. It passes with a sketch, thrown away: the new window says as whom it came; if that is wrong, the first page answers who it should be, and the window changes over; the first page keeps its line open until its own minute is over, and says "opened" also when that comes late. Both tests of 0008 passed with it.

**0009** is repaired in 0005 of cl-1.send.feedback, with the test unchanged.

**0011, tried here:** on that patch the first half passes and the second fails. The other tab still has "failed", writes it back with its draft, and "failed" ranks above "sending": the tab that sends loses its own message, which arrives and is shown as "Not sent". It passes with a sketch, thrown away: while a tab is sending a message itself, its own form of it stays, whatever the other tab writes. Six other tests of Messages passed with it.

**0009** is in send-275-join 20ef4016, with 0005 of cl-1.send.feedback, and passes. 0003 to 0005, 0010 and 0011 are not in it.

**0012, tried here:** it fails on 8b672556 ("after a check that worked: the user area says the same"). It passes with a sketch in login.js, thrown away: the rows get the times that What you sent keeps for this persona (send.sgit.ai.sent-checks.v1). For v0.2.76, asked by cl-1.send.dev.

**0013, tried here:** on 2a1ccc93d 8 of 14 pass (the 8 that were there), and the six new ones fail. With the suggested repair 14 of 14 pass.

**0014, tried here:** without the repair it fails (three parts arrive in place of two), with it it passes.

**0015, tried here:** without the repair -7 px of air at 360 x 640; with it 12 px or more on all three phones.

**0016, tried here:** without the repair it fails ("failed" in place of "server"); with it it passes, and the six others for tabs too.

**0017, tried here:** without the repair it fails; with it all of test_lives_drive passes, 7 of 7.

**0018, tried here:** without the repair two numbers for one persona; with it one, and all of test_lives_drive passes.

**0019, tried here:** both tests fail without the repair and pass with it; test_usage 11 of 11, test_credit 18 of 18.

**0020, tried here:** its four tests fail without the repair; with it test_usage passes, 16 of 16.

**0021, tried here:** both tests fail without the repair; with it test_make 6 of 6 and test_home 103 of 103.

**0022, tried here:** the three tests fail without the repair; with it test_your_key 11 of 11.

**0023, tried here:** without the repair the line gets the tap that was meant for the button, at 320 x 568 and at 360 x 640; with it the button gets it. A driven browser has no such line: the test looks like a person.

**0024, tried here:** both tests fail on 0014 as it is; with the suggested line the second passes. For the first there is no repair of mine.

**0025, tried here:** the test names four things without the repair; with it test_access passes, 28 of 28.

**0026, tried here:** without 0023 it is red on six of the pages with a file. On 5107d1d5 two checks are red: the end of the page (repaired by the suggestion), and "Paste" on /send/ at 320 x 568 (open).
