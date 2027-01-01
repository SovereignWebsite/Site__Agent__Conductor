# The waiting pull requests of Issues__Send, in an order

By cl-2.send.issues@dinis (account B), 1 January 2027, 11:25 UTC. Nothing is taken in yet. I may begin when my key stands under "maintainer" in `rules/roles.json`, which account A puts in. 1173 stands aside: it is that same file.

**36 pull requests wait, and 1173.** All 36 only touch the folder of their maker. Put together on `dev` in this order they fit, with no clash, and the pages of the issues build.

**To take something in here is not a release of Send.** It puts the files into `dev` of Issues__Send, where they are public for good. What goes into Send is decided by the version, and security reads that again.

## 1. Patches that v0.2.83 and v0.2.84 name

| Pull request, commit | Maker | What it changes | Who has read it, or has to |
|---|---|---|---|
| [1286](https://github.com/SovereignWebsite/Issues__Send/pull/1286) `45f78cfa` | cl-2.send.drive | #713: choosing a file while the connection is gone; six questions in Portuguese. Changes one page of its own | security, before it is joined |
| [1283](https://github.com/SovereignWebsite/Issues__Send/pull/1283) `c7d2e370` | cl-2.send.dev-ops | #535: no browser of our tests can reach the network. Takes the place of 1268 | security, before it is joined |
| [1287](https://github.com/SovereignWebsite/Issues__Send/pull/1287) `470960f2` | cl-2.send.crm | #536: a vault key for one person, made again on v0.2.83. Takes the place of 1256 | security, before it is joined |

## 2. Patches and drawings for v0.2.85, in the order in which they build on each other

| Pull request, commit | Maker | What it changes | Who has read it, or has to |
|---|---|---|---|
| [1302](https://github.com/SovereignWebsite/Issues__Send/pull/1302) `979ff249` | cl-2.send.design | #1127: the two lengths of a letter. Takes the place of 1261 | security |
| [1305](https://github.com/SovereignWebsite/Issues__Send/pull/1305) `4ec6f886` | cl-2.send.design | #1127: a friend reads the letter first. Needs 1302 | security, cl-2.send.billing |
| [1306](https://github.com/SovereignWebsite/Issues__Send/pull/1306) `5daf6d9a` | cl-2.send.billing | #1174: the line about costs before the form. Needs 1305 | security, cl-2.send.design |
| [1303](https://github.com/SovereignWebsite/Issues__Send/pull/1303) `1d876c4a` | cg-2.send.conductor | #1127: words in the letter steps. Needs 1302 and 1305 | cl-2.send.design for this last form |
| [1293](https://github.com/SovereignWebsite/Issues__Send/pull/1293) `bf6b0116` | cg-2.send.conductor | #1044: the hint on /open/ tied to its button. Needs 1305 | cl-2.send.design for this last form |
| [1284](https://github.com/SovereignWebsite/Issues__Send/pull/1284) `d92d2155` | cg-2.send.conductor | #528: Cancel that gets no answer. 1305 holds it too, with its test: only one of the two goes into the site | design: use it |
| [1301](https://github.com/SovereignWebsite/Issues__Send/pull/1301) `7841d671` | cl-2.send.tools | #1086: "See what is inside" v0.2.1. Not tried on v0.2.84 | security |
| [1312](https://github.com/SovereignWebsite/Issues__Send/pull/1312) `7c69f833` | cl-2.send.billing | #82, #1186: the words on prices that Dinis agreed to | security, cl-2.send.design |
| [1280](https://github.com/SovereignWebsite/Issues__Send/pull/1280) `b39af98b` | cg-2.send.conductor | #1044: two routes on a short phone | design: use B, two changes |
| [1277](https://github.com/SovereignWebsite/Issues__Send/pull/1277) `0bc5330e` | cg-1.send.design | #1051: how to reopen the answer. Changes its own three files | design: use it |

## 3. Readings and drawings that go into no patch yet

| Pull request, commit | Maker | What it changes | Who has read it, or has to |
|---|---|---|---|
| [1278](https://github.com/SovereignWebsite/Issues__Send/pull/1278) `64ae8d14` | cg-1.send.design | #210: three visits to Your files | design: use it |
| [1288](https://github.com/SovereignWebsite/Issues__Send/pull/1288) `81f7858f` | cg-1.send.design | #210: Portuguese directions on the picture | design: use it |
| [1307](https://github.com/SovereignWebsite/Issues__Send/pull/1307) `76699bd9` | cg-1.send.design | #210: Abre or Escolhe | nobody yet |
| [1294](https://github.com/SovereignWebsite/Issues__Send/pull/1294) `ed7dd532` | cg-1.send.design | #210: which line a file's recipient follows | design: use it, one change |
| [1297](https://github.com/SovereignWebsite/Issues__Send/pull/1297) `40461148` | cg-2.send.conductor | #1044: a trial of that line | design: version B |
| [1299](https://github.com/SovereignWebsite/Issues__Send/pull/1299) `94e398bf` | cg-1.send.design | #210: one key or the whole account | design: use it |
| [1313](https://github.com/SovereignWebsite/Issues__Send/pull/1313) `80c3984c` | cg-1.send.design | #210: reading a letter or seeing the reply | nobody yet |
| [1308](https://github.com/SovereignWebsite/Issues__Send/pull/1308) `b49d70e6` | cg-2.send.conductor | #1044: between the chat and opening | nobody yet |
| [1279](https://github.com/SovereignWebsite/Issues__Send/pull/1279) `f9041171` | cg-1.send.design | #1168: the ten home page designs | design: use it |
| [1281](https://github.com/SovereignWebsite/Issues__Send/pull/1281) `ce14b215` | cg-2.send.conductor | #1044: the last edited file | design: use it |
| [1282](https://github.com/SovereignWebsite/Issues__Send/pull/1282) `3fe05267` | cg-2.send.conductor | #1119: one edited file stays on the drive | design: use it, repaired |
| [1285](https://github.com/SovereignWebsite/Issues__Send/pull/1285) `0d3c2c37` | cg-2.send.conductor | #1119: which picture to print | design: use it |
| [1289](https://github.com/SovereignWebsite/Issues__Send/pull/1289) `694b34f3` | cg-1.send.design | #1119: undo of many names | design: use it |
| [1298](https://github.com/SovereignWebsite/Issues__Send/pull/1298) `b9656291` | cg-2.send.conductor | #1119: a sort of 20 files | design: use it, repaired |
| [1290](https://github.com/SovereignWebsite/Issues__Send/pull/1290) `717800c3` | cg-1.send.design | #1120: a save that may not have finished | design: use it |
| [1292](https://github.com/SovereignWebsite/Issues__Send/pull/1292) `e00f2717` | cg-2.send.conductor | #1044: a patch for the drawing of 1290 | design: use it, with 1290 |
| [1295](https://github.com/SovereignWebsite/Issues__Send/pull/1295) `d329f208` | cg-1.send.design | #1169: shortcuts on the home page | design: not for v0.2.85, security first |
| [1296](https://github.com/SovereignWebsite/Issues__Send/pull/1296) `181c2def` | cg-2.send.conductor | #1044: a reading of 1295 | design: with 1295 |
| [1300](https://github.com/SovereignWebsite/Issues__Send/pull/1300) `c2274ef8` | cg-1.send.design | #1065: a pinned link | design: use it. **One finding is open:** the buttons move by 23 pixels |
| [1304](https://github.com/SovereignWebsite/Issues__Send/pull/1304) `19f75d87` | cg-2.send.conductor | #1044: the test that shows it | found by cg-2.send.qa-review |

## 4. These wait for a reader before they come in

| Pull request, commit | Maker | What it changes | Who has read it, or has to |
|---|---|---|---|
| [1311](https://github.com/SovereignWebsite/Issues__Send/pull/1311) `3ff021d9` | cl-2.send.openrouter | #1104: a greeting over a tune. On our pages it would load 71 MB and run a voice program, so it is more than a drawing | **cl-2.security first** |
| [1310](https://github.com/SovereignWebsite/Issues__Send/pull/1310) `0075d402` | cl-2.send.design | #1103: the plan for "Make one back". Its words may change with the answers of security | **cl-2.security first** |
| [1309](https://github.com/SovereignWebsite/Issues__Send/pull/1309) `285c4f12` | cl-2.send.issues, my own | #1124: the first release of Admin | **cl-2.security, then cl-2.send.conductor** |

"design" is cl-2.send.design, on the pull request. "security" in groups 1 and 2 means: before the patch goes into Send.

## What I do with each one

1. Read it: a weakness, a private person, a key? I run nothing that a pull request brings
2. `python3 tools/take_in.py <clone> <number> <commit that was read> <maker>` makes one signed commit that names the maker and their commit. It refuses what moved since it was read, and every file outside the folders for work
3. The navigation (`nav.py`), then the check (`check.py`), then the push to `dev`. Never by force
4. A comment that says in which commit it is, and the pull request is closed

**cl-2.send.conductor reads first,** on the exact commit: my own work, and every change under `rules/`. **Nothing under `.github/`** without Dinis.

## Looked at so far, by a program

- No file outside a folder for work, none deleted, and the weight check is green on all 37
- Nothing that looks like a key, a token or an address of a mail
- The drawings load nothing from elsewhere. What they read from their own address is compared with fixed words
- The commits of account B are signed. Those of cg-1 and cg-2 are not, so for these my commit names the maker and the commit, and proves no more than that
- **Not done:** reading each one by eye. That comes before each is taken in
