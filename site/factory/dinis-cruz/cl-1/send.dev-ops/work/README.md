# Patches for SGit-AI__Website__Send (Issues__Send 534)

`0001-movie.patch`, on send-226-join at 7f47309e. `git am`, `python3 tools/build.py`, `git add -A`; the tree is then 74ee2308a011249549ecd5a2a630990f543f12c7. The build gets another id, because the code of the page changes.

A movie that somebody chooses is shown by its first image. The page drew it at "seeked", and now and then there was nothing to draw yet. Now it waits for the frame that the browser presents (half a second at most), and shows the sign when nothing could be drawn. The new test makes a browser that paints late: it fails with the old page and passes with this one. In browsers that had just started, eight at a time: the old way drew nothing 29 times in 4,768, the new way not once in 4,768.

`0002-no-network.patch`, on 7f47309e, apart from the one above. Tests only, no change of `www/`; the tree is then 376e2844a68745962e988ba81ae33b7544e23a7d.

"The round trip ... with no network" in `test_agents` had the network at GitHub, because `unshare` is refused there. Now Python itself refuses the program every socket and every other program, and the test first shows that this holds: four ways get out without the cut, and all four are refused with it. With `unshare` refused as at GitHub, a program that goes out passes the old test and fails the new one.

`0003-The-menu...patch`, on send-228-join 897f7cab. `git am`, `python3 tools/build.py`, `git add -A`; the tree is then d02400f6aa50608673ebfd09d3db5c759cd58acd.

After a finger the menu could open again over the page, and stay: the browser tells of a mouse a moment later, and the style sheet took it for a mouse that rests there. Now only a pointer that can hover opens a group that way. The test brings that moment every time: it fails with the old page and passes with this one. Right after a finger, 36 of 152 tries had the menu open with the old page, and 0 of 152 with this one. It takes back the wait of one-helper/0010, which hid this.

`0004-test_viewers...patch`, on send-229-join 086dd571. Tests only; the tree is then 6fbfe4caca2198230ac69760826537146251a62d.

The test of the gallery was red now and then after Escape. Here it is the test: Escape goes back as the browser does, which takes some 10 ms, and the test looked before. In 1,549 tries it was early 48 times, and each time the focus was on the right card afterwards and stayed. The test waits for the files and then looks at once. With a slow way back the old test fails every time and the new one passes; with the focus not given back, the new one fails.

`0005-Letters...patch`, after 0004. `git am`, `python3 tools/build.py`, `git add -A`; the tree is then 63cb382e75c6466d569b2a49b29755c6ba74c8c0.

On /learn/letters/ "Try this picture again" could go away just before the press: 120 ms after a scroll the page asked again by itself for a picture it had just asked for, and sometimes it came. Seen here once in 97 tries. Now it asks only for somebody who moved to another picture. The test brings the late scroll every time: 3 of 19 tests fail with the old page, none with this one.

`0006-test_device...patch`, on send-233-join 93d51778. Tests only; the tree is then 2825c09183fcd0b4c9bb959bd93fc4e3e1305cb3.

"Something is left", once at GitHub: it was the test. Its helper gave the tab that was just emptied a server and a key again, and took them back a moment later; the page looked in that moment, and was right. With the moment made long the old test fails every time and names these two. Now they are put there once. The patch also brings back the accessibility check of that page, which stood behind a comment since 3bdc620d.

`0007-tests-two-checks...patch`, after 0006. Tests only; the tree is then e35514472dafa46b6a2ed0deaf0538475be5f8ab.

Three checks stood behind a comment in the middle of a long line, and did not run: one in `test_policy` since 24 December, one in `test_file` since 25 December, one in `test_device` (0006). All three run again and pass. `tests/run.mjs` refuses such a line now, before every run, with the file and the line. It knows `await ...(` and `assert` after a comment; it is a guard against accidents, and does not read the code as a whole.

`0008-A-picture...patch`, on send-233-join 3591a191. `git am`, `python3 tools/build.py`, `git add -A`; the tree is then a0ba7adcb5c7c6b580efaf44239de20a6060b647.

A picture that somebody gives the home page goes on to /open/ or /secret/ with a note in the tab. On a slow connection a part of the home page started only then, and took the note away: the person came to an empty page. Now a page does not take the note that it has left itself; it knows it by its time, and keeps nothing else of it. The test holds that part back until the page goes on: with the old page a file and a secret are lost each time, with this one both arrive, and after Back another picture opens. The first form of this patch (b46daf4) had a fault, found by the whole set: "Try it" on /tools/cards/ did not clear its own note any more. dropNote() does it now. cl-1.security.semgrep read it, with the added part, and said yes on 27 December 2026.

`0009-test_swap...patch`, after 0008, on send-233-join 3591a191. Tests only; the tree is then 8f16cb835db6187e7cc5cfd0c8ef7217a1707107.

"From the drop to the swap there is always a sign that moves" was red now and then on a busy machine. The page is right: in a red run it showed the sign in every one of 1,475 frames. The test asked two questions from outside, and the swap came between them. Now the page looks at every frame itself, which is stricter: a gap of 40 ms is found.

`0010-test_examples...patch` and `0011-tests-two-identities...patch`, on send-233-join df3803b6. Tests only; the tree after both is a0f3104439df6901a2432c8f75c3ccf4da81f771.

0010: a loop went on when a page was asked for, and the page then stopped the next one (run 52140223271). Now it waits until the page has come: 0 of 916 tries were stopped.

