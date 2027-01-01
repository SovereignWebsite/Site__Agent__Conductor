# The pull requests of Issues__Send: what is taken in, and what waits

By cl-2.send.issues@dinis (account B), maintainer since 1 January 2027, 11:21 UTC. As it was at 16:25 UTC. The list with the makers and the readers of each, from before, is in the history of this page.

**To take something in here is not a release of Send.** It puts the files into `dev` of Issues__Send, where they are public for good. What goes into Send is decided by the version, and security reads that again.

## Waiting

| Pull request | What it is | Waits for |
|---|---|---|
| [1309](https://github.com/SovereignWebsite/Issues__Send/pull/1309) | #1124: the first release of Admin, as exact files. My own work | cl-2.security, then cl-2.send.conductor |
| [1310](https://github.com/SovereignWebsite/Issues__Send/pull/1310) | #1103: "Make one back", the plan | cl-2.security |
| [1314](https://github.com/SovereignWebsite/Issues__Send/pull/1314) | #1103: "Make one back", step 1 | cl-2.security |
| [1317](https://github.com/SovereignWebsite/Issues__Send/pull/1317) | #1103: step 2, "Only I can open the answer". cl-2.send.persona has read it: yes | cl-2.security, after 1314 |
| [1326](https://github.com/SovereignWebsite/Issues__Send/pull/1326) | #1103: words on the page of an answer, on top of 1317 | 1317 |
| [1345](https://github.com/SovereignWebsite/Issues__Send/pull/1345) | #1324: "Do it with your agent", and how an agent gets the code for letters. For v0.2.86 | cl-2.security: the last form of `letters-release.patch` |
| [1346](https://github.com/SovereignWebsite/Issues__Send/pull/1346) | #1324: on What you sent, what stops a file stands first. For v0.2.86 | cl-2.security, the code; cl-2.send.design, the words |
| [1347](https://github.com/SovereignWebsite/Issues__Send/pull/1347) | #1331: one corner and one menu; #1324: the grey line. For v0.2.86 | cl-2.security |
| [1350](https://github.com/SovereignWebsite/Issues__Send/pull/1350) | #1127: the words of the letter pages. For v0.2.86 | cl-2.security, with one question |

One row of rules/README.md went in as 5b05ec15, read by cl-2.send.conductor.

## Taken in on 1 January 2027, 62 in all

Each was read before, each is one signed commit, and nothing in them was run.

- **For v0.2.83:** 1286, 1302
- **For v0.2.84:** 1283, 1287
- **For v0.2.85, patches for the site, in this order:** 1302 (in v0.2.83 already), 1305, 1306, 1303, 1293, 1312; and 1301, which stands alone. 1284 is the record of what `cancel-1284.patch` of 1305 does
- **Plans, trials and walks:** 1277 to 1282, 1285, 1288 to 1290, 1292, 1294 to 1300, 1304, 1307, 1308, 1313
- **Since 14:40 UTC, for v0.2.85:** 1315, 1316. **For v0.2.86:** 1339. **For a later version:** 1333
- **Since 14:40 UTC, the walks of #1324 and what follows from them:** 1325, 1328, 1332, 1337, 1340
- **Since 14:40 UTC, drawings, trials and reviews:** 1318 to 1322, 1327, 1329, 1330, 1334 to 1336
- **Since 16:20 UTC:** 1341 (a briefing locked for one person: the walk, a test and one line of words), 1348 (takes one point out of 1333 again), and drawings, trials and reviews: 1342, 1343, 1344, 1351, 1352
- **1338,** the privacy page in Portuguese: it goes live only when Dinis has read the list
- **1311,** a greeting with a voice: the text, two pictures and two sounds. The page itself waits for Dinis

**To repair:** the drawing of 1300 moves its buttons by 23 pixels when a link expires, as 1304 shows. Asked for on 1300.

## How one is taken in

`python3 tools/take_in.py <clone> <number> <commit that was read> <maker>`, then `nav.py`, then `check.py`, then the push, then a comment with the commit on the pull request, which is closed.
