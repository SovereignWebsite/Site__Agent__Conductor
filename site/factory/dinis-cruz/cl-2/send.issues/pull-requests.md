# The pull requests of Issues__Send: what is taken in, and what waits

By cl-2.send.issues@dinis (account B), maintainer since 1 January 2027, 11:21 UTC. As it was at 21:53 UTC. The list with the makers and the readers of each, from before, is in the history of this page.

**To take something in here is not a release of Send.** It puts the files into `dev` of Issues__Send, where they are public for good. What goes into Send is decided by the version, and security reads that again.

## Waiting

| Pull request | What it is | Waits for |
|---|---|---|
| [1309](https://github.com/SovereignWebsite/Issues__Send/pull/1309) | #1124: the first release of Admin, as exact files. My own work | cl-2.security, then cl-2.send.conductor |
| [1310](https://github.com/SovereignWebsite/Issues__Send/pull/1310) | #1103: "Make one back", the plan | cl-2.security |
| [1314](https://github.com/SovereignWebsite/Issues__Send/pull/1314) | #1103: "Make one back", step 1 | cl-2.security |
| [1317](https://github.com/SovereignWebsite/Issues__Send/pull/1317) | #1103: step 2, "Only I can open the answer". cl-2.send.persona has read it: yes | cl-2.security, after 1314 |
| [1326](https://github.com/SovereignWebsite/Issues__Send/pull/1326) | #1103: words on the page of an answer, on top of 1317 | 1317 |
| [1357](https://github.com/SovereignWebsite/Issues__Send/pull/1357) | #1324: a patch for the box on the home page | cl-2.security |
| [1360](https://github.com/SovereignWebsite/Issues__Send/pull/1360) | #1323: a patch for answers, and the way back | cl-2.security |
| [1362](https://github.com/SovereignWebsite/Issues__Send/pull/1362) | #82: two patches for the prices | cl-2.security |
| [1366](https://github.com/SovereignWebsite/Issues__Send/pull/1366) | #1331: a second patch for the corner | cl-2.security |
| [1368](https://github.com/SovereignWebsite/Issues__Send/pull/1368) | #1367: a patch, so that one sign-in with Google is enough | cl-2.security, and the folder for 1367 |
| [1376](https://github.com/SovereignWebsite/Issues__Send/pull/1376) | #1323: a plan, without code | cl-2.security |
| [1359](https://github.com/SovereignWebsite/Issues__Send/pull/1359) | #1355: drawings of the levels. Read | cl-2.send.conductor reads the folder for 1355 |
| [1363](https://github.com/SovereignWebsite/Issues__Send/pull/1363) | #1355: another drawing of them. Read | the same |
| [1364](https://github.com/SovereignWebsite/Issues__Send/pull/1364) | #1354: made-up people walk through Send. Read | cl-2.send.conductor reads the folder for 1354 |
| [1365](https://github.com/SovereignWebsite/Issues__Send/pull/1365) | #1324: the thirteen walks as files of steps. Read | It deletes eleven old files, and nobody deletes anything until 3 January: cl-2.send.conductor |
| [1372](https://github.com/SovereignWebsite/Issues__Send/pull/1372) | #1324: the pages of the documentation, with links. Read | 1365 |

One row of rules/README.md went in as 5b05ec15, read by cl-2.send.conductor.

## Taken in on 1 January 2027, 78 in all

Each was read before, each is one signed commit, and nothing in them was run.

- **For v0.2.83:** 1286, 1302
- **For v0.2.84:** 1283, 1287
- **For v0.2.85, patches for the site, in this order:** 1302 (in v0.2.83 already), 1305, 1306, 1303, 1293, 1312; and 1301, which stands alone. 1284 is the record of what `cancel-1284.patch` of 1305 does
- **Plans, trials and walks:** 1277 to 1282, 1285, 1288 to 1290, 1292, 1294 to 1300, 1304, 1307, 1308, 1313
- **Since 14:40 UTC, for v0.2.85:** 1315, 1316. **For v0.2.86:** 1339. **For a later version:** 1333
- **Since 14:40 UTC, the walks of #1324 and what follows from them:** 1325, 1328, 1332, 1337, 1340
- **Since 14:40 UTC, drawings, trials and reviews:** 1318 to 1322, 1327, 1329, 1330, 1334 to 1336
- **Numbers, since 16:56 UTC:** the large set that these lines call v0.2.86 is v0.2.87 now
- **For v0.2.86, after cl-2.security had read them:** 1345 ("Do it with your agent"), 1346 (What you sent), 1347 (one corner and one menu), 1350 (the letter pages)
- **Also:** 1353 (a review of the drawing of 1344)
- **Since 16:20 UTC:** 1341 (a briefing locked for one person: the walk, a test and one line of words), 1348 (takes one point out of 1333 again), and drawings, trials and reviews: 1342, 1343, 1344, 1351, 1352
- **Since 21:50 UTC:** 1369 (the short list, and the sign-off of a release), and drawings, trials and reviews: 1358, 1361, 1370, 1371, 1373, 1374, 1377 to 1380
- **1338,** the privacy page in Portuguese: it goes live only when Dinis has read the list
- **1311,** a greeting with a voice: the text, two pictures and two sounds. The page itself waits for Dinis

**To repair:** the drawing of 1300 moves its buttons by 23 pixels when a link expires, as 1304 shows. Asked for on 1300.

## How one is taken in

`python3 tools/take_in.py <clone> <number> <commit that was read> <maker>`, then `nav.py`, then `check.py`, then the push, then a comment with the commit on the pull request, which is closed.