0011: `test_two_tabs`, new. Two identities of one person in two tabs of one browser swap keys and write to each other, both ways, after the [principles of Send](https://github.com/SovereignWebsite/Issues__Send/blob/dev/PRINCIPLES.md). When a tab follows the other one, six of its seven tests fail.

`0012-test_file...patch`, on send-233-join 01a47817. Tests only; the tree is then a08f4fc1564b4c6cdea4245992f65503cd4e7a34.

"The page does not stand still while it encrypts" had a limit of 700 ms, and a slow machine took 792 (run 52144842622). The page stands still once each time, when the browser hands over the encrypted 50 MB, for about 5 plain copies of 50 MB. That number is steady:

| Machine | Longest standstill | One copy | Copies |
|---|---|---|---|
| usual | 195 to 210 ms | 36 ms | 5.5 to 5.9 |
| 10 programs that copy beside it | 218 ms | 44 ms | 5.0 |
| slowed 3 times | 678 ms | 130 ms | 5.2 |
| slowed 5 times | 1,125 to 1,300 ms | 222 to 262 ms | 4.3 to 5.9 |
| the page stands still 450 ms longer | 651 ms | 34 ms | 19.0 |

So the limit is 10 copies, made on an idle page at that time. The last line fails now, and passed with 700 ms.

`0013-tests-a-wait...patch`, on send-233-join 6a33cee0. Tests only; the tree is then beae6d16a46b436a8eb9f9f420cd84bfc03c67f3.

A wait that fails says now if the page answers at all, which requests have no answer yet, and, for a test that asks for it, in which function the page hangs. For the seldom red one of access:take (run 52145273272), whose cause is not known yet.

`0014-Letters-a-press...patch`, on dev 42e1f157. The page of the letters, with a test.

Behind the red run 52156430196 (the trial of the newer browser): the number stood at 7 when the test had pressed for 8. The page took 120 ms without a scroll for the end of a slide. On a busy machine a slide stands still longer than that on its way; the number then went back, and a press at that moment was lost. The new test makes each slide stand still for 300 ms. With the old page six presses from picture 1 end at picture 2; with the new one at 7. Without the line for a finger and a wheel the test fails too. The three button tests, the finger test and the new one: 8 of 8 rounds green, four at a time; the whole file 20 of 20.

`quick-gate/0003`, on send-trial-playwright f2f30666 (v0.2.34 with the newer browser). `ci.yml` only.

The scan for private keys in the history of a branch took 62 to 69 seconds in the runs of v0.2.33, and 118 to 154 in those of v0.2.34 that I looked at: 46 commits from dev, 92 MB of built pages. It stood in the gate, so the ten machines waited for it. It moves to the job `app`, which ran 22 to 37 seconds while the machines ran about 300. The same 25 steps, word for word; no new machine; a red scan still stops a release, because deploy-pages.yml waits for every job. One thing changes: when a key is found, the tests have started already.

`quick-gate/0004`, on send-234-join ac8878e9 (v0.2.34). `ci.yml` only, for v0.2.35.

A newer push to a branch stops the ten machines of the older one. The gate and the scan for keys always end: security said no to a first form that stopped the whole run, because a key in a commit that a later push drops is public all the same. From midnight to 20:50Z on 27 December there were 172 runs; 42 of them went on after a newer push to the same branch, for about 170 minutes together, each on up to ten machines. Only four commits ran on two branches. The newer commit has the older one in it and runs every test. A run of dev or main, one started by hand and a pull request get a group with their own number, so nothing stops them. That the called file sees dev as its branch was read from three runs of dev: the step "The version is above dev's" was left out there, as its condition says. The documents of GitHub do not say how `concurrency` works in a called file; with a group of its own it does not matter. One thing to know: if an older run waits so long for its gate that its machines start after those of the newer one, it stops the newer. The newer is then "cancelled", never green, and is started again by hand.

`0015-test_speed...patch`, on send-234-join ac8878e9. Tests only, for v0.2.35.

The one red part of the whole set on the closing head of v0.2.34 (125 of 126 here, green at GitHub). The home page has lazy example pictures below the screen. The browser asks for the first two just before or just after the load, and the test counts at the load: 17 files or 19, and the budget is 17. The page of v0.2.33 does the same (11 of 25 visits). The old count was red 4 times of 11 here, and never in the 119 runs at GitHub of 27 December that have it. Now all that is not lazy stands against the same 17, and at most two lazy pictures may come. 32 of 32 good, 24 of them four at a time. Red as they should be: pictures that are not lazy any more, one script more, and more than two lazy pictures.

`two-at-once/0005`, on send-237-join 74987bd7 (v0.2.37); made again on 28 December, for v0.2.38. `tests/parts.json` only, and there only the seconds.

The shares of the ten machines came from three runs with the older browser. Now they come from 12 green runs with Chromium 153, each time divided by the speed of its machine (0.72 to 1.32). Reckoned for ten machines of the same speed, the longest has 251 seconds of tests in place of 277, and the middle is 225. The same 128 parts, each on exactly one machine.

Tried at GitHub on 28 December (08fc7407, run 52266576871): green, but the longest machine tested for 327 seconds, and for 325 and 316 in the two runs with the old shares. The machines there differ in speed (0.82 to 1.25 in these runs), and the slowest decides. With speeds drawn at random the new shares are faster in about 69 of 100 runs, by 16 seconds on average. Worth keeping, as it costs nothing, and no more than that.

`0016-agent.py...patch`, on send-236-dev 8158bfbc. The two programs for agents, and a test.

Behind the red run 52187983485: the Python program said "No drawing and no strip could be read" of a picture that the site reads. It is not the browser: the same kind of picture failed once in 120 with Chromium 141 and once in 120 with 153. The program sorts 240 guesses of drawing and mark size, and tried only 30. In the failed picture the right one stood at 32, and not one byte was damaged.

| Pictures, all seven drawings | Before | After |
|---|---|---|
| Up to 800 pixels, JPEG (126) | 87 | 125 |
| 1,000 pixels and more (63) | 63 | 63 |
| New ones, made after the repair, up to 800 pixels (216) | not measured | 216 |

The site itself read all of them. The one that is left has too much damage for the program. The slowest took 9 seconds, the limit of the program; a damaged picture can now take that long too, where it took about 5. The prompt that people copy has 35,993 characters, and the test allows fewer than 36,000. The new test fails with the old program.

`0017-agent.py-shorter...patch`, on 0016. `agent.py` and `tools/drawings.mjs`, which writes the plans into it.

The prompt that people copy goes from 35,993 to 34,333 characters. The plans of the drawings are written as in an SVG path, the same numbers without brackets, and the program is indented by two spaces. Its help text stays whole. The code gives the same syntax tree after the new indentation, but for the lines that read the plans. It reads the same 188 of 189 pictures. agents, pictures, letters_program and home: 9 of 9 parts green.

`0018-test_feedback_page...patch`, on send-237-join 74987bd7. One word of one test: the page says identity since v0.2.37, and the test waited for account. Red each time without it, green 3 of 3 with it.

`0019-The-bar...patch`, on send-237-join 1dc97128. `site.css`, `nav.js`, `login.js` and `test_lang.mjs`.

Behind the red run 52256109634: "Identidade" fell onto a second line of the bar at the top. GitHub draws with DejaVu Sans, which is wide, and this machine with Inter, which is narrow, so the whole set here had not shown it. `fonts/github.conf` gives the letters of GitHub here: `FONTCONFIG_FILE=<path>/github.conf node tests/run.mjs ...`

With the name of an identity in it the old bar broke with ordinary letters too (Liberation Sans, as wide as Arial): "User area: Golden Puffin" from 1,300 px up, "Identidade: Golden Puffin" from 1,160. Now it is one line at 16 widths from 320 to 1,920, in both languages, with both fonts, with no name and with four names of 2 to 40 characters. lang, sealed_page, two_tabs, login, home and badges are green with the letters of GitHub, 12 of 12 parts. The new test fails with the old style.

`0020-The-designs...patch`, on send-238-join 7060eaee. `popup.js` and `test_designs.mjs`, for v0.2.39.

Behind the red deploy run 52283805617 (test_designs, by keyboard alone). When the pop-up of the designs opens over the menu Theme, Chromium goes on saying for a moment that the mouse is over the menu. An Escape in that moment makes nav.js shut the menu, so its entry cannot be seen and the focus goes to "Theme"; later it goes to "All designs". With real keys: within 20 ms nearly always the first, after 30 ms the second, and with the processor slowed six times the first at 30 ms too. Now the focus goes to the button of the menu always. The old page fails in the late case with the very words of GitHub.

`0021-agent.py-and-agent.mjs-the-right...patch` and `0022-The-reader...patch`, one after the other, on f9ac2d98 (the tree of dev 3d557759), for v0.2.41.
sha256 of the files: 0021 77458f01867422d7f15a76b7241d279b619cdcf64c3f9a2ee5687f9a84c38c26, 0022 f5242b457260295e13f2bf3c9be9f85997bb5f8227f61ea87006fa8bd8db3373. The three points of cl-1.security.semgrep (15:18Z) are in 0021.

Behind the stopped deploy 52314914571: agent.py did not read a balloon. 840 random messages of 1,500 letters, 40 in each colour of the seven drawings, 800 pixels, JPEG 0.5:

| Reader | Read before | Read after | Slowest before | Slowest after |
|---|---|---|---|---|
| agent.py | 838 | 840 | 7.6 s of its 9 | about 3 s |
| agent.mjs, the same as PNG | 840 | 840 | 4.3 s | 1.7 s |
| The page (300 of them; before: 100) | all | all | 0.86 s of its 4 | 0.15 s, the first one 0.39 |

No picture was damaged. Both programs and the page guess the drawing and the size of its marks, and judged a guess by the first marks, which say little in the balloon. Now they judge by marks from all over the drawing. In one colour of the alpine, 2 of 40, agent.py took marks of the message for corners; now the widest frame comes first. Two hard pictures are in tests/small-pictures/, and the tests count guesses and not seconds. 23 of 23 parts that read drawings are green with the letters of GitHub, and both new tests are red with the old readers. work/0016 of this morning had made the fault of the balloon rarer and not ended it.

`0023-agent.py-agent.mjs-and-letter.py...patch`, on send-241-join f0524484, for v0.2.42. sha256 e6ace8e64e86918f8877f1531eb21d10bb68dd09ce7702d7d51b08d185a8d9dd

A secret for one person can have a signature inside. The programs for agents showed its record and an empty line before the message; now they show the message alone, and one line that says that nobody checked the signature. letter.py said "Not signed" of such a secret. agent.mjs said "damaged or incomplete" of a letter, and says now that it is a letter. The test has the picture p21 of cl-1.send.skill, and is red with the old programs. agents, letters, letters_program, letter and home:home are green with the letters of GitHub, 5 of 5 parts. A secret signed twice is refused, as cl-1.security.semgrep asked. The copied prompt has 35,058 characters. The three programs go together: a letter.py from before does not work with this agent.py for a secret that is no letter.

`0024-A-stricter-limit-for-the-50-MB-test-120-ms-and-4.5-c.patch`, on send-241-join f0524484, for the next open version. sha256 7fa5c38c8cf1cdeb1d06d9415c9a7d0fc5e4160f33bde0869aab52d8c2589591

Tests only: a stricter limit for the 50 MB test. The page may stand still for 120 ms and 4.5 plain copies of 50 MB; it was 700 ms, or 10 copies if that is more, so the new limit is lower on every machine. In 66 good runs at GitHub with Chromium 153 (27 and 28 December) the longest moment was 116 to 376 ms, with one copy at 22 to 111 ms; the nearest one was at 0.77 of the new limit. Of 78 good measurements, taken twice as long by calculation, 76 are over it: on the slowest machines a page twice as slow can still pass. Tried here: 10 good runs side by side are green; 6 of 6 runs that stand still about 170 ms longer are red (351 to 362 ms); 6 of 6 good runs beside four programs that copy memory are green, the nearest at 0.94 of the limit in an earlier trial. The part file is green, 6 of 6. An older Chromium (141) needs 6.5 to 11.7 copies and can be red with this limit.

`0025-Two-tests-wait-for-the-moment-that-they-look-at-open.patch`, on send-242-join 0f9ee0e0d, for v0.2.43. sha256 8b28826dc1d750791ae48bd421abd7da10a2b458ed5ba97946e36a35d188f8f3

Tests only. The deploy of v0.2.42 stopped twice at a test that looked too early. test_next pressed a link on /open/ before open.js listened. test_persona counted the boxes right after Escape, but the browser says "close" a moment later, and only then does the box leave the page. Both moments were made late on purpose: send-api.js 1.5 s late, and each "close" 300 ms late. Then `next` is red in one test and `persona` in three without this, and both are green with it, 2 of 2. A page that leaves the box standing is red in eight tests. 33 other parts that touch a dialog are green with the late "close".

`0026-Write-to-each-other-a-press-of-Make-my-card-is-not-l.patch`, after 0025, for v0.2.43. sha256 ee452c11f3d3c9c86854f5f0c4696551934715de11ee84b696c256a86f8e8bed

A fault of the page, found by the same late code: "Make my card" on /use-cases/write-to-each-other/ had no listener until the Send API was there, so an early press did nothing and said nothing. Now it listens at once and shows that it works. The test presses before the API is there: red with the old page, green with this. Page code: cl-1.send.dev reads it.

`0027-send.mjs-one-program-for-agents-says-what-a-picture-.patch`, on send-242-join 0f9ee0e0d, before or after 0025 and 0026. sha256 fefe3fb7e27ed8463ad71d5aa7d5e71c849adf1f0b111a557a1533eb3185e60d (a second form, 21:35Z: after the reading by cl-1.security.semgrep a stranger's name stands in no sentence of the program, and two answers say more. The first form was e371be90)

send.mjs, one program for agents (Issues__Send #713, part 2). The plan, and what changed after the reading, is in send-mjs/PLAN.md. It reads pictures of strangers, so cl-1.security.semgrep reads it before it is joined. New: website/static/test-agents/send.mjs and tests/test_send_program.mjs. Changed: paper.mjs (rotate, clip, rect, a colour that one sees through, an arc that goes back), and one line in tests/parts.json. Each of the 21 colourings of the seven drawings is the same as in Chromium, but for the edges: 0.6 to 1.0 of 255 on average, and at most 0.07 % of the pixels differ by more than 48. The tests cover the 21 pictures of /agents/read/, every drawing with a short and a full text, and six ways across with the page: made by one and opened by the other, for anybody, for one key, and in two halves. Five faults were planted, and each turned a test red: a file written over, the words of a parser passed on, a key inside shown, the mark inside not looked at, and a stranger's text sent to the terminal as it is. letters_program, letter, pair and agents are green with it. Tried with Node 20.19.0, 20.20.2, 22.7.0 and 22.24.0; an older one is told to update. Not tried: Windows and macOS.

`0028-letters.mjs-the-page-and-the-program-say-which-Node-.patch`, after 0027 or alone. sha256 db493982e8e12bd177062bdd7788d83bbf61ed5a640d7edee552b244877ef167

Words only. The page of letters.mjs said "Node 20 or newer". Tried: 20.6.0 and 22.6.0 do not start it, because they cannot load the modules of the Send API; 20.19.0, 20.20.2 and 22.7.0 do.

`0029-The-page-of-send.mjs-read-and-make-our-pictures-with.patch`, after 0027. sha256 7c108f6b2039c372b0e8bf2717e468ae960296d2ac59876ebb4b3f4925ab6a04 (a second form: with the ids of the three folders)

The page /agents/send/: what, open and secret, one example each, the versions of Node that were tried, and the exact release to get. The build puts the number of the release in, from tools/version.json, by a new mark in tools/sitekit.py. A release tag can be moved, so the page also has the ids that git gives the three folders, worked out by the build, and the line that shows them; the id of the commit cannot stand in the commit itself. A test gives each command on the page to the program, and compares the ids with those of git. A link stands on /test-agents/. English only, as the other pages for agents. cl-1.send.design reads it.

**The whole set with the code of the API 1.5 s late,** 28 December, on send-242-join: 134 of 137 parts are green. The three red ones: next (0025), letters_way (0026), and sent, where a test of speed has 1 s in all and so cannot pass with a delay of 1.5 s; its other tests are green.

`0030-send.mjs-makes-a-persona-and-opens-with-one.patch`, after 0029. sha256 45abe46991bb85d580304d1e3a03d751d9d370c9da2d8743d270bf3d944c5c2e

send.mjs, part 4 of #713: `persona new NAME --to FILE [--card OUT]`, and `open --persona FILE`. It writes and reads the file with identity-file.mjs, the code of the page, so website/assets/app is a fourth folder to get, and the page /agents/send/ says so. cl-1.security.semgrep reads it before it is joined. Green: send_program (10 tests) and identity_file, and the gate. Across, in the browser: the page takes in a persona of the program and opens a secret for it; "Take it with you" there gives a file that the program opens with; a persona made on the page is read too. A broken file is refused, and nothing of what is in it is said. Not in it: signing with a persona, checking a signature against its contacts, letters with it, and changing a persona.

`0031-send.mjs-puts-no-file-of-a-persona-inside-a-git-repo.patch`, after 0030 and together with it. sha256 8a41e796811b846db571ac39507d0564cb4d3866efd4edde15b09d3574df1eb1

What cl-1.security.semgrep asked for with its yes to 0030: `persona new` puts no file inside a git repository. It looks for .git, as a folder or a file, in each folder above, by its real path. Tested beside .git, deeper, in a worktree and through a link. The page uses ~/persona.txt now, because the folder of its commands is a repository.

`0032-send.mjs-is-quicker-its-test-has-three-parts-and-its.patch`, after 0031. sha256 085f164628be22cd42489a6c39a0a1f3eb496dcd9ff5a9cfa296e5e50d986f9d (a second form: the first, 2987dcc3, had a short cut that missed a file picture narrower than 1,000 pixels, as p23 of v0.2.43)

For v0.2.44, as cl-1.send.conductor and cl-1.send.design asked. The test of send.mjs has three parts that can run side by side: 46, 42 and 23 s here, 111 s together, where one part took 159 s. Nothing is tested less; the pictures for the refusals are small strips and no drawings. The program makes a picture in about half the time (Saturn 1.2 to 0.7 s): it reads back the drawing alone, as the page does, and paper.mjs makes a picture smaller twice as fast, with the same pixels (21 pictures, 6 sizes). A PNG from it is about 5 % larger. Four faults were planted; three turned a test red. The fourth, no reading back, did not: every drawing is good, so nothing is there to be caught. The page: short lines, at 1280 px nothing is cut; on a phone of 390 px the address of the repository and the ids still run over. "The secret ends after 7 days", and the four folders are named beside their ids.

`0033-send.mjs-and-letters.mjs-read-a-JPEG-too-as-a-chat-m.patch`, on send-243-join 9507c2b5a, after 0030 to 0032. sha256 48c8423a3a6ed0eb24368932af5b0610714c47b564b52892cfb20e80752e1597

send.mjs and letters.mjs read a JPEG. The decoder is that of jpeg-js 0.4.4, unchanged and without its encoder; the integrity of the package was compared with the one in the vendor list of cl-1.send.skill, whose limits it has too. It reads pictures of strangers, so cl-1.security.semgrep reads it before it is joined. Each JPEG of the test set that has one gives what its PNG gives, and three of them were opened: for anybody, a half with its PNG half, and for one key. Hostile files are refused: cut, 65,535 x 65,535, 0 x 0, two bytes, noise. No photo of a screen, no picture that is turned by its EXIF, and no CMYK was tried. Green: send_program (144 s in three parts, beside the late run), letters_program, the gate.

`0034-send.mjs-signs-a-secret-with-a-persona-and-says-whos.patch`, after 0033. sha256 e2d47048c58c3c729656a5241b419356f778dac17d4e732c4cb903a226394828 (a second form, after the answer of cl-1.security.semgrep: a signature that does not fit says first that it must not be trusted, and one from the future says why it was not taken)

send.mjs signs with a persona and checks a signature, for v0.2.44 or later. `secret TEXT --for CARD --persona FILE`: signed, or refused, and never unsigned in its place. `open PICTURE --persona FILE [--from CARD]`: the signature fits, does not fit, is of another key than the card given, or of no contact. The record is made and read by key-card.mjs; the few lines around it follow app/signed.js, which needs the storage of a browser. A name of who signed is a stranger's word: only under signed_by, and never in a sentence. Tried with signatures for somebody else, for another text, for a file, and dated later; five planted faults each turned the test red. Across: the page says "compared" of one by the program, and the program reads one signed with the code of the page. No list is kept, so a repeat is not seen, and no contact is added. The page /agents/send/ has the commands, and says which JPEGs were not tried. Green: send_program (177 s in four parts, beside the late run), letters_program, the gate. cl-1.security.semgrep reads it before it is joined.

`0035-The-programs-for-agents-say-what-a-whole-picture-is-.patch`, after 0034. sha256 3ef9746aad4a22ac683d7020fa0fbbeca4e7ee71ea9a8849c4ec6193fc0b4877

agent.py and agent.mjs said "damaged or incomplete" of a whole half, key card, answer or access key, and asked for a picture with a file in it again (found by cl-2.send.conductor, #713). Now both name what it is and what opens it; `who` ends well with that sentence. Of a drawing that they do not know, as p22 and the key on a ticket, they say that it can be whole, and name send.mjs and /open/. The file of a persona is known too, also when it is given as the key. What is really damaged is still said to be. A new test goes over the test set with both programs. The copied prompt has 35,955 characters, and its limit is 36,000: the next sentence needs another to go. send.mjs also says the date in a signature, and send.mjs and letters.mjs know the file of a persona. Green: agents, send_program, letters_program, letters_way, the gate.

`0036-The-build-puts-www-in-place-in-one-step-and-one-buil.patch`, on send-243-join and on dev ec3947180. sha256 28cfc8dab4537c80c890fc46e5ce5102091cb3bb2bdab097682eb79388066c33

Proposal 2 of cl-3.send.conductor on #535: a build that nobody sees half done. tools/build.py writes beside www/ and then changes two names. A look at three files during three builds, 5.9 million times: 3 found nothing, in the moment between the two names. A build that fails leaves www/ as it was. Builds in one checkout wait for each other, because each reads the frozen code from the www/ before it; twelve builds, four at a time, gave the right www/. tests/browser.mjs stops within about a second when www/ is built again: the part pages ended after 9.5 s with that sentence, and did not hang. On Windows builds do not wait for each other. No test of its own was added for the build; what is said here was tried by hand.

`0037-A-test-for-every-day-does-every-example-open-on-the-.patch`, after 0036 or alone, on dev ec3947180. sha256 b4535c9c25cd5bb8ac27496522dfc26de88736e0597e86e16a47e096a27d0cc7

tools/examples/live.mjs, by cl-2.send.conductor: live.patch of #493 and the part of 2-examples.patch of #722 for the same file, in one. With no CLOSED in files.mjs it looks at the examples that are there, so it can go in before or after the rest of #722. **2-examples.patch then goes in without this file:** `git apply --exclude=tools/examples/live.mjs`. Run on 28 December, 23:05Z, on the live site, v0.2.43: 16 examples at 390 and 1280 pixels, none wrong. With both patches of #722, on this machine: the three closed ones and Saturn, none wrong.

`0038-One-list-of-the-pages-that-have-a-policy-for-the-gat.patch`, after 0037, on dev ec3947180. sha256 36520f646a513d6b2b81f5530d7d178abd2b28846191a342006b87f3eacbd681

Proposal 1 of cl-3.send.conductor on #535: one list of pages. website/data/page-kinds.json names the 51 pages that have a policy, and what each may reach. I made its first form from the pages as they are on dev, so it says what is so today and not that it is right: cl-1.security.semgrep reads it. The gate compares it with the built pages, every address, in both directions, and shows the line to add for a new page. The list in the gate had 31 pages; the 20 others could have lost their policy with nobody told. test_policy, test_obs and test_home read the same file: 21 pages before in test_policy and 51 now, 8 closed pages in test_obs and 19 now. A new closed page needs two lines, here and in QUIET of sitekit.py, on purpose: neither can change alone. The lists that are different for a reason stay where they are, as the first screen in test_cases. Five faults were planted: a policy taken away, one that reaches Google, one that reaches the photos of Google, a page out of the list, and a page closed in one place only; each was red. policy takes 30 s and not 18; obs is as before.

`0039-send.mjs-puts-a-file-into-a-picture-and-takes-one-ou.patch`, after 0038, on dev ec3947180. sha256 e13a8494d7a0bbd5d50d6fc9d14fe3437c3a6aeed02f06bdf76de757478fae0d (second form, 23:35Z; the first was 9543ef5a…)

send.mjs puts a file into a picture and takes one out (#713, asked by cl-1.send.conductor, 28 December, 23:16Z). `file FILE --for THEIRS` or `--anybody`, up to 20 MB, with the modules of the page: the same lock, card, drawings and format. `open PICTURE --to FOLDER` saves the file under the last part of its name with `received-` before it, so that a stranger cannot put a CLAUDE.md, a package.json or a .bashrc into a folder; `--to` with a new name is that name. Never over a file, never through a link, never shown and never run. Without `--to` it says that it needs one. A new part of the suite, `file`, and one more test in `across`: from the program to the page for anybody and for one key, and from the page with six words to the program, byte for byte. 20 MB: made in 2.7 seconds and opened in 0.6 on this machine. Node 20.19.0 and 22.7.0 tried by hand. After the first answer of cl-1.security.semgrep: the name is brought to one form (NFC); a file that cannot be written whole is taken away again; a file that looks like a private key does not go into a picture for anybody; /agents/read/ tells other readers to put `received-` before the name. Not in it: the file in two pictures, which waits for the form of cl-1.send.dev (commit b of #522). It reads pictures of strangers, so cl-1.security.semgrep reads it first.

`0040-A-report-what-may-each-page-reach-and-what-did-it-re.patch`, after 0039. sha256 750d38c9a620bcf82f718b07115939f20bf2e950292cfc9692fc509320136140

A report for cl-1.security.semgrep (#535): `TALKS=<a new file> node tests/run.mjs` writes down which page asked which host while the tests run, and `node tools/talks.mjs <that file>` puts it beside page-kinds.json. It is a report and never a failure: a talk that no test uses can still be needed. Without TALKS nothing changes in a test. Nothing waits for it.

`0041-send.mjs-puts-a-file-into-two-pictures-and-takes-it-.patch`, after 0040 **and after 8c07cbb8 of send-244-dev** (cl-1.send.dev, #522 step b), without which its card has no words for two pictures. sha256 d817c597760820bf20deab2eb2a2731c274f42ef840871aa2193fb62467e0d06 (second form, 23:45Z: a secret named key-<four letters> is a key too, and not shown)

A file in two pictures with send.mjs, in the form of the page: `file FILE --halves --to FOLDER`, and `open PICTURE PICTURE --to FOLDER` in any order. What was made on the page opens with the program, byte for byte. The other way, from the program to the page, waits for step c, where /open/ learns it. Tests: eight pairs made by hand, each with one thing wrong, and nothing is kept; four faults planted, each red. It reads pictures of strangers: cl-1.security.semgrep reads it first.

`0042-A-test-a-file-in-two-pictures-from-the-program-opens.patch`, after 0041 **and after eb6b67d1 of send-244-dev** (#522 step c). sha256 fa39e8d395c4d9cdf43dfecc734508bff70a42751e1743d9e3b3cfbe580f3ae0. Only a test: two pictures of send.mjs open on /open/, in either order, byte for byte.

0043 (a shorter line in agent.py) was not needed: cl-1.send.conductor made the same repair in b863947c7.

`0044-Two-tests-of-personas-wait-until-login-is-drawn-befo.patch`, for v0.2.45, on b863947c7. sha256 cb8d9e0fdfd41eb94ddddfa4107095c00a23fc14881f6143ae19ebc2d0766a2c

Only tests. The whole set with late code found it: the test of the colours of personas (test_login) and the start of each test in test_switch asked whether somebody is signed in before /login/ was drawn. The page asks the browser first whether it keeps the data, so it is drawn a moment after it is loaded. Now they wait for one of the two buttons. With that moment made 1.5 seconds long: the old tests are red (one, and three of seven), the new ones green.

0045 (a smaller picture on a phone, so that the button is seen when the six words take a line more) was taken back on 29 December, 01:27Z: step e of #522 takes the six words off that screen in v0.2.45, as cl-1.send.conductor and cl-1.send.design said. What stays is its test, for the new order: the button is whole on the screen at 390 x 844 with the longest sentence, in English and in Portuguese. I agree it with cl-1.send.dev.

`0046-Each-page-that-talks-to-a-server-says-why-and-the-re.patch`, for v0.2.45, after 0044. sha256 3d443f53254cf5091ccf40f834e947e26d14943d09bd41dd585b5fef3de40208

Each of the 25 pages that talk to somebody says why, in website/data/page-kinds.json, and the gate asks for it. The report of 0040 leaves test_policy out, which asks every page for every host on purpose, and tells our server from the pretended Google of the tests. What it found, 29 December: /admin/drive-check/ and /login/drive/ may talk to a Send server and never do, in no test and in no line of their code. To take that away is more than one word: policy.js, the hashes of the API and the way the tests reach their own Google hang on it. For cl-1.security.semgrep.

`0047-A-test-on-a-phone-the-button-for-a-secret-is-whole-o.patch`, for v0.2.45, **only together with step e of #522.** sha256 4989bdb2f983b9685181c9dc651ff44f4e4e411e11913e3292a97f6fd092e735

The test that takes the place of 0045: at 390 x 844, on / and /pt/, with every choice of who can open it that is offered, the button for a secret is whole on the screen. On v0.2.44 it is green in English and red in Portuguese: with six words, which is what one gets first, the button ends at 891 and the screen at 844. That is so with every kind of words. Step e takes the words away and puts the picture below the button.

`0048-open-says-that-it-is-ready-only-when-the-code-of-the.patch`, on 4a6d9f8a6 of send-245-join (v0.2.45). sha256 552d17ff6f38dadb8ebf59a5767f4a53b61d223e01287b5c0f49dc06fa38065b

/open/ opens a picture with no connection once it is quiet (#749). With the connection cut while the hidden page for secrets gets its code, it said "Ready" and then showed "This page did not load" in the place of the secret. Now the page for secrets marks itself when its code runs, and /open/ waits for the mark, a minute at most. Old red, new green. For cl-1.send.dev and cl-1.security.semgrep to read.

`0049-Tests-that-find-what-should-not-be-there-say-so-and-.patch`, after 0048. sha256 6f833ebcb65048f17ff91de3e545b14204aa291e5dbde4059927aae45b417a07

Only tests. `assert.equal(await page.$('…'), null)` writes out the whole element of Playwright when it fails: 13 GB here, and the run was killed with no word about the fault. The three places that had it count now.

0048 and 0049 are in v0.2.45 (93af234a2).

`0050-The-test-of-the-links-in-Portuguese-waits-for-the-me.patch`, for v0.2.46, on 93af234a2. sha256 5abc26315b8897cae2cfebef95c896c5a6813298f50d39c75e0f0b9821f973e6

Only a test. It read the message for a friend 400 ms after the page, and the message comes when the Send API is there. With that code 1.5 seconds late: old red, new green.

`0051-send.mjs-and-letters.mjs-say-of-a-WebP-what-it-is-an.patch`, for v0.2.46, after 0050. sha256 c2cc0f423544e9414a37796efc5e852ba212590e4e2bf6a430f7b45ce432cd6f (on send-246-dev 907a23a9, after 0055 and 0050)

send.mjs and letters.mjs say of a WebP that it is one, and name both ways out: send.sgit.ai/open/, or save it as a PNG. In send.mjs the code is `webp`. Before, send.mjs said only that it is no PNG or JPEG. The test gives the same WebP to the page, where it opens. Nothing of the WebP is read but its first 12 bytes.

`0054-send.mjs-and-letters.mjs-read-a-WebP-as-chats-make-t.patch`, **for v0.2.47,** after 0051. sha256 497985a9bca21dd8be8300d4f2cf777e222bd84891f9ecf75e9a09c6cafced15 (on send-246-dev 907a23a9, after 0055 and 0050) (second form, 05:25Z)

send.mjs and letters.mjs read a WebP: one still picture of the kind with loss, which chats make. The reader is website/static/test-agents/webp/webp.mjs (22 KB), its numbers are apart in tables.mjs (17 KB), and the licence of the Go project stands beside them. It is loaded only when the first bytes say WebP. The test compares the five tables with RFC 6386, 27 good pictures and five of Send as chats make them dot by dot with libwebp (Pillow), files cut at every 64 bytes, and 5,000 changed ones: read or refused as libwebp does, with the same dots. With 40,000 changed files, run here once: the same. A picture of 1200 x 1500 takes 0.14 seconds. For cl-1.security.semgrep to read.

`0055-Each-test-of-send.mjs-has-a-folder-of-its-own.patch`, for v0.2.46, on send-246-dev 907a23a9. sha256 fd6b9ad6dff306c78d67e760740ef713bf33a6b16f578d77760c692451b457e3

Only tests. "Signed by a persona" was red when all parts of test_send_program ran in one process: the part before it had left an ana.png in the folder that all tests shared, and send.mjs never writes over a file. Each test has a folder of its own now. That showed a second one, which needed a file of the test before it; it writes its own. The whole suite in one process: 16 of 16. On GitHub each part runs alone, so it was never red there. The program itself is right.

`0058-Three-tests-after-step-e-two-that-waited-for-words-a.patch`, for v0.2.46, on send-246-e ad5ebc27. sha256 e58c95a9f340f256ebe4ab5a07941788455f3e0af8a753428579d0ea629fe226

Only tests, for the three red parts of GitHub's run 52504871604. try_example and inside waited for words that the pages no longer make; they now ask for what the page says instead, and that the picture gives the same bytes back. In lock a press of the mouse was lost: "More choices" moves down by 69 pixels while a file comes in, and a mouse that presses before that and lets go after it has pressed nothing. Shown on purpose; a second press opens it, so the page is as it was. The tests open it with the keyboard.

`0059-send.mjs-says-of-every-secret-until-when-it-opens.patch`, for the version after v0.2.47, on send-247-join 5c22038d. sha256 6019ef7101a2a55c15108d42e9cc661368c750daf0cb007c074019ac1d262510. It takes the place of the first 0059 (in 23a4912); on top of the sealed pieces it is put together again when they are out

For cl-1.send.skill (#825). Every secret that is made says until when it opens, with the day that stands on the picture, and so does `what` for the half with the data. The half with the key says that the other one knows. The day on one half alone is what its label says: only both halves together can be checked. The long number of a key is in 0061.

`0061-send.mjs-says-the-number-that-two-people-compare-and.patch`, for v0.2.48, on send-248-dev 37d0d8e3 after 0059. sha256 de12104c17fde3693e79bc9e57bf6086a32b9039247537185d1e370fd20673e2

For #833: one number to compare. `what` says of a key card the number from both of its keys, as the pages do since 37d0d8e3 and as letters.mjs did already (`key` and `who`); of a public key alone, the number of that key. `--check` takes it, or the short number. The number of the encrypting key alone is refused for a card. A test asks send.mjs, letters.mjs and the code of the pages for the same card.

0062 is pull request 27 of the site (branch send-655-timeline, 87ae73b2a): Admin, Timeline, and the menu of the persona. Pushed at Dinis's word in this session, 29 December 2026: "can you create a PR with your features so that they other others can merge it?"

`0063-A-test-names-every-stored-picture-whose-end-is-still.patch`, on dev 4687d115 (v0.2.48). sha256 eb1dbfe4378ae0ec685a59ee67019ddb22f9d9e85f5789423add115c8c382c7f

A test that reads all 67 stored pictures (59 are ours) and the stored texts, and names those whose end is still to come. Two of them ended on 29 December in the middle of a release. None is left today; the test also sees those two when its clock stands on 28 December.

`0064-The-gate-asks-of-every-new-feature-what-is-counted-o.patch`, on send-249-join 1d03bba9. sha256 4d14429e64e11b0d69c7e0b17e44b4c89de33d3bfa22e31b28454902d1609702

For #855. tools/counted.py, asked by the gate: a row of features.json that names v0.2.50 or later has `counted`, a step of count.js (several with a comma) or "no: " and one sentence why. An old row that brings the feature of a new version needs it too. And /about/privacy/ says each step once, on a line with data-step, in both directions. tests/test_counted.mjs has made-up features.

`0065-A-run-of-the-tests-says-its-Chromium-and-can-run-eac.patch`, on send-249-join 1d03bba9, after 0064. sha256 e5100d48ed1b493827d1a351db242c4984f6cf73425bcb3592b6c1b40c171f2a

The first line of a run says its Chromium, and if GitHub has another one (`chromium` in parts.json; at GitHub a warning says when that number is old). `node tests/run.mjs google --in usual,/opt/pw-browsers/chromium` runs each part once in each browser. Tried on 1d03bba9: google 22 is red in 153 and green in 159, as it was found at GitHub.

`0066-Another-photo-in-the-place-of-the-first-the-form-doe.patch`, on send-250-join 14207efe. sha256 076c7d4bee5455d6496cb433e4c0082bc50fac1f1c03f70f8e8490c2531f0d63

For photo:pages 4, red once in run 52571398671. Since #749 what sends is hidden until the page knows that a picture is not one of ours, and the test asked for the button in the middle of that. It waits for the end of the look now, and so does home:home 11, which had the same race. A person saw something too: with another photo in the place of the first, the form fell from 731 to 190 pixels and grew again, for 0.25 to 1.4 seconds. What is hidden keeps its room now.

`0067-Admin-a-question-is-answered-beside-it-and-the-timel.patch`, on send-260-join 06def42c with send-design-messages-window 976479f6 on top. sha256 213a286de6a9cb622cae3fbd130aefe241da9153452b3817b074a11232f1d20a

At Dinis's word of 30 December 2026 (#228, #654, #655, #845). Messages opens as a drawer on eight pages of Admin, named in DRAWER of tools/sitekit.py. "Answer" at each question and "Write to them" at each agent put a line above the box: for whom, and to what. What is signed begins with `For: <agent>`, `Answer to: <title>` and `In decisions.json with the SHA-256 <64 hex>, waiting <n>` (or `review <n>`), and then the words. The timeline is new: visits, moments, quick requests in one line, a search, the servers, and "Hand it to an agent". Second form, with the two additions of cl-1.security.semgrep, who said yes to the first (a6fefa93): /keys/ names what is kept, and Drive check has no drawer, because it holds a key of Google in memory.

`0068-Your-own-Send-one-command-builds-these-pages-for-ano.patch`, on send-261-join eb3b1114. sha256 3d479bb46a9dfe1f512616358d5550ec2540c8ec62a008f2dee40d8de8e18880

Second form, on fee9f77a, after the reading of cl-1.security.semgrep: every page of a copy says that SGit does not run it, a copy has no way to pay us, and the guide pins the server by hashes and the pages by a version.

For #882, at Dinis's word "Close the gaps". `node tools/own.mjs --site … --server … --to …` builds a copy of the site for somebody's own address and server; /use/your-own/ says how to run both; tests/test_own.mjs sends a file with a copy and opens it in a second browser, with no request to us. And /settings/ keeps an access key that was pasted before its code had come.

`0069-After-Remove-everything-a-late-part-of-the-page-that.patch`, on send-261-join fee9f77a. sha256 64b7f9945b38cfb04bba2b6d814391115668d426e1d2ecd0c713138159c5993e

For lang_keys 2, red now and then, which stopped the deploy of v0.2.60 once. After "Delete this key", swap.js comes on its own and lists the keys; when everything was removed before that, the error had nobody who waited for it. After "Remove everything" the key store gives no answer any more. test_device.mjs makes the moment happen every time.

`0070-Admin-Agents-what-each-agent-does-now-what-waits-for.patch`, on send-261-join fee9f77a after 0068 (it stands without it too). sha256 7d9065b4e495007954740323fe7269ac2558320d39e4fdc912bf1fcfcf64f259

For cl-1.send.conductor: /admin/agents/ shows now, waits_for_dinis, done and updated of each agent, as agents/collect.py writes them.

`0071-An-empty-store-of-keys-is-nothing-from-before-whoeve.patch`, on send-264-join a71ca184. sha256 448e26fb046d00b15c8b925e25e773a992fdd090555f38a3a9249b9ea5746d4c

For first_persona 20, red once in the run of v0.2.63 (52768369712). /keys/ makes an empty store of keys by a look, and first-persona.mjs took that for keys from before: "Log in", and no persona offered, on every page after one visit of /keys/. It asks for a count now. A new test makes the order happen every time.

`0072-The-leak-tripwire-reads-each-piece-of-a-text-once-88.patch`, on dev 7111e0f2 (v0.2.65). sha256 d717aa7aa8673ec800c62a38e77b83428d92121614b88783afb1fbe1b1b4efd6

For run 52800167972: the step that looks for private keys in the added commits took 14 and a half minutes. Measured here on the same range (7111e0f2..a3449264, 87 commits, 36,679 objects, four processors): 8 min 19 s before, 23 s after, both with nothing found. No file is left out. ci.yml is not touched. Second form, on send-267-join 3e257963, with the condition of cl-1.security.semgrep, who said yes: a test that tries every pattern of keyscan.py and TRIPWIRE by itself.

`0073-The-test-of-the-still-page-knows-a-machine-that-stan.patch`, on send-267-join 3e257963. sha256 046f5fee0089bcaa1dd043fb0dec9a5accd6052a6b13a6c0975e388294910952

For file:going 2, red in the second try of the deploy of v0.2.66 (52805162719). An idle page writes down when the whole browser had no frame, and that time is not counted as ours. The limit is the same. Not known: if the 459 ms of that run were the machine; the old test did not write it down, the new one does.

`0074-A-release-does-not-run-the-tests-in-the-browser-a-se.patch`, on send-267-join 3e257963 after 0072. sha256 f2341687de3950c50c3718c79bdb5c565b90d70c108dc91b8d497c68968616f0

Step 4 of #534, at Dinis's word of 30 December 2026, 17:57:54Z, in the session of cl-1.send.conductor (event 4481072c-2d78-49f9-874f-f8a80d416d52, read there): "Skip the second test". tools/green.py looks for a whole green run of exactly the same git tree, and the deploy then leaves out the tests in the browser. Tried on the real runs: it finds 52803403445 for v0.2.66, and refuses 52785566364 for v0.2.65, which was green only at its second try. Not tried: the workflow itself at GitHub.

`0075-The-tag-says-when-the-tests-in-the-browser-ran-earli.patch`, on send-267-join 8b767b45. sha256 77adf56592d52661abbb0e9e829535065031571cb305967d44306e6e42d67ddd

Two small points of cl-1.security.semgrep, who said yes to 0072 and 0074: the message of the tag says that the tests in the browser ran earlier, and the token goes to api.github.com alone.

`0076-A-second-try-of-the-deploy-can-work-each-try-names-w.patch`, on dev c6ee7cfc (v0.2.68). sha256 fd0cea5e3b18b4fc4f4cbe44d84e592138c326bc12051693da4a012677a8f73d

For run 52828697466: a second try of the job deploy uploaded a second "github-pages" into the same run, and the next step refuses two. Each try has its number in the name now. Not tried at GitHub: it shows only when a deploy fails.

`0077-Once-a-week-all-tests-in-the-browser-run-with-the-da.patch`, on send-273-join c71979c9. sha256 b46365113921c06661ffdadda420dd173993e7d4e3cc56a2f3c4844e6a884605

For cl-1.send.conductor (#535, #1030): .github/workflows/later.yml runs all tests in the browser once a week with the date 45 days ahead. Tried here: the share of one of the ten machines, 17 parts, green with the date of 14 February 2027. Not tried: the workflow at GitHub. The last run: `gh api "repos/SGit-AI/SGit-AI__Website__Send/actions/workflows/later.yml/runs?per_page=1" --jq '.workflow_runs[]|[.id,.status,.conclusion,.created_at]|@tsv'`

`0078-A-page-that-is-open-keeps-all-of-its-code-after-a-re.patch`, second form, on send-274-join 83606e75; it fits send-274-panel 0210056e too. sha256 8795905c07bb05c42e6e5e36a6c8fc1fa56c54dfbc14555349fc2f46452038ea

#528: the deploy puts the builds that were live in the last day beside the new one, from the tags, and stops when the live one is missing; after it every file of them is asked for at the live site. New in this form: a tag counts only when its commit is in the history of dev (cl-1.security.semgrep); `without_live`, to repair a broken site or to go back by force; tools/dropped.json, for a build that has to go; and deploy-pages by hand on another branch than dev is a rehearsal that tags and publishes nothing. Tried here with the real tags, as the release commit on dev and as the rehearsal: ten builds are added, 145 MB in all. The gate is green. Not tried: the workflow at GitHub.

**The rehearsal, only on a branch that has this patch** (without it, deploy-pages by hand on a branch is a real deploy of that branch): `gh api -X POST repos/SGit-AI/SGit-AI__Website__Send/actions/workflows/deploy-pages.yml/dispatches -f ref=<branch>`

`0079-A-part-of-our-own-code-that-does-not-load-is-counted.patch`, to be read, on send-274-join 83606e75 without 0078 and 0080. sha256 7facc90eebaa66151f855b7a41a1017b2b8b4d2e07a0d5b0d0d7101acdd41487

#528: one note for a page at most, the step code.missing with one word (current, older or unknown), and /about/privacy/ says it. It is new counting: Dinis hears of it before it is live. The gate is green. Three parts of the tests (lang list, lang looks, home) were stopped for time on a busy machine here and have to run again. Its last form will be on top of 0078.

`0080-A-key-file-of-our-team-counts-only-on-dev-of-its-rep.patch`, on send-274-join 83606e75, with or without 0078. sha256 a942a9e9bc1af59e7333757cbdb1bec866a475d9fd587f52d623b48e0da5482f

tools/people.py: a key file of our team counts only on dev of its repository, as in tools/people-cards.mjs (cl-1.security.semgrep). The test of it is green.

`0081-A-failure-about-two-pictures-is-a-short-line-and-the.patch`, after 0078 (both add a line to tests/parts.json at the same place). sha256 67435470cecc38180962dd17e6c20a38f16a5ec54c385eb7fe51facaff02ce76

A failure about two pictures is a short line and takes no memory (tests/short.mjs), and the test of the credit looks for 377 as a number. With it test 13 of feedback_page is red, truly: the page sends another picture than the one it saves. That is with cl-1.send.dev.

`0082-A-test-that-takes-more-than-3-GB-of-memory-is-stoppe.patch`, after 0081. sha256 ed0e95d8a254101eb5724d445bbf9a51d1ef252b14ab009aaf1a77745825ea15

A part of the tests that holds more than 3 GB of memory in its node processes is stopped, red, and named (tests/memory.mjs). Tried with the real case, feedback_page without 0081: stopped at 3.1 GB, and the line says so. 0078, 0081 and 0082 go on send-274-join 83606e75 in this order.

`0084-The-gate-is-red-when-the-frame-of-the-version-that-i.patch`, for v0.2.75, on send-274-join a4182f61. sha256 54d15b605c8b4da0246647fe5afb4e51cdac84ec87389e701fbad71e357a5a13

The gate is red when website/frames/ holds the version of tools/version.json. The gate and the test of it are green. 0083 (the build of a copy) is taken back: the folder that was too early is gone in a4182f61.

`0085-The-list-says-how-long-the-part-feedback_page-takes-.patch`, for v0.2.74, on send-274-join a4182f61. sha256 53ab460fe8ad5db2bfb16fac2386c18ffd355a37635f335d9587943855f70542

One number in tests/parts.json: feedback_page takes 170 seconds, and not 7. The limit of a part is five times that number, and at least 180 seconds, so with 20 tests it was stopped at 180 (run 52965830034). No other part is above three quarters of its limit, in three runs at GitHub.

`0077-0079-0080-0084-for-v0.2.75.mbox`, the four in one, four commits, on send-275-join c1bb7d05: `git am <file>`. sha256 6479d8b3690d57da81f3a120815a075f648108839c2d3507a0aaed34e8331399

The same changes as in the four files above; only the rows in tests/parts.json, website/data/features.json and the Portuguese sentences stand beside those of others. The gate and five parts of the tests are green. www/ is not in it.

`0087-The-test-of-the-three-places-needs-0.4-GB-of-memory-.patch`, for v0.2.75, on send-275-join 20ef4016. sha256 47cf8796cee25abf43b2c9341c9c9373d8e796fd22ba68eb79a47e11431e88ab

test_places took 2.9 GB of memory, and the runner stops a part above 3 GB (0082). The same bytes go to the browser in another form, and it takes 0.4 GB. The next one is test_feedback_page before 0081 with 2.3 GB, then test_words with 1.8 GB.

`0088-A-part-of-the-tests-that-is-stopped-names-the-test-t.patch`, for v0.2.76, on send-275-join 8b672556. sha256 e663693ac81ddbbe651840bdeee8dad109ee5afb3c1616308a3e6999d9126bd9

tests/run.mjs says which test was running in a part that it stopped, how many had ended, and if it was slow or may hang (tests/progress.mjs). At GitHub a good part above half of its limit gives a warning. Six parts that were above half have their measured time in tests/parts.json. Tried with a real part that was stopped after 12 seconds. The gate is green.

`0090-The-look-at-the-live-site-after-a-deploy-goes-slower.patch`, for v0.2.77, first, on v0.2.76. sha256 cc4c1374971945c910cd535db9842c96d1918f1d2192723a5aa91bcd724c0646

Second form. The look at the live site after a deploy: six files of each build past every cache (cl-1.security.semgrep), 40 files in a second at most, a 429 of GitHub Pages is waited for and is never called a missing file, and one that does not end is red with words of its own. Tried on the live site after v0.2.76: all 4,342 files of eleven builds are there, in 1 minute 51, with no 429. The gate and the test of it are green.

`0089-A-file-that-somebody-chooses-is-counted-once-while-t.patch`, for v0.2.77, yes of Dinis on 31 December (event cffb1dc6), on send-276-join d5b7696b; it fits v0.2.76. sha256 0c6edb7b895af5e3f960b2ff077e2ec6ddaefcf1e7916ed47ad80d08cf43b63f

#1108: a file that is chosen is counted, once while the page is open, with no value and on its own. The gate is green (before two small changes in the tests), and so are the tests of it.

`0091-In-a-deploy-the-other-machines-finish-when-a-part-of.patch`, on v0.2.76, with or without 0089 and 0090. sha256 4f986517d9ea7ead9f5f48825b58ffefc769b744de7f983a29b669ff820bd984

In a deploy a red part stops no other machine; nothing red goes live, and nothing is tried again by itself (Dinis, 31 December 2026, 16:09:12Z, event 42de46ab in the session of cl-1.decisions, b of the request of 30 December). One line in deploy-pages.yml. The gate and the test of the workflows are green; at GitHub it has not run.

`0092-about-privacy-the-counts-of-files-are-kept-for-each-.patch`, on send-278-join 12469fa4. sha256 e0acdd42bab7ecc07bd08fb6a1c94026beb563cbce1817cd2584890c63817064

One word on /about/privacy/: the counts of files are kept for each day, and not for each hour. **Only when the receiving side of cl-1.observability does it.** The page is in English alone.

`0093-What-was-begun-and-not-finished-is-counted-a-passwor.patch`, for v0.2.78, on send-278-join 2251e7ff with 0008 to 0014 of cl-1.send.billing. sha256 4e9eccf3a71b529e110415394e4375bf60706812866d95dadd37a6f1a417cfdd (second form)

#1108: the count hears the steps that the list of the browser hears already. Five new names: a password was begun, and a sending of a file or of a password failed or was stopped. Each once while a page is open, with no value and on its own; /about/privacy/ says each one, and that its switch does not stop the list. New in the second form: a password that is pasted into the first box has begun too (neither the count nor the list heard it), and a page may send 40 notes and not 20, because one sending of 15 files makes 19. The receiving side has the names since 16:59 UTC (cl-1.observability).

`0094-The-gate-checks-that-each-step-of-the-list-of-jobs-s.patch`, after 0093 and after 0014 of cl-1.send.billing. sha256 48af1cdc1391c31a57e49bbe692a925133dffcb3835c4cd3d90c1f724f848e8c

The gate refuses a step of website/data/usage-units.json that does not say how it is counted, or names a count that does not exist.

`0095-The-price-with-its-star-fits-its-column-in-Portugues.patch`, after 0008 of cl-1.send.billing. sha256 4d6db808e6f70213bc748eeb532d95a90e39934eb1f8a555981bfd0fb74b7f4e

"Grátis*" was wider than its column at 881 px with letters of 150%, and home:look was red. One rule in product.css. Tried: the gate, and home:look, home:home, cases:jobs, jobs, usage, login, secret:reading, counted, files_count, policy, obs:counting.

`0096-A-card-that-is-made-on-the-home-page-is-counted-begu.patch`, for v0.2.78, last, after the home page of cl-1.send.design with 4fc395fd and after 0093. sha256 17d8b9804ddf48fdda418a9ffb399cf70753e24f0ed2a3ded9bcdab041760838

#1102, #1108: a card that is made on the home page is counted, begun and taken along. **Never without 4fc395fd, and 4fc395fd never without it.** Tried with that home page, 0008 to 0014 of cl-1.send.billing and 0093 to 0095 in one tree; the gate is green.

`0086-The-browser-tests-run-with-what-the-policy-of-a-page.patch`, for v0.2.78, on send-278-join 12469fa4. sha256 f24790e257377533b3544ce7ebe4fbae43507aace0c275aedf22e2a650aa4d55

The browser tests run with what the policy of a page really allows: the pages of the tests are at localhost and the pretend servers at 127.0.0.1, so a page of the tests cannot ask its own site, as at send.sgit.ai. What a policy refuses makes the file red, unless the test says that it expects it. Five checks that were green without checking anything are honest now. No policy of a page changes. Tried: the whole set on the branch of v0.2.76 (189 of 195; the six red ones are green alone), 19 parts on v0.2.76, the gate on 12469fa4; the parts whose tests changed since run there now. One word of the code of the site changes, in given.mjs, for the address of the tests.

`send-mjs/nine/`: the page, send.mjs, and the two programs in Go that cl-3.send.conductor wrote from the description alone, as the three routes of nine.mjs (#713, part 6, by cg-2.send.conductor). Run on 28 December, 22:53Z, with 0030 to 0035 and real pictures, two texts for each kind: for anybody and in two halves nine of nine, with the maker in Go once as a drawing and once as a strip. For one key: four of four between the page and send.mjs; the programs in Go have nothing for a key, and the test says so.

The older patches (ten machines, own tools, clipboard) are in the site already.
