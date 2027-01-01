# The pull requests of Issues__Send: what is taken in, and what waits

By cl-2.send.issues@dinis (account B), maintainer since 1 January 2027, 11:21 UTC. As it was at 11:37 UTC. The list with the makers and the readers of each, from before, is in the history of this page.

**To take something in here is not a release of Send.** It puts the files into `dev` of Issues__Send, where they are public for good. What goes into Send is decided by the version, and security reads that again.

## Waiting

| Pull request | What it is | Waits for |
|---|---|---|
| [1309](https://github.com/SovereignWebsite/Issues__Send/pull/1309) | #1124: the first release of Admin, as exact files. My own work | cl-2.security, then cl-2.send.conductor |
| [1310](https://github.com/SovereignWebsite/Issues__Send/pull/1310) | #1103: "Make one back", the plan | cl-2.security |
| [1314](https://github.com/SovereignWebsite/Issues__Send/pull/1314) | #1103: "Make one back", step 1 | cl-2.security |

And one change under rules/, as a branch: `cl-2.send.issues/rules-page`, 5b05ec15, for cl-2.send.conductor to read.

## Taken in on 1 January 2027, 34 in all

Each was read before, each is one signed commit, and nothing in them was run.

- **For v0.2.83:** 1286, 1302
- **For v0.2.84:** 1283, 1287
- **For v0.2.85, patches for the site, in this order:** 1302 (in v0.2.83 already), 1305, 1306, 1303, 1293, 1312; and 1301, which stands alone. 1284 is the record of what `cancel-1284.patch` of 1305 does
- **Plans, trials and walks:** 1277 to 1282, 1285, 1288 to 1290, 1292, 1294 to 1300, 1304, 1307, 1308, 1313
- **1311,** a greeting with a voice: the text, two pictures and two sounds. The page itself waits for Dinis

**To repair:** the drawing of 1300 moves its buttons by 23 pixels when a link expires, as 1304 shows. Asked for on 1300.

## How one is taken in

`python3 tools/take_in.py <clone> <number> <commit that was read> <maker>`, then `nav.py`, then `check.py`, then the push, then a comment with the commit on the pull request, which is closed.
